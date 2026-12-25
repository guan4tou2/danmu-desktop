const { contextBridge, ipcRenderer } = require("electron");

window.addEventListener("DOMContentLoaded", () => {
  const replaceText = (selector, text) => {
    const element = document.getElementById(selector);
    if (element) element.innerText = text;
  };
  for (const type of ["chrome", "node", "electron"]) {
    replaceText(`${type}-version`, process.versions[type]);
  }
});

try {
  // Store per-channel handler references so we remove only our own listener,
  // not any other listeners that may be registered on the same channel.
  const _handlers = {};
  contextBridge.exposeInMainWorld("API", {
    identifyDisplays: () => ipcRenderer.send("identify-displays"),
    onDisplayHealth: callback => {
      if (_handlers.health) ipcRenderer.removeListener("overlay:health", _handlers.health);
      _handlers.health = (_, info) => callback(info);
      ipcRenderer.on("overlay:health", _handlers.health);
    },
    getDisplays: () => {
      return ipcRenderer.invoke("getDisplays");
    },
    create: (ip, port, displayIndex, enableSyncMultiDisplay, startupAnimationSettings, wsAuthToken = "", spanDisplays = false, group = null) => {
      // v5.0.0+: WSS-only — useWss param dropped (always true).
      ipcRenderer.send(
        "createChild",
        ip,
        port,
        displayIndex,
        enableSyncMultiDisplay,
        startupAnimationSettings,
        wsAuthToken,
        spanDisplays,
        group
      );
    },
    setOverlayDisplayId: (displayId) => {
      const normalized = Number(displayId);
      if (!Number.isInteger(normalized)) return;
      ipcRenderer.send("set-overlay-display-id", normalized);
    },
    close: () => {
      ipcRenderer.send("closeChildWindows");
    },
    // Clear all currently-rendering danmu on every overlay window
    // without disconnecting the WS — true "clear", not stop.
    clearOverlay: () => {
      ipcRenderer.send("overlay-clear");
    },
    // Child overlay subscribes to receive the broadcast. Main fans out
    // the original `overlay-clear` IPC to every child via webContents.send.
    onOverlayClear: (callback) => {
      if (_handlers.overlayClear) {
        ipcRenderer.removeListener("overlay-clear", _handlers.overlayClear);
      }
      _handlers.overlayClear = () => callback();
      ipcRenderer.on("overlay-clear", _handlers.overlayClear);
    },
    // Overlay bootstrap config (child window only) — main stamps it on the
    // BrowserWindow before loadFile; resolves null for non-child senders.
    placeOverlay: request => ipcRenderer.invoke("overlay:place", request),
    resetOverlayTracks: () => ipcRenderer.send("overlay:reset-tracks"),
    onOverlayPath: callback => {
      if (_handlers.path) ipcRenderer.removeListener("overlay:path", _handlers.path);
      _handlers.path = (_, path) => callback(path);
      ipcRenderer.on("overlay:path", _handlers.path);
    },
    getOverlayConfig: () => ipcRenderer.invoke("overlay:get-config"),
    sendConnectionStatus: (status, attempt, maxAttempts, reason) => {
      const why = reason === "unauthorized" || reason === "rejected" ? reason : undefined;
      ipcRenderer.send("overlay-connection-status", { status, attempt, maxAttempts, reason: why });
    },
    onConnectionStatus: (callback) => {
      if (_handlers.connectionStatus) {
        ipcRenderer.removeListener("overlay-connection-status", _handlers.connectionStatus);
      }
      _handlers.connectionStatus = (event, data) => callback(data);
      ipcRenderer.on("overlay-connection-status", _handlers.connectionStatus);
    },
    sendOverlayDiagnostics: (data) => ipcRenderer.send("overlay-diagnostics", data),
    onOverlayDiagnostics: (callback) => {
      if (_handlers.overlayDiagnostics) {
        ipcRenderer.removeListener("overlay-diagnostics", _handlers.overlayDiagnostics);
      }
      _handlers.overlayDiagnostics = (_event, data) => callback(data);
      ipcRenderer.on("overlay-diagnostics", _handlers.overlayDiagnostics);
    },
    // Send test danmu to overlay
    sendTestDanmu: (text, opacity, color, size, speed, textStyles, displayArea) => {
      ipcRenderer.send("send-test-danmu", {
        text,
        opacity,
        color,
        size,
        speed,
        textStyles,
        displayArea,
      });
    },
    // Update overlay settings
    updateOverlaySettings: (settings) => {
      ipcRenderer.send("update-overlay-settings", settings);
    },
    // Get system locale
    getSystemLocale: () => {
      return ipcRenderer.invoke("getSystemLocale");
    },
    getAppVersion: () => ipcRenderer.invoke("get-app-version"),
    getRuntimeVersions: () => ({
      chrome: process.versions.chrome,
      electron: process.versions.electron,
      node: process.versions.node,
    }),
    getCapturerSources: () => ipcRenderer.invoke("get-capturer-sources"),
    // Silent one-shot WSS handshake validation for the conn page's
    // ⚐ 測試 button. Returns Promise<{ok, latencyMs?, error?}>.
    testConnection: (opts) => {
      const payload = opts && typeof opts === "object" ? opts : {};
      return ipcRenderer.invoke("conn:test", {
        host: typeof payload.host === "string" ? payload.host : "",
        port: Number(payload.port),
        token: typeof payload.token === "string" ? payload.token : "",
      });
    },
    openExternal: (url) => ipcRenderer.invoke("open-external", url),
    updateTrayStatus: (text, serverUrl) => ipcRenderer.send("update-tray-status", text, serverUrl || ""),
    // Tray「關於」→ main window section switch (client-nav.js listens).
    onNavigateSection: (callback) => {
      if (_handlers.navigateSection) {
        ipcRenderer.removeListener("client-nav:activate", _handlers.navigateSection);
      }
      _handlers.navigateSection = (event, key) => callback(key);
      ipcRenderer.on("client-nav:activate", _handlers.navigateSection);
    },
    // IPC Listeners for main -> renderer events
    onUpdateDisplayOptions: (callback) => {
      if (_handlers.updateDisplayOptions) {
        ipcRenderer.removeListener("update-display-options", _handlers.updateDisplayOptions);
      }
      _handlers.updateDisplayOptions = (event, options) => callback(options);
      ipcRenderer.on("update-display-options", _handlers.updateDisplayOptions);
    },
    onShowStartupAnimation: (callback) => {
      if (_handlers.showStartupAnimation) {
        ipcRenderer.removeListener("show-startup-animation", _handlers.showStartupAnimation);
      }
      _handlers.showStartupAnimation = (event, data) => callback(data);
      ipcRenderer.on("show-startup-animation", _handlers.showStartupAnimation);
    },
    onKonamiEffect: (callback) => {
      if (_handlers.konamiEffect) {
        ipcRenderer.removeListener("konami-effect", _handlers.konamiEffect);
      }
      _handlers.konamiEffect = () => callback();
      ipcRenderer.on("konami-effect", _handlers.konamiEffect);
    },
    // Overlay Idle · Hero Lockup toggle (tray menu → main → child)
    onToggleIdle: (callback) => {
      if (_handlers.toggleIdle) {
        ipcRenderer.removeListener("overlay-idle-toggle", _handlers.toggleIdle);
      }
      _handlers.toggleIdle = (event, data) => callback(data || {});
      ipcRenderer.on("overlay-idle-toggle", _handlers.toggleIdle);
    },
    toggleOverlayIdle: (mode) => {
      // mode: 'show' | 'hide' | 'toggle'
      ipcRenderer.send("overlay-idle-request", { mode: mode || "toggle" });
    },
    // Main window subscribes to the authoritative idle state broadcast
    // (main.js notifyIdleState) — keeps the idle-QR button in sync with tray.
    onOverlayIdleState: (callback) => {
      if (_handlers.overlayIdleState) {
        ipcRenderer.removeListener("overlay-idle-state", _handlers.overlayIdleState);
      }
      _handlers.overlayIdleState = (event, data) => callback(data || {});
      ipcRenderer.on("overlay-idle-state", _handlers.overlayIdleState);
    },
    // ── Auto-updater UX (P2-3) ────────────────────────────────────────────
    // Subscribe to update lifecycle events from main process.
    onUpdateStatus: (callback) => {
      if (_handlers.updateStatus) {
        ipcRenderer.removeListener("update:status", _handlers.updateStatus);
      }
      _handlers.updateStatus = (event, data) => callback(data || {});
      ipcRenderer.on("update:status", _handlers.updateStatus);
    },
    // Send a user action to the updater. action ∈
    //   "install" | "later" | "skip" | "check-now" | "request-state"
    sendUpdateAction: (action, version) => {
      const allowed = ["install", "later", "skip", "check-now", "request-state"];
      if (!allowed.includes(action)) {
        console.warn("[Preload] sendUpdateAction: invalid action", action);
        return;
      }
      ipcRenderer.send("update:action", {
        action,
        version: typeof version === "string" ? version : undefined,
      });
    },
  });
} catch (error) {
  console.error(
    "[Preload] ERROR during contextBridge.exposeInMainWorld:",
    error
  );
}
