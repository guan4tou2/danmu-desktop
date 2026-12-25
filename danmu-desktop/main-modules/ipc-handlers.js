// All IPC event handler definitions
const { ipcMain, screen, app, shell, desktopCapturer } = require("electron");
const { BrowserWindow } = require("electron");
const net = require("net");
const path = require("path");
const { sanitizeLog } = require("../shared/utils");
const {
  setupChildWindow,
  pickOverlayDisplay,
  buildChildWindowOptions,
} = require("./window-manager");
const { buildDisplayOptions } = require("./display-watcher");
const { selected, monitor } = require("./screen-health");
const { createDisplayWall } = require("./display-wall");
const trustedWssHosts = require("./trusted-wss-hosts");

/**
 * Returns true if the IPC event sender is the main window's webContents.
 * Prevents other renderer processes from triggering privileged IPC handlers.
 */
function isFromMainWindow(event, mainWindow) {
  return (
    mainWindow &&
    !mainWindow.isDestroyed() &&
    event.sender === mainWindow.webContents
  );
}

/**
 * Returns true if the IPC event sender is one of the known child windows.
 */
function isFromChildWindow(event, childWindows) {
  return childWindows.some(
    (win) => win && !win.isDestroyed() && event.sender === win.webContents
  );
}

/**
 * Validates numeric IPC parameters, text, and color format to prevent injection.
 */
function validateDanmuParams(data) {
  // Validate text: must be string, max 500 chars
  if (typeof data.text !== "string" || data.text.length > 500) {
    console.log("[Main] Invalid danmu text: must be string <= 500 chars");
    return null;
  }

  const opacity = Number(data.opacity);
  const size = Number(data.size);
  const speed = Number(data.speed);

  if (
    !Number.isFinite(opacity) || opacity < 0 || opacity > 100 ||
    !Number.isFinite(size) || size <= 0 || size > 200 ||
    !Number.isFinite(speed) || speed < 1 || speed > 10
  ) {
    return null;
  }

  // 驗證顏色格式：接受含或不含 # 前綴的十六進位色碼（server 端 strip #，IPC 端需相容兩種格式）
  const rawColor = typeof data.color === "string" ? data.color : "";
  const normalizedColor = rawColor.startsWith("#") ? rawColor : `#${rawColor}`;
  const colorRegex = /^#[0-9a-fA-F]{3,8}$/;
  const validatedColor = colorRegex.test(normalizedColor) ? normalizedColor : "#ffffff";

  return { opacity, size, speed, color: validatedColor, text: data.text };
}

function isValidHost(ip) {
  if (typeof ip !== "string") {
    return false;
  }
  const trimmed = ip.trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed === "localhost" || net.isIP(trimmed) !== 0) {
    return true;
  }
  // Accept valid domain names (e.g. danmu.guan4tou2.com)
  return /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(trimmed);
}

let _ipcRegistered = false;
let _preferredOverlayDisplayId = null;
// Last successful createChild parameters — display-watcher replays these to
// auto-create an overlay when a display appears in sync mode. Cleared on
// closeChildWindows so no stale-credential window exists after Stop.
// (_preferredOverlayDisplayId may go stale after an automatic migration;
// that's safe — pickOverlayDisplay falls back id→index→primary on next Start.)
let _overlaySession = null;
// childWindows array shared with setupIpcHandlers, captured so the exported
// createOverlayForDisplay can push into the same list.
let _childWindows = null;

/**
 * Registers all ipcMain handlers for the application.
 * Guarded against duplicate registration (e.g. on macOS activate event).
 * @param {Function} getMainWindow - Getter that returns the current main window
 * @param {Object[]} childWindows - Mutable array of child windows
 */
function setupIpcHandlers(getMainWindow, childWindows) {
  if (_ipcRegistered) {
    return;
  }
  _ipcRegistered = true;
  _childWindows = childWindows;
  // Clear danmu on every overlay window without disconnecting WS.
  // The overlay-side child-ws-script registers a listener that drops
  // currently-rendering elements when this fires.
  ipcMain.on("overlay-clear", (event) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] overlay-clear: rejected IPC from untrusted sender");
      return;
    }
    _overlaySession?.wall?.clear();
    childWindows.forEach((win) => {
      if (win && !win.isDestroyed()) {
        try {
          win.webContents.send("overlay-clear");
        } catch (err) {
          console.warn(
            "[Main] overlay-clear send failed:",
            sanitizeLog(err && err.message ? err.message : String(err))
          );
        }
      }
    });
    console.log(`[Main] overlay-clear dispatched to ${childWindows.length} child windows`);
  });

  // Close all child windows — must originate from the main window
  ipcMain.on("closeChildWindows", (event) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] closeChildWindows: rejected IPC from untrusted sender");
      return;
    }
    if (_overlaySession) _overlaySession.active = false;
    [...childWindows].forEach((win) => {
      if (win && !win.isDestroyed()) {
        win.destroy();
      }
    });
    childWindows.length = 0;
    // No session ⇒ display-watcher never auto-creates overlays after Stop.
    _overlaySession = null;
    // Revoke self-signed cert exceptions when overlay stops. Without
    // this the trusted host:port stays in the registry for the rest of
    // the app lifetime, allowing self-signed acceptance for endpoints
    // the user is no longer connected to.
    trustedWssHosts.clear();
    console.log("[Main] All child windows destroyed on closeChildWindows event.");
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("overlay-connection-status", {
        status: "stopped",
      });
    }
  });

  // Persist preferred overlay display ID for single-display mode.
  ipcMain.on("set-overlay-display-id", (event, displayId) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] set-overlay-display-id: rejected IPC from untrusted sender");
      return;
    }
    const normalized = Number(displayId);
    if (!Number.isInteger(normalized)) return;
    _preferredOverlayDisplayId = normalized;
    console.log(`[Main] Preferred overlay display set to ID ${sanitizeLog(normalized)}`);
  });

  // Overlay bootstrap config — the child bundle fetches this at DOM-ready
  // (overlay-entry.js) instead of the old executeJavaScript injection.
  // Sender-guarded like overlay-connection-status: only a live child window
  // gets its own config back (setupChildWindow stamps it on the
  // BrowserWindow instance before loadFile). Returns null for unknown
  // senders and for windows already destroyed by a newer createChild —
  // the child treats null as "don't connect".
  ipcMain.handle("overlay:get-config", (event) => {
    const win = childWindows.find(
      (w) => w && !w.isDestroyed() && w.webContents === event.sender
    );
    if (!win) {
      console.warn("[Main] overlay:get-config: rejected IPC from untrusted sender");
      return null;
    }
    if (_overlaySession && win.overlayConfig) {
      const values = _overlaySession.tuning?.[win.overlayDisplayId];
      const limit = (value,min,max,fallback) => Number.isFinite(value) ? Math.min(max, Math.max(min,value)) : fallback;
      const tuning = values && {
        scale:limit(values.scale,50,200,100), opacity:limit(values.opacity,10,100,100),
        safe:limit(values.safe,0,20,null),
      };
      return { ...win.overlayConfig, ...(_overlaySession.wall && {path:_overlaySession.wall.path}),
        ...(tuning && { tuning }) };
    }
    return win.overlayConfig || null;
  });

  ipcMain.handle("overlay:place", (event, request) => {
    const win = childWindows.find(w => w && !w.isDestroyed() && w.webContents === event.sender);
    return win && _overlaySession?.wall ? _overlaySession.wall.place(win.overlayDisplayId, request) : null;
  });

  ipcMain.on("overlay:reset-tracks", (event) => {
    if (isFromChildWindow(event, childWindows)) _overlaySession?.wall?.clear();
  });

  // Forward connection status from child windows to main window
  ipcMain.on("overlay-diagnostics", (event, data) => {
    const win = childWindows.find((w) => w && !w.isDestroyed() && w.webContents === event.sender);
    if (!win || !data || typeof data !== "object") return;
    const state = data.state;
    if (!state || !["live", "standby"].includes(state.mode)) return;
    const count = Number(state.queue_size);
    if (!Number.isInteger(count) || count < 0 || count > 500) return;
    const previous = win.overlayDiagnostics;
    win.overlayDiagnostics = {
      mode: state.mode,
      ...(state.rehearsal === true && {rehearsal:true}),
      ...(state.stopped === true && {stopped:true}),
      queue_size: count,
      session_status: state.session_status === "live" ? "live" : "idle",
      session_name: typeof state.session_name === "string" ? state.session_name.slice(0, 120) : "",
      lastMessageAt: data.messageReceived === true ? Date.now() : (previous?.lastMessageAt || null),
    };
    const mainWindow = getMainWindow();
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("overlay-diagnostics", {
        ...win.overlayDiagnostics,
        lastMessageAt: Math.max(0, ...childWindows.map((w) => w.overlayDiagnostics?.lastMessageAt || 0)) || null,
        displays: childWindows.filter((w) => w && !w.isDestroyed()).map((w) => w.overlayDisplayId),
        host: win.overlayConfig?.ip,
        port: win.overlayConfig?.port,
      });
    }
  });

  ipcMain.on("overlay-connection-status", (event, data) => {
    if (!isFromChildWindow(event, childWindows)) {
      console.warn("[Main] overlay-connection-status: rejected IPC from untrusted sender");
      return;
    }
    const mainWindow = getMainWindow();
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (_overlaySession?.health) {
        const win = childWindows.find(w => w.webContents === event.sender);
        win.online = data?.status === "connected";
        const any = _overlaySession.health.check();
        if (any && !win.online) return;
      }
      mainWindow.webContents.send("overlay-connection-status", data);
    }
  });

  ipcMain.on("identify-displays", (event) => {
    if (!isFromMainWindow(event, getMainWindow())) return;
    screen.getAllDisplays().forEach(({bounds},index) => {
      const tag = new BrowserWindow({
        x: Math.round(bounds.x + bounds.width/2 - 80), y: Math.round(bounds.y + bounds.height/2 - 65),
        width:160, height:130, frame:false, show:false, alwaysOnTop:true, focusable:false,
        skipTaskbar:true, webPreferences:{sandbox:true, nodeIntegration:false, contextIsolation:true},
      });
      tag.setIgnoreMouseEvents(true);
      tag.once("ready-to-show", () => { if (!tag.isDestroyed()) tag.showInactive(); });
      tag.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(
        '<body style="background:rgb(15,30,48);color:white;font:bold 84px/130px system-ui;text-align:center;margin:0">' + (index+1)));
      setTimeout(() => { if (!tag.isDestroyed()) tag.destroy(); },3000);
    });
  });

  // Get all displays — restricted to main window
  ipcMain.handle("getDisplays", async (event) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] getDisplays: rejected IPC from untrusted sender");
      return [];
    }
    const displays = screen.getAllDisplays();
    // Return only the fields the renderer needs — prevents leaking internal
    // Electron display properties and avoids IPC serialization of unexpected data.
    const primaryDisplay = screen.getPrimaryDisplay();
    return buildDisplayOptions(displays, primaryDisplay.id);
  });

  // desktopCapturer sources — screens + windows with thumbnails.
  // Returns serializable array (NativeImage → dataURL).
  ipcMain.handle("get-capturer-sources", async (event) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] get-capturer-sources: rejected IPC from untrusted sender");
      return [];
    }
    try {
      const sources = await desktopCapturer.getSources({
        types: ["screen", "window"],
        thumbnailSize: { width: 320, height: 180 },
        fetchWindowIcons: true,
      });
      return sources.map((s) => ({
        id: s.id,
        name: s.name,
        displayId: s.display_id,
        thumbnail: s.thumbnail ? s.thumbnail.toDataURL() : "",
        appIcon: s.appIcon ? s.appIcon.toDataURL() : "",
        isScreen: s.id.startsWith("screen:"),
      }));
    } catch (err) {
      console.error("[Main] get-capturer-sources error:", err.message);
      return [];
    }
  });

  // Get system locale — restricted to main window
  ipcMain.handle("getSystemLocale", async (event) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] getSystemLocale: rejected IPC from untrusted sender");
      return "";
    }
    const locale = app.getLocale();
    console.log(
      "[Main] getSystemLocale handled, returning:",
      sanitizeLog(locale)
    );
    return locale;
  });

  ipcMain.handle("get-app-version", () => app.getVersion());

  ipcMain.handle("open-external", (event, url) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] open-external: rejected IPC from untrusted sender");
      return;
    }
    // Only allow https:// URLs with a parseable hostname to prevent
    // protocol-handler abuse and credentials-in-URL attacks.
    if (typeof url !== "string" || !url.startsWith("https://")) {
      console.warn("[Main] open-external: rejected non-https URL");
      return;
    }
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" || parsed.username || parsed.password) {
        console.warn("[Main] open-external: rejected URL with credentials or bad protocol");
        return;
      }
      shell.openExternal(parsed.toString());
    } catch {
      console.warn("[Main] open-external: rejected unparseable URL");
    }
  });

  // Send test danmu to all child windows — restricted to main window
  ipcMain.on("send-test-danmu", (event, data) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] send-test-danmu: rejected IPC from untrusted sender");
      return;
    }
    // Rejections report back so the renderer can toast instead of failing
    // silently. Distinct status from "connection-failed" on purpose — that
    // one triggers ws-manager's full button/state reset, which would be
    // wrong for a rejected one-off message.
    const notifyValidationError = () => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send("overlay-connection-status", {
          status: "validation-error",
          context: "test-danmu",
        });
      }
    };
    if (!data || typeof data !== "object") {
      console.warn("[Main] send-test-danmu: invalid data payload");
      notifyValidationError();
      return;
    }

    const validated = validateDanmuParams(data);
    if (!validated) {
      console.warn("[Main] send-test-danmu: numeric parameter validation failed");
      notifyValidationError();
      return;
    }
    const { opacity, size, speed, color, text } = validated;

    // Validate textStyles if provided
    if (data.textStyles && typeof data.textStyles === "object") {
      const ts = data.textStyles;
      if (ts.strokeColor !== undefined && (typeof ts.strokeColor !== "string" || !/^#[0-9a-fA-F]{3,8}$/.test(ts.strokeColor.startsWith("#") ? ts.strokeColor : `#${ts.strokeColor}`))) {
        console.log("[Main] Invalid strokeColor");
        notifyValidationError();
        return;
      }
      if (ts.strokeWidth !== undefined && (typeof ts.strokeWidth !== "number" || ts.strokeWidth < 0 || ts.strokeWidth > 10)) {
        console.log("[Main] Invalid strokeWidth");
        notifyValidationError();
        return;
      }
      if (ts.shadowBlur !== undefined && (typeof ts.shadowBlur !== "number" || ts.shadowBlur < 0 || ts.shadowBlur > 50)) {
        console.log("[Main] Invalid shadowBlur");
        notifyValidationError();
        return;
      }
    }

    // Validate displayArea if provided
    if (data.displayArea && typeof data.displayArea === "object") {
      const da = data.displayArea;
      if (da.top !== undefined && (typeof da.top !== "number" || da.top < 0 || da.top > 100)) {
        console.log("[Main] Invalid displayArea.top");
        notifyValidationError();
        return;
      }
      if (da.height !== undefined && (typeof da.height !== "number" || da.height < 0 || da.height > 100)) {
        console.log("[Main] Invalid displayArea.height");
        notifyValidationError();
        return;
      }
    }

    const testId = "test-" + require("crypto").randomUUID();
    childWindows.forEach((win) => {
      if (win && !win.isDestroyed()) {
        win.webContents
          .executeJavaScript(
            `
          if (typeof window.showdanmu === 'function') {
            window.showdanmu(
              ${JSON.stringify(text)},
              ${opacity},
              ${JSON.stringify(color)},
              ${size},
              ${speed},
              { name: "NotoSansTC", url: null, type: "default" },
              ${JSON.stringify((() => {
                const ts = data.textStyles || {};
                return {
                  textStroke: !!ts.textStroke,
                  strokeWidth: typeof ts.strokeWidth === "number" ? ts.strokeWidth : 2,
                  strokeColor: typeof ts.strokeColor === "string" ? ts.strokeColor : "#000000",
                  textShadow: !!ts.textShadow,
                  shadowBlur: typeof ts.shadowBlur === "number" ? ts.shadowBlur : 4,
                };
              })())},
              ${JSON.stringify((() => {
                const da = data.displayArea || {};
                return {
                  top: typeof da.top === "number" ? da.top : 0,
                  height: typeof da.height === "number" ? da.height : 100,
                };
              })())}, null, "scroll", null, null, null, ${JSON.stringify(testId)}
            );
          }
        `
          )
          .catch((err) => {
            console.error(
              "[Main] Error sending test danmu:",
              sanitizeLog(err.message)
            );
          });
      }
    });
  });

  // Update overlay settings on all child windows — restricted to main window
  ipcMain.on("update-overlay-settings", (event, settings) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] update-overlay-settings: rejected IPC from untrusted sender");
      return;
    }
    if (!settings || typeof settings !== "object") {
      console.warn("[Main] update-overlay-settings: invalid settings payload");
      return;
    }

    const opacity = Number(settings.opacity);
    if (!Number.isFinite(opacity) || opacity < 0 || opacity > 100) {
      console.warn("[Main] update-overlay-settings: opacity out of range");
      return;
    }

    // Validate size if present
    if (settings.size !== undefined) {
      const size = Number(settings.size);
      if (!Number.isFinite(size) || size <= 0 || size > 200) {
        console.warn("[Main] update-overlay-settings: invalid size");
        return;
      }
    }

    // Validate speed if present
    if (settings.speed !== undefined) {
      const speed = Number(settings.speed);
      if (!Number.isFinite(speed) || speed < 1 || speed > 10) {
        console.warn("[Main] update-overlay-settings: invalid speed");
        return;
      }
    }

    // Validate color if present
    if (settings.color !== undefined && typeof settings.color === "string") {
      const rawSettingsColor = settings.color;
      const normalizedSettingsColor = rawSettingsColor.startsWith("#")
        ? rawSettingsColor
        : `#${rawSettingsColor}`;
      if (!/^#[0-9a-fA-F]{3,8}$/.test(normalizedSettingsColor)) {
        console.warn("[Main] update-overlay-settings: invalid color format");
        return;
      }
      settings = { ...settings, color: normalizedSettingsColor };
    }

    console.log("[Main] update-overlay-settings received");
    childWindows.forEach((win) => {
      if (win && !win.isDestroyed()) {
        win.setOpacity(opacity / 100);
        win.webContents
          .executeJavaScript(
            `
          window.defaultDanmuSettings = ${JSON.stringify({
              opacity: Number(settings.opacity),
              ...(settings.size !== undefined && { size: Number(settings.size) }),
              ...(settings.speed !== undefined && { speed: Number(settings.speed) }),
              ...(settings.color !== undefined && { color: settings.color }),
            })};
          console.log("[Overlay] Default danmu settings updated");
        `
          )
          .catch((err) => {
            console.error(
              "[Main] Error updating overlay settings:",
              sanitizeLog(err.message)
            );
          });
      }
    });
  });

  // One-shot WSS handshake validation for the conn page's ⚐ 測試 button.
  // Spawns a hidden BrowserWindow whose WebSocket inherits the app's
  // `certificate-error` trust check via `trustedWssHosts`. The host:port is
  // added to the trust set for the duration of the test; if the test was
  // negative AND the host wasn't already trusted, we revert so the set
  // stays scoped to the currently-active configuration.
  //
  // Granular error vocabulary documented for the UI's chip:
  //   timeout / unauthorized / connection-refused / dns-failure /
  //   tls-error / rejected / busy / unknown / invalid-input
  // The browser WebSocket API masks most network errors; for v1 the
  // handler distinguishes timeout and `unauthorized` (close 1008) and
  // pattern-matches error.message for the rest. Future hardening: switch
  // to Electron's net module for direct ECONNREFUSED / ENOTFOUND / CERT_*
  // signals.
  // 同一個 host:port 同時有幾個測試在跑。儲存位址會自動測一次，首次設定精靈
  // 也會測：兩個測試重疊時，先失敗的那個若把暫時信任撤掉，後面那個的自簽
  // 憑證就被拒，回報成「安全連線失敗」。暫時信任要等最後一個測試結束才撤。
  const _pendingTrust = new Map(); // key → { count, keep }

  // TCP 層的連線結果：open／connection-refused／dns-failure／timeout／unknown。
  function probeTcp(host, port) {
    return new Promise((resolve) => {
      let socket;
      const done = (reason) => {
        if (socket) socket.destroy();
        resolve(reason);
      };
      try {
        socket = net.connect({ host, port });
      } catch (_) {
        resolve("unknown");
        return;
      }
      socket.setTimeout(3000, () => done("timeout"));
      socket.once("connect", () => done("open"));
      socket.once("error", (err) => {
        const code = err && err.code;
        if (code === "ECONNREFUSED") return done("connection-refused");
        if (code === "ENOTFOUND" || code === "EAI_AGAIN") return done("dns-failure");
        if (code === "ETIMEDOUT" || code === "EHOSTUNREACH" || code === "ENETUNREACH") {
          return done("timeout");
        }
        return done("unknown");
      });
    });
  }

  ipcMain.handle("conn:test", async (event, payload) => {
    const mainWindow = getMainWindow();
    if (!isFromMainWindow(event, mainWindow)) {
      console.warn("[Main] conn:test: rejected IPC from untrusted sender");
      return { ok: false, error: "invalid-input" };
    }
    const host = payload && typeof payload.host === "string" ? payload.host.trim() : "";
    const portNum = Number(payload && payload.port);
    if (!host || !Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
      return { ok: false, error: "invalid-input" };
    }
    const token = payload && typeof payload.token === "string" ? payload.token : "";

    const trustKey = `${host.toLowerCase()}:${portNum}`;
    let pending = _pendingTrust.get(trustKey);
    if (!pending) {
      // 第一個測試決定這個位址原本是否已被信任（使用者連過）。
      pending = { count: 0, keep: trustedWssHosts.has(host, portNum) };
      _pendingTrust.set(trustKey, pending);
      if (!pending.keep) trustedWssHosts.add(host, portNum);
    }
    pending.count += 1;

    const tokenQuery = token ? `?token=${encodeURIComponent(token)}` : "";
    const url = `wss://${host}:${portNum}/ws${tokenQuery}`;
    const testWindow = new BrowserWindow({
      show: false,
      width: 100,
      height: 100,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        webSecurity: true,
        allowRunningInsecureContent: false,
        experimentalFeatures: false,
      },
    });

    const TIMEOUT_MS = 5000;
    const result = await new Promise((resolve) => {
      let settled = false;
      const finish = (val) => {
        if (settled) return;
        settled = true;
        resolve(val);
      };
      const timeoutId = setTimeout(() => finish({ ok: false, error: "timeout" }), TIMEOUT_MS);

      testWindow
        .loadURL("about:blank")
        .then(() =>
          testWindow.webContents.executeJavaScript(
            `new Promise((resolveJs) => {
              const start = Date.now();
              let done = false;
              const ws = new WebSocket(${JSON.stringify(url)});
              // 伺服器先接受 WebSocket，才檢查連線密碼、不對就用 1008 關掉；
              // 所以 onopen 還不算成功。通過驗證後伺服器會立刻送顯示層狀態，
              // 收到第一筆訊息才算連上。舊版伺服器不送訊息：開著 1.5 秒沒被
              // 關掉也算成功。延遲用握手完成的時間。
              let latencyMs = 0;
              let quiet = null;
              let opened = false;
              const succeed = () => {
                if (done) return;
                done = true;
                clearTimeout(quiet);
                try { ws.close(1000); } catch (_) {}
                resolveJs({ ok: true, latencyMs });
              };
              ws.onopen = () => {
                opened = true;
                latencyMs = Date.now() - start;
                quiet = setTimeout(succeed, 1500);
              };
              ws.onmessage = succeed;
              ws.onerror = () => {
                // The browser API gives us no useful detail here; let
                // onclose handle the actual close code mapping.
              };
              ws.onclose = (e) => {
                if (done) return;
                done = true;
                clearTimeout(quiet);
                resolveJs({ ok: false, error: 'wsclose', closeCode: e.code, reason: String(e.reason || ''), opened });
              };
            })`,
            true
          )
        )
        .then((jsResult) => {
          clearTimeout(timeoutId);
          if (!jsResult || typeof jsResult !== "object") {
            return finish({ ok: false, error: "unknown" });
          }
          if (jsResult.ok) {
            return finish({ ok: true, latencyMs: Number(jsResult.latencyMs) || 0 });
          }
          const closeCode = Number(jsResult.closeCode);
          // 1008 有兩種：連線密碼不對（reason "unauthorized"），或這台電腦的
          // 來源不在伺服器允許清單（"origin not allowed"）。後者叫使用者重打
          // 密碼沒有用。
          if (closeCode === 1008) {
            return finish({ ok: false, error: jsResult.reason === "unauthorized" ? "unauthorized" : "rejected" });
          }
          // 握手成功後才被關：網路與 TLS 都沒問題。1013 是伺服器連線數已滿。
          if (jsResult.opened) {
            return finish({ ok: false, error: closeCode === 1013 ? "busy" : "unknown" });
          }
          // 瀏覽器的 WebSocket 不說為什麼失敗（1006）。用一次 TCP 連線問出
          // 是拒絕連線、找不到網址，還是 TCP 通了但 TLS／WebSocket 握手失敗。
          return probeTcp(host, portNum).then((reason) =>
            finish({ ok: false, error: reason === "open" ? "tls-error" : reason })
          );
        })
        .catch((err) => {
          clearTimeout(timeoutId);
          const msg = err && err.message ? String(err.message) : "";
          // Pattern-match in case Electron surfaces lower-level network
          // errors through executeJavaScript rejection. Best-effort.
          if (msg.includes("ECONNREFUSED")) return finish({ ok: false, error: "connection-refused" });
          if (msg.includes("ENOTFOUND")) return finish({ ok: false, error: "dns-failure" });
          if (msg.includes("CERT_") || msg.includes("ERR_CERT")) {
            return finish({ ok: false, error: "tls-error" });
          }
          return finish({ ok: false, error: "unknown" });
        });
    });

    if (!testWindow.isDestroyed()) testWindow.destroy();
    if (result.ok) pending.keep = true;
    pending.count -= 1;
    if (pending.count === 0) {
      _pendingTrust.delete(trustKey);
      // 沒有任何一次成功、原本也沒信任：撤掉，信任清單不累積用不到的位址。
      if (!pending.keep) trustedWssHosts.remove(host, portNum);
    }
    return result;
  });

  // Create child overlay windows — restricted to main window
  ipcMain.on(
    "createChild",
    (
      event,
      ip,
      port,
      displayIndex,
      enableSyncMultiDisplay,
      startupAnimationSettings,
      wsAuthToken,
      spanDisplays = false,
      group = null
    ) => {
      const mainWindow = getMainWindow();
      if (!isFromMainWindow(event, mainWindow)) {
        console.warn("[Main] createChild: rejected IPC from untrusted sender");
        return;
      }
      // Validation failures must report back: the renderer flipped its UI
      // to "connecting" before sending this IPC and would otherwise hang
      // there forever. connection-failed reuses ws-manager's existing
      // reset-buttons + error-toast branch. In practice the renderer's own
      // validateIP/validatePort catch most inputs first — this is the
      // backstop for main/renderer validation-rule drift.
      if (!isValidHost(ip)) {
        console.warn(
          `[Main] createChild: invalid IP address: ${sanitizeLog(ip)}`
        );
        mainWindow.webContents.send("overlay-connection-status", {
          status: "connection-failed",
          reason: "invalid-host",
        });
        return;
      }
      const normalizedIp = ip.trim();
      const portNum = Number(port);
      if (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
        console.warn("[Main] createChild: port out of valid range");
        mainWindow.webContents.send("overlay-connection-status", {
          status: "connection-failed",
          reason: "invalid-port",
        });
        return;
      }
      const authToken = typeof wsAuthToken === "string" ? wsAuthToken.trim() : "";
      console.log(
        `[Main] createChild IPC received: IP=${sanitizeLog(ip)}, Port=${sanitizeLog(
          port
        )}, DisplayIndex=${sanitizeLog(displayIndex)}, SyncMultiDisplay=${enableSyncMultiDisplay}, HasWSToken=${authToken ? "yes" : "no"}`
      );

      // Self-signed cert pre-authorisation: v5.0.0+ unified WSS-only,
      // every connection records the configured host so
      // app.on('certificate-error') in main.js will accept the cert for
      // that host only. Clear first so reconfigured connections drop
      // the previous endpoint — the trust list stays scoped to the
      // currently-active configuration, never the union of every host
      // ever connected to.
      trustedWssHosts.clear();
      trustedWssHosts.add(normalizedIp, portNum);
      // 同一個位址還有連線測試在跑：測試失敗時不要撤掉投影剛加的信任。
      const pendingTest = _pendingTrust.get(`${String(normalizedIp).toLowerCase()}:${portNum}`);
      if (pendingTest) pendingTest.keep = true;

      if (_overlaySession) _overlaySession.active = false;
      // Clear existing child windows (copy array to avoid splice-during-iteration)
      [...childWindows].forEach((win) => {
        if (win && !win.isDestroyed()) {
          win.destroy();
        }
      });
      childWindows.length = 0;
      console.log("[Main] Cleared existing child windows before creating new ones.");

      // Remember the session so display-watcher can re-create identical
      // overlays on hotplug (sync-mode additions path).
      _overlaySession = {
        ip: normalizedIp,
        port: portNum,
        token: authToken,
        startupAnimationSettings,
        syncMultiDisplay: !!enableSyncMultiDisplay,
        active: true,
        ids: enableSyncMultiDisplay && Array.isArray(group?.ids) && group.ids.length
          ? group.ids.filter(Number.isInteger) : null,
        tuning: group?.tuning,

      };

      const displays = selected(screen.getAllDisplays(),_overlaySession);
      console.log(`[Main] Detected ${displays.length} displays.`);

      if (enableSyncMultiDisplay) {
        if (spanDisplays === true) _overlaySession.wall = createDisplayWall(displays);
        _overlaySession.health = monitor(_overlaySession, {screen,getMainWindow,childWindows,createOverlayForDisplay});
        displays.forEach(display => createOverlayForDisplay(display, _overlaySession));
        _overlaySession.health.check();
      } else {
        const primary = screen.getPrimaryDisplay();
        const selectedDisplay = pickOverlayDisplay(displays, {
          preferredDisplayId: _preferredOverlayDisplayId,
          preferredIndex: Number.isInteger(displayIndex) ? displayIndex : null,
          primaryDisplayId: primary && primary.id,
        });
        if (!selectedDisplay) {
          console.error("[Main] Unable to resolve display target");
          return;
        }
        createOverlayForDisplay(selectedDisplay, _overlaySession);
      }
    }
  );
}

/** Stored overlay session (null when no overlay is running). */
const getOverlaySession = () => _overlaySession;

/**
 * Creates one overlay child window for `display` from a stored session —
 * used for both startup and hotplug.
 */
function createOverlayForDisplay(display, session) {
  if (!display || !session || !_childWindows) return null;
  const newChild = new BrowserWindow(buildChildWindowOptions(display));
  setupChildWindow(
    newChild,
    display,
    session.ip,
    session.port,
    session.token,
    session.startupAnimationSettings,
    _childWindows
  );
  _childWindows.push(newChild);
  session.health?.watch(newChild);
  console.log(
    `[Main] Created overlay for display (ID: ${sanitizeLog(display.id)}).`
  );
  return newChild;
}

module.exports = {
  setupIpcHandlers,
  validateDanmuParams,
  getOverlaySession,
  createOverlayForDisplay,
};
