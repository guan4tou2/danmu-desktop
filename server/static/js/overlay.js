/**
 * OBS Browser Source overlay — self-contained IIFE.
 *
 * Connects to the danmu WebSocket server and renders danmu with transparent
 * background.  No Electron APIs, no require() — pure browser JS.
 */
(function () {
  "use strict";

  // ── Configuration ──────────────────────────────────────────────────────────
  var params = new URL(location.href).searchParams;
  var cfg = window.OVERLAY_CONFIG || {};

  var wsPath = params.get("path") || cfg.wsPath || "/ws";
  if (wsPath.charAt(0) !== "/") wsPath = "/" + wsPath;
  var wsToken = params.get("token") || cfg.wsToken || "";
  // 顯示層設定（2026-08-19 設計稿 07 · R1）。URL query 仍可覆寫——OBS 使用者
  // 一台機器一個 source，有時就是要各自不同；沒帶 query 時才吃 admin 的設定。
  var maxTracks = parseInt(params.get("maxTracks"), 10) || 0;
  var maxTracksPinned = maxTracks > 0;   // query 有指定就不被 admin 覆蓋
  var avoidOverlap = true;
  var displayAreaCfg = { top: 0, height: 100 };

  // 投影安全區與淺底描邊（設計稿 16 · OS1／OS2）。OBS browser source 讀不到
  // 它蓋在上面那個場景的像素，所以「自動」在這裡等於維持原本的深底假設；
  // 主持人鎖「總是描邊」時才真的翻。
  var safeArea = 5;
  var strokeMode = "auto";

  function applyDisplayLayer(d) {
    if (!d || typeof d !== "object") return;
    if (!maxTracksPinned && typeof d.max_tracks === "number") maxTracks = d.max_tracks;
    if (typeof d.avoid_overlap === "boolean") avoidOverlap = d.avoid_overlap;
    var top = typeof d.area_top === "number" ? d.area_top : displayAreaCfg.top;
    var h = typeof d.area_height === "number" ? d.area_height : displayAreaCfg.height;
    displayAreaCfg = { top: top, height: h };
    if (typeof d.safe_area === "number" && isFinite(d.safe_area)) {
      safeArea = Math.max(0, Math.min(20, d.safe_area));
      document.documentElement.style.setProperty("--overlay-safe", safeArea + "%");
    }
    if (typeof d.stroke_mode === "string") {
      strokeMode = d.stroke_mode;
      if (document.body) {
        document.body.classList.toggle("is-light-stage", strokeMode === "always");
      }
    }
  }

  /** 顯示範圍再往內縮一個安全區。兩者疊加：範圍是主持人畫的框，安全區是
   *  投影機會吃掉的最外圈。刻意推出畫面下方（下緣 > 100）的用法不拉回來。 */
  function insetArea(area) {
    if (!safeArea || !area) return area;
    var top = area.top < safeArea ? safeArea : area.top;
    var bottom = area.top + area.height;
    if (bottom > 100 - safeArea && bottom <= 100) bottom = 100 - safeArea;
    return { top: top, height: Math.max(0, bottom - top) };
  }

  function fetchDisplayLayer() {
    try {
      fetch("/display-layer", { credentials: "same-origin" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(applyDisplayLayer)
        .catch(function () { /* 拿不到就用預設，overlay 不該因此不顯示 */ });
    } catch (_) { /* no-op */ }
  }
  fetchDisplayLayer();
  var defaultFontSize = parseInt(params.get("fontSize"), 10) || 0; // 0 = use server value
  var defaultOpacity = parseInt(params.get("opacity"), 10) || 0;  // 0 = use server value
  var idleAfterMs = parseInt(params.get("idleAfter"), 10) || cfg.idleAfterMs || 30000;
  // 舊名 `hideIdle` 與下方的 function hideIdle() 撞名——var 賦值會把函式
  // 覆蓋成布林，導致 window.OverlayIdle.hide 變成 false（呼叫即拋錯）。
  var idleDisabled = params.get("idle") === "0";

  // ── Idle scene ─────────────────────────────────────────────────────────────
  var idleEl = document.getElementById("overlay-idle");
  var idleTimer = null;

  // 顯示/隱藏一律走下方的 showIdle()/hideIdle()（操作 .is-visible/.is-fading，
  // 與 overlay.css 對齊）。這裡只負責「有活動就收起、閒置 N 秒再叫出來」。
  function markActivity() {
    hideIdle();
    if (idleTimer) clearTimeout(idleTimer);
    if (idleDisabled || idleAfterMs <= 0) return;
    idleTimer = setTimeout(showIdle, idleAfterMs);
  }

  // ── Overlay Idle / QR (4-state Hero Lockup) ──────────────────────────────
  // Prototype priority-2-pieces.jsx:174 OverlayIdleQR. States:
  //   idle / scanning / paired / failed。原本每個狀態還配一行全大寫英文
  //   （STANDBY · WAITING FOR PAIR…）疊在中文標籤上——設計稿 04 要求
  //   「單語白話」，那行連同 .overlay-idle-topbar-en 一起拿掉了。
  // Manual control — admin / tray / desktop client invoke setState(state).
  var idleEl = null;
  var idleStateConfig = {
    idle: {
      label: "等待配對",
      // 伺服器找不到觀眾連得到的位址時，這一頁沒有 QR，也不把那個位址
      // （localhost）寫給全場看。
      subtitle: function (host) {
        return _joinReachable() ? "用手機掃描 QR 連入 " + host : "打字，就會飛到這個螢幕上";
      },
      noteHtml: function (code) { return '或輸入 6 碼連線碼：<span class="overlay-idle-pair-code" id="overlayIdlePairCode">' + code + '</span>'; },
      actionsHtml: '<span class="overlay-idle-hint">⌥⌘C 複製配對碼，ESC 進入設定</span>',
    },
    // 2026-09-08：這個狀態實際上只有**重連**會進來（見 onclose 的
    // _setIdleState("scanning")），首次配對握手從來沒有人呼叫過它。原本的
    // 文案是原型稿逐字搬過來的假資料——投影幕上會出現一支不存在的
    // 「iPhone · Safari · 192.168.1.84」。改成講重連這件真的在發生的事。
    scanning: {
      label: "重新連線中",
      subtitle: function (host) {
        return _joinReachable() ? "與 " + host + " 的連線中斷，正在重試" : "連線中斷，正在重試";
      },
      noteHtml: function () { return "觀眾送出的訊息會排隊，連上後補播"; },
      actionsHtml: '<span class="overlay-idle-hint">⌥⌘C 複製配對碼，ESC 進入設定</span>',
    },
    // `paired` 目前沒有任何呼叫端，但 `window.OverlayIdle.setState` 是公開的。
    // 原本的副標寫死「247 位觀眾已進入」——那是原型稿的數字，一旦有人接上
    // 這個狀態就會在投影幕上報一個假的人數。改成不需要資料也成立的說法。
    paired: {
      label: "已連線",
      subtitle: function () { return "觀眾可以開始送彈幕了"; },
      noteHtml: function () { return "Danmu Fire 已啟動，你可以講話了"; },
      actionsHtml: '<button type="button" class="overlay-idle-btn overlay-idle-btn-primary" data-overlay-idle-action="broadcast">開始顯示（SPACE）</button>',
    },
    failed: {
      label: "連線失敗",
      subtitle: function (host) {
        return _joinReachable() ? "找不到 " + host + "，請檢查網路" : "連線失敗，請檢查網路";
      },
      noteHtml: function () { return "確認伺服器已啟動，或手動輸入 /ws 位址"; },
      actionsHtml:
        '<button type="button" class="overlay-idle-btn overlay-idle-btn-primary" data-overlay-idle-action="retry">重試連線</button>' +
        '<button type="button" class="overlay-idle-btn overlay-idle-btn-secondary" data-overlay-idle-action="manual">手動輸入位址</button>',
    },
  };
  var PAIR_CODE_KEY = "danmu.overlayPairCode.v1";

  function _generatePairCode() {
    try {
      var cached = localStorage.getItem(PAIR_CODE_KEY);
      if (cached && /^\d{2}-\d{2}-\d{2}$/.test(cached)) return cached;
    } catch (_) {}
    var rand = function () { return String(Math.floor(Math.random() * 100)).padStart(2, "0"); };
    var code = rand() + "-" + rand() + "-" + rand();
    try { localStorage.setItem(PAIR_CODE_KEY, code); } catch (_) {}
    return code;
  }

  // Deterministic 29×29 fake-QR pattern with finder boxes at TL/TR/BL.
  // Matches prototype QrBlock seeded random (seed=42, threshold=0.5).
  function _renderQr() {
    var qr = document.getElementById("overlayIdleQr");
    if (!qr || qr.dataset.rendered === "1") return;
    var N = 29;
    var size = 168; // 180 - 2*6 padding
    var cell = size / N;
    // LCG from prototype line 319
    var s = 42 >>> 0;
    var rand = function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 0xFFFFFFFF; };
    var cells = [];
    for (var i = 0; i < N * N; i++) cells.push(rand() > 0.5 ? 1 : 0);
    // Stamp finder boxes at TL / TR / BL.
    function stamp(cx, cy) {
      for (var y = 0; y < 7; y++) for (var x = 0; x < 7; x++) {
        var xx = cx + x, yy = cy + y;
        if (xx < N && yy < N) {
          var edge = x === 0 || x === 6 || y === 0 || y === 6;
          var inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          cells[yy * N + xx] = (edge || inner) ? 1 : 0;
        }
      }
      // Quiet ring around finder box
      for (var yy2 = -1; yy2 < 8; yy2++) for (var xx2 = -1; xx2 < 8; xx2++) {
        if (xx2 === -1 || xx2 === 7 || yy2 === -1 || yy2 === 7) {
          var rx = cx + xx2, ry = cy + yy2;
          if (rx >= 0 && rx < N && ry >= 0 && ry < N) cells[ry * N + rx] = 0;
        }
      }
    }
    stamp(0, 0); stamp(N - 7, 0); stamp(0, N - 7);
    var rects = "";
    for (var k = 0; k < cells.length; k++) {
      if (cells[k]) {
        var x = (k % N) * cell;
        var y = Math.floor(k / N) * cell;
        rects += '<rect x="' + x.toFixed(2) + '" y="' + y.toFixed(2) + '" width="' + cell.toFixed(2) + '" height="' + cell.toFixed(2) + '" fill="#000"/>';
      }
    }
    qr.innerHTML =
      '<svg viewBox="0 0 ' + size + ' ' + size + '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">' +
      rects + '</svg>';
    qr.dataset.rendered = "1";
  }

  // 待機畫面上寫給觀眾看的位址。以伺服器給的入場網址為準（用 localhost 開
  // 這一頁時，伺服器會換成區網位址）；沒有才退回這一頁自己的位址。
  function _hostName() {
    try {
      var joinUrl = window.OVERLAY_CONFIG && window.OVERLAY_CONFIG.joinUrl;
      if (joinUrl) return String(joinUrl).replace(/^[a-z]+:\/\//i, "").replace(/\/$/, "");
      return window.location.host;
    } catch (_) { return "danmu.local"; }
  }

  function _joinReachable() {
    try {
      return !(window.OVERLAY_CONFIG && window.OVERLAY_CONFIG.joinReachable === false);
    } catch (_) { return true; }
  }

  function _setIdleState(state) {
    if (!idleEl) idleEl = document.getElementById("overlay-idle");
    if (!idleEl) return;
    var cfg = idleStateConfig[state] || idleStateConfig.idle;
    idleEl.dataset.state = state;
    var host = _hostName();
    var subtitleEl = document.getElementById("overlayIdleSubtitle");
    if (subtitleEl) subtitleEl.textContent = cfg.subtitle(host);
    var chipLabel = idleEl.querySelector(".overlay-idle-chip-label");
    if (chipLabel) chipLabel.textContent = cfg.label;
    var noteEl = document.getElementById("overlayIdleNote");
    if (noteEl) noteEl.innerHTML = cfg.noteHtml(_generatePairCode());
    var actionsEl = document.getElementById("overlayIdleActions");
    if (actionsEl) actionsEl.innerHTML = cfg.actionsHtml;
  }

  function showIdle() {
    if (idleDisabled) return;          // ?idle=0 明確關閉待機畫面
    if (!idleEl) idleEl = document.getElementById("overlay-idle");
    if (!idleEl) return;
    _renderQr();
    if (!idleEl.dataset.state) _setIdleState("idle");
    idleEl.classList.remove("is-fading");
    idleEl.classList.add("is-visible");
  }

  function hideIdle() {
    if (!idleEl) idleEl = document.getElementById("overlay-idle");
    if (!idleEl) return;
    idleEl.classList.add("is-fading");
    setTimeout(function () {
      if (idleEl) {
        idleEl.classList.remove("is-visible");
        idleEl.classList.remove("is-fading");
      }
    }, 550);
  }

  window.OverlayIdle = {
    show: showIdle,
    hide: hideIdle,
    setState: _setIdleState,
    toggle: function () {
      if (!idleEl) idleEl = document.getElementById("overlay-idle");
      if (idleEl && idleEl.classList.contains("is-visible")) hideIdle();
      else showIdle();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    idleEl = document.getElementById("overlay-idle");
    if (idleEl) {
      idleEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-overlay-idle-action]");
        if (!btn) return;
        var act = btn.dataset.overlayIdleAction;
        if (act === "broadcast") hideIdle();
        else if (act === "retry") _setIdleState("idle");
        else if (act === "manual") {
          // Future: open manual ws:// prompt. For now, log.
          console.info("[overlay-idle] manual address entry requested");
        }
      });
    }
  });

  // ── Overlay Connecting (P2-2) ──────────────────────────────────────────────
  // Shown from page-load until the first WS message arrives (or 500ms after
  // WS open, whichever is sooner). Transparent-safe — sits above the black
  // chromakey but below danmu elements; hidden via class + display:none.
  var connectingEl = null;
  var connectingHideTimer = null;
  var connectingDidHide = false;

  function hideConnecting() {
    if (connectingDidHide) return;
    connectingDidHide = true;
    if (connectingHideTimer) {
      clearTimeout(connectingHideTimer);
      connectingHideTimer = null;
    }
    if (!connectingEl) connectingEl = document.getElementById("overlay-connecting");
    if (!connectingEl) return;
    connectingEl.classList.remove("is-visible");
    connectingEl.classList.add("is-fading");
    setTimeout(function () {
      if (connectingEl) connectingEl.style.display = "none";
    }, 360);
  }

  document.addEventListener("DOMContentLoaded", function () {
    connectingEl = document.getElementById("overlay-connecting");
  });

  // ── WebSocket state ────────────────────────────────────────────────────────
  var ws = null;
  var reconnectAttempts = 0;
  var heartbeatInterval = null;
  var lastHeartbeatResponse = Date.now();

  // ── 斷線提示 ───────────────────────────────────────────────────────────────
  // 重連失敗 3 次以上時，在左下角放一張小卡片。畫面其他地方保持透明：
  // OBS 的瀏覽器來源也用這一頁，蓋滿整個畫面會讓直播變黑。
  var _silentModeEl = null;
  var _silentLastConnected = null;
  var _silentTimer = 0;

  function _showSilentMode(info) {
    if (!_silentLastConnected && lastHeartbeatResponse) _silentLastConnected = lastHeartbeatResponse;
    var el = document.getElementById("overlay-silent-mode");
    if (!el) {
      el = document.createElement("div");
      el.id = "overlay-silent-mode";
      el.className = "overlay-silent";
      el.setAttribute("role", "status");
      el.innerHTML = ''
        + '<div class="overlay-silent__title">'
        +   '<span class="overlay-silent__dot" aria-hidden="true"></span>'
        +   '<span data-silent-sub>大螢幕已斷線，重新連線中</span>'
        + '</div>'
        + '<div class="overlay-silent__line" data-silent-last>上次連線：—</div>'
        + '<div class="overlay-silent__line" data-silent-target>連線位址：—</div>';
      document.body.appendChild(el);
    }
    _silentModeEl = el;

    var backoffSec = Math.round((info.backoffMs || 0) / 1000);
    var subEl = el.querySelector("[data-silent-sub]");
    var targetEl = el.querySelector("[data-silent-target]");
    if (subEl) subEl.textContent = "大螢幕已斷線，" + backoffSec + " 秒後重試（第 " + info.attempt + " 次）";
    if (targetEl) targetEl.textContent = "連線位址：" + (info.target || "—");

    if (!_silentTimer) {
      var renderLast = function () {
        var lastNode = _silentModeEl && _silentModeEl.querySelector("[data-silent-last]");
        if (!lastNode || !_silentLastConnected) return;
        var ago = (Date.now() - _silentLastConnected) / 1000;
        var label;
        if (ago < 60) label = Math.floor(ago) + " 秒前";
        else label = Math.floor(ago / 60) + " 分 " + Math.floor(ago % 60) + " 秒前";
        var d = new Date(_silentLastConnected);
        var pad = function (n) { return ("0" + n).slice(-2); };
        lastNode.textContent = "上次連線："
          + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds())
          + "（" + label + "）";
      };
      renderLast(); // 不要先顯示一秒「—」
      _silentTimer = setInterval(renderLast, 1000);
    }
  }

  function _hideSilentMode() {
    if (_silentModeEl && _silentModeEl.parentNode) {
      _silentModeEl.parentNode.removeChild(_silentModeEl);
    }
    _silentModeEl = null;
    if (_silentTimer) { clearInterval(_silentTimer); _silentTimer = 0; }
  }
  var HEARTBEAT_TIMEOUT = 30000;

  function getReconnectDelay(attempt) {
    // 退避 1→2→4→8→10 秒，之後每 10 秒一次，±20% 抖動；跟桌面版投影同一套
    // （2026-12-25）。抖動讓同一場的多個畫面不會在伺服器回來的同一刻一起連。
    var base = Math.min(1000 * Math.pow(2, Math.min(attempt, 10)), 10000);
    return Math.round(base + base * 0.2 * (Math.random() * 2 - 1));
  }

  function startHeartbeat() {
    clearInterval(heartbeatInterval);
    lastHeartbeatResponse = Date.now();

    heartbeatInterval = setInterval(function () {
      if (ws && ws.readyState === WebSocket.OPEN) {
        try {
          ws.send(JSON.stringify({ type: "heartbeat", timestamp: Date.now() }));
          if (Date.now() - lastHeartbeatResponse > HEARTBEAT_TIMEOUT) {
            console.log("[overlay] Heartbeat timeout, closing connection");
            clearInterval(heartbeatInterval);
            dropSocket("heartbeat timeout");
          }
        } catch (e) {
          console.error("[overlay] Heartbeat send error:", e.message);
          clearInterval(heartbeatInterval);
          dropSocket("heartbeat send failed");
        }
      }
    }, 15000);
  }

  // 判定連線已死時直接走斷線流程，不等 onclose：TCP 已經靜默斷掉時，瀏覽器
  // 送出關閉訊框後要等很久才放棄（跟桌面版 overlay-ws.js 同一套）。
  function dropSocket(reason) {
    var dead = ws;
    if (!dead || dead.readyState === WebSocket.CLOSED) return;
    var onclose = dead.onclose;
    dead.onclose = null;
    dead.onerror = null;
    dead.onmessage = null;
    try { dead.close(); } catch (_) { /* already closing */ }
    console.log("[overlay] Dropping connection:", reason);
    if (typeof onclose === "function") onclose.call(dead, { code: 1006, reason: reason });
  }

  // 主動確認連線還活著（2026-12-25，參考 alma PM-267）：睡眠喚醒、換網路、
  // OBS 切回場景後，連線常常已經死了卻還是 OPEN。送一次心跳，5 秒內沒有任何
  // 訊息就判定斷線；已經斷線、正在退避的就立刻重試。
  var PROBE_TIMEOUT = 5000;
  var CONNECT_TIMEOUT = 10000;
  var probeTimer = null;
  var connectTimer = null;
  // 收到的訊息數（探測用計數判斷，不比時間戳；見 overlay-ws.js）。
  var messagesReceived = 0;
  function checkAlive(trigger) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      if (probeTimer) return;
      var probed = ws;
      var seenBefore = messagesReceived;
      try {
        probed.send(JSON.stringify({ type: "heartbeat", timestamp: Date.now() }));
      } catch (_) {
        dropSocket(trigger + ": send failed");
        return;
      }
      probeTimer = setTimeout(function () {
        probeTimer = null;
        if (ws === probed && probed.readyState === WebSocket.OPEN && messagesReceived === seenBefore) {
          dropSocket(trigger + ": no reply in " + PROBE_TIMEOUT / 1000 + "s");
        }
      }, PROBE_TIMEOUT);
    } else if (!ws || ws.readyState === WebSocket.CLOSING || ws.readyState === WebSocket.CLOSED) {
      console.log("[overlay] " + trigger + ", reconnecting now");
      reconnectAttempts = 0;
      connect();
    }
  }

  var reconnectTimer = null;

  function connect() {
    let nextEffect = null;
    // 排好的重連與手動觸發的 connect()（例如 OBS 切回場景）只留一個；舊
    // socket 的 onclose 也先拆掉，不然關掉它會再排一次重連，兩條鏈互相把
    // 對方剛連上的 socket 關掉。
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
    clearTimeout(probeTimer);
    probeTimer = null;
    clearTimeout(connectTimer);
    if (ws) {
      // 舊 socket 的 onclose 不會再跑，它負責的清理在這裡先做。
      window.OverlayPoll?.hide();
      clearInterval(heartbeatInterval);
      ws.onclose = null;
      ws.onerror = null;
      try { ws.close(); } catch (_) { /* ignore */ }
    }

    var scheme = location.protocol === "https:" ? "wss" : "ws";
    var url = scheme + "://" + location.host + wsPath;
    if (wsToken) {
      url += (url.indexOf("?") === -1 ? "?" : "&") + "token=" + encodeURIComponent(wsToken);
    }

    console.log("[overlay] Connecting to", url);
    ws = new WebSocket(url);
    // 每次嘗試都有上限（參考 alma 的 REGISTER_TIMEOUT）：被吞掉的連線既不成功
    // 也不失敗，要等作業系統的 TCP 逾時才輪到下一次。
    var attempt = ws;
    connectTimer = setTimeout(function () {
      if (ws === attempt && attempt.readyState === WebSocket.CONNECTING) dropSocket("connect timeout");
    }, CONNECT_TIMEOUT);

    ws.onopen = function () {
      clearTimeout(connectTimer);
      console.log("[overlay] Connected");
      // 退避計數在收到第一則伺服器訊息時才歸零（見 onmessage）：連線密碼不對
      // （1008）、連線數已滿（1013）都是握手完成後才被關，在這裡歸零會變成
      // 每秒重試，左下角的斷線提示也永遠出不來。
      lastHeartbeatResponse = Date.now();
      startHeartbeat();
      // Reset idle state back to "idle" palette (cyan dot, no spinner).
      _setIdleState("idle");
      // Hide CONNECTING state 500ms after WS open (or when first message lands,
      // whichever fires sooner — see ws.onmessage).
      if (!connectingDidHide && !connectingHideTimer) {
        connectingHideTimer = setTimeout(hideConnecting, 500);
      }
      // 重新連上就收掉左下角的斷線提示。
      _hideSilentMode();
    };

    ws.onclose = function (event) {
      console.log("[overlay] Connection closed", event.code);
      // This question may end offline. Reconnection supplies the current one.
      window.OverlayPoll?.hide();
      clearInterval(heartbeatInterval);

      var delay = getReconnectDelay(reconnectAttempts);
      var nextAttempt = reconnectAttempts + 1;
      console.log("[overlay] Reconnecting in " + (delay / 1000) + "s (attempt " + nextAttempt + ")");
      // Flip idle to "scanning" (amber pulse) — prototype OverlayIdleQR
      // doesn't expose a separate "reconnecting" state, so we map both
      // first-pair handshake and reconnect attempts to the same visual.
      _setIdleState("scanning");
      // 重連失敗 3 次以上，在左下角放斷線提示（畫面其他地方保持透明）。
      if (reconnectAttempts >= 3) {
        _showSilentMode({
          attempt: reconnectAttempts + 1,
          backoffMs: delay,
          // 投影幕是公開畫面：只顯示位址，不印 ?token= 連線密碼。
          target: String(url).split("?")[0],
        });
      }
      reconnectTimer = setTimeout(connect, delay);
      reconnectAttempts++;
    };

    ws.onerror = function (error) {
      console.error("[overlay] WebSocket error:", error.message || error);
    };

    ws.onmessage = function (event) {
      lastHeartbeatResponse = Date.now();
      messagesReceived++;
      reconnectAttempts = 0;
      // Hide CONNECTING state on the first real message (beats the 500ms timer).
      if (!connectingDidHide) hideConnecting();
      var txt = event.data;

      if (txt === "connection" || txt === "heartbeat_ack") {
        return;
      }

      try {
        var data = JSON.parse(txt);

        // Sanitise whitespace in string fields
        if (data && typeof data === "object") {
          for (var key in data) {
            if (typeof data[key] === "string") {
              data[key] = data[key].replace(/\r\n|\r|\n|\t/g, " ");
            }
          }
        }

        if (data.type === "heartbeat_ack" || data.type === "broadcast_state") return;

        if (data.type === "ping") {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: "pong" }));
          }
          return;
        }

        if (window.OverlayMessage.control?.(data)) return;
        if (data.type === "effect_pulse") {
          if (data.target === "next-danmu") nextEffect = data;
          else showEffectBanner(data);
          return;
        }
        if (nextEffect && typeof data.text === "string") {
          data.effectCss = nextEffect;
          nextEffect = null;
        }

        if (data.type === "display_layer") {
          applyDisplayLayer(data.settings);
          return;
        }

        if (data.type === "clear") {
          nextEffect = null;
          document.querySelectorAll("[data-effect-banner]").forEach(el => el.remove());
          window.OverlayMessage.clear();
          danmuTracks.length = riseTracks.length = fixedTracks.length = 0;
          if (idleTimer) clearTimeout(idleTimer);
          showIdle();
          console.log("[overlay] Cleared by admin remote control");
          return;
        }

        if (data.type === "recall") {
          window.OverlayMessage.recall(data.message_id);
          return;
        }

        // Konami easter egg — admin pressed ↑↑↓↓←→←→BA. Freeze every visible
        // danmu in place, scale up + rotate + fly outward as particles, then
        // remove the lot. Pure visual; no state change.
        if (data.type === "konami") {
          if (typeof window.__konamiTrigger === "function") {
            window.__konamiTrigger();
          }
          return;
        }

        // Widget sync — render persistent overlay widgets
        if (data.type === "widget_sync") {
          renderWidgets(data.widgets || []);
          return;
        }

        // Poll update — delegate to OverlayPoll (overlay-poll.js) which renders
        // the prototype-aligned full-screen variants:
        //   active → centered panel + bars + countdown + QR
        //   ended  → winner-reveal celebration with confetti
        // Replaces the legacy 280px corner panel (pre-2026-04-27).
        if (data.type === "poll_update") {
          if (window.OverlayPoll && typeof window.OverlayPoll.render === "function") {
            window.OverlayPoll.render(data);
          }
          var legacyPanel = document.getElementById("poll-panel");
          if (legacyPanel) legacyPanel.remove();
          return;
        }

        if (false) { // legacy panel disabled — kept inline for git diff readability
          var panel = document.getElementById("poll-panel");

          if (data.state === "idle") {
            if (panel) panel.remove();
            return;
          }

          if (!panel) {
            panel = document.createElement("div");
            panel.id = "poll-panel";
            panel.style.cssText = "position:fixed;top:20px;right:20px;background:rgba(15,23,42,0.9);color:white;padding:16px 20px;border-radius:12px;font-family:sans-serif;z-index:9999;min-width:280px;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.1);";
            document.body.appendChild(panel);
          }

          // Clear previous content
          while (panel.firstChild) panel.removeChild(panel.firstChild);

          var maxCount = Math.max(1, Math.max.apply(null, (data.options || []).map(function (o) { return o.count; })));
          var icon = data.state === "ended" ? "\uD83D\uDCCA " : "\uD83D\uDDF3\uFE0F ";

          // Question header
          var header = document.createElement("div");
          header.style.cssText = "font-size:14px;font-weight:bold;margin-bottom:12px;color:#22d3ee;";
          header.textContent = icon + (data.question || "");
          panel.appendChild(header);

          // Option rows
          (data.options || []).forEach(function (o) {
            var row = document.createElement("div");
            row.style.marginBottom = "8px";

            var labelRow = document.createElement("div");
            labelRow.style.cssText = "display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px;";

            var labelLeft = document.createElement("span");
            var keyBold = document.createElement("b");
            keyBold.textContent = o.key + ".";
            labelLeft.appendChild(keyBold);
            labelLeft.appendChild(document.createTextNode(" " + o.text));

            // Viewer-facing poll: show vote count only. Per design brief the
            // viewer never sees percentages (admin-only metric).
            var labelRight = document.createElement("span");
            labelRight.textContent = String(o.count);

            labelRow.appendChild(labelLeft);
            labelRow.appendChild(labelRight);

            var barBg = document.createElement("div");
            barBg.style.cssText = "background:rgba(255,255,255,0.1);border-radius:4px;height:6px;overflow:hidden;";

            var barFill = document.createElement("div");
            barFill.style.cssText = "background:linear-gradient(90deg,#06b6d4,#22d3ee);height:100%;border-radius:4px;transition:width 0.3s;";
            barFill.style.width = (o.count / maxCount * 100) + "%";

            barBg.appendChild(barFill);
            row.appendChild(labelRow);
            row.appendChild(barBg);
            panel.appendChild(row);
          });

          // Total votes footer
          var footer = document.createElement("div");
          footer.style.cssText = "font-size:11px;color:#94a3b8;margin-top:8px;";
          footer.textContent = "Total: " + (data.total_votes || 0) + " votes";
          panel.appendChild(footer);

          if (data.state === "ended") {
            setTimeout(function () { if (panel) { panel.style.opacity = "0"; panel.style.transition = "opacity 2s"; } }, 5000);
            setTimeout(function () { if (panel) panel.remove(); }, 7000);
          }
          return;
        }

        window.OverlayMessage.installStyles(data);

        // Play sound if present
        if (data.sound && data.sound.url) {
          try {
            var audio = new Audio(data.sound.url);
            audio.volume = data.sound.volume || 1.0;
            audio.play().catch(function () {});
          } catch (e) { /* ignore sound errors */ }
        }

        var messageSocket = ws;
        showdanmu(data).then(function (confirmed) {
          if (confirmed === true && typeof data.message_id === "string" &&
              ws === messageSocket && messageSocket.readyState === WebSocket.OPEN) {
            messageSocket.send(JSON.stringify({ type: "render_ack", message_id: data.message_id }));
          }
        }).catch(function (error) { console.warn("[overlay] Render not confirmed:", error.message); });
      } catch (e) {
        console.error("[overlay] Error processing message:", e.message);
      }
    };
  }

  // Reconnect on visibility change (e.g. OBS scene switch)
  // 回到前景（OBS 切回場景）、網路恢復、電腦剛睡醒：主動確認連線。握手中
  // （CONNECTING）的不打斷，見 checkAlive。
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") checkAlive("visible");
  });
  window.addEventListener("online", function () { checkAlive("online"); });
  // 睡眠時計時器停擺：醒來後兩次 tick 的間隔遠大於 5 秒，就當作剛喚醒。
  var lastTick = Date.now();
  setInterval(function () {
    var now = Date.now();
    if (now - lastTick > 20000) checkAlive("wake");
    lastTick = now;
  }, 5000);

  // ── Track management ───────────────────────────────────────────────────────
  var danmuTracks = [];
  var riseTracks = [];
  var fixedTracks = [];
  var cachedWidth = document.documentElement.clientWidth;
  var cachedHeight = document.documentElement.clientHeight;

  window.addEventListener("resize", function () {
    cachedWidth = document.documentElement.clientWidth;
    cachedHeight = document.documentElement.clientHeight;
  });

  function showdanmu(data) {
    markActivity();
    var speed = Math.max(0.5, Math.min(3, parseFloat(data.speed) || 1));
    return window.OverlayMessage.render({
      ...data,
      color: "#" + data.color,
      opacity: defaultOpacity || data.opacity || 75,
      size: defaultFontSize || data.size || 50,
    }, {
      area: insetArea(data.displayArea || displayAreaCfg),
      duration: 20000 - (speed - 0.5) * 18000 / 2.5,
      screenWidth: cachedWidth, screenHeight: cachedHeight, safe: safeArea,
      tracks: data.layout === "rise" ? riseTracks : danmuTracks,
      fixedTracks, maxTracks, collisionDetection: avoidOverlap,
    });
  }

  // ── Widget Rendering ──────────────────────────────────────────────────────

  var WIDGET_POSITIONS = {
    "top-left": "top:20px;left:20px;",
    "top-center": "top:20px;left:50%;transform:translateX(-50%);",
    "top-right": "top:20px;right:20px;",
    "bottom-left": "bottom:20px;left:20px;",
    "bottom-center": "bottom:20px;left:50%;transform:translateX(-50%);",
    "bottom-right": "bottom:20px;right:20px;",
    "center": "top:50%;left:50%;transform:translate(-50%,-50%);"
  };

  function renderWidgets(widgets) {
    // Remove stale widget elements
    document.querySelectorAll("[data-widget-id]").forEach(function (el) {
      var keep = widgets.some(function (w) { return w.id === el.getAttribute("data-widget-id") && w.visible; });
      if (!keep) el.remove();
    });

    widgets.forEach(function (w) {
      if (!w.visible) return;
      var existing = document.querySelector('[data-widget-id="' + w.id + '"]');

      if (w.type === "scoreboard") renderScoreboard(w, existing);
      else if (w.type === "ticker") renderTicker(w, existing);
      else if (w.type === "label") renderLabel(w, existing);
    });
  }

  function _widgetBase(w, existing) {
    var el = existing || document.createElement("div");
    el.setAttribute("data-widget-id", w.id);
    var posStyle = WIDGET_POSITIONS[w.position] || WIDGET_POSITIONS["top-left"];
    el.style.cssText = "position:fixed;" + posStyle + "z-index:9998;font-family:sans-serif;pointer-events:none;transition:opacity 0.3s;";
    if (!existing) document.body.appendChild(el);
    return el;
  }

  function renderScoreboard(w, existing) {
    var cfg = w.config || {};
    var el = _widgetBase(w, existing);
    while (el.firstChild) el.removeChild(el.firstChild);

    el.style.background = cfg.bgColor || "rgba(15,23,42,0.85)";
    el.style.color = cfg.textColor || "#fff";
    el.style.padding = "12px 20px";
    el.style.borderRadius = "10px";
    el.style.backdropFilter = "blur(8px)";
    el.style.border = "1px solid rgba(255,255,255,0.1)";
    el.style.minWidth = "200px";

    if (cfg.title) {
      var title = document.createElement("div");
      title.style.cssText = "font-size:" + Math.max(10, (cfg.fontSize || 18) * 0.8) + "px;font-weight:bold;margin-bottom:8px;text-align:center;opacity:0.8;text-transform:uppercase;letter-spacing:1px;";
      title.textContent = cfg.title;
      el.appendChild(title);
    }

    var teams = cfg.teams || [];
    if (teams.length >= 2) {
      // Side-by-side layout for 2 teams
      var row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;justify-content:center;gap:16px;";

      teams.forEach(function (team, i) {
        var cell = document.createElement("div");
        cell.style.cssText = "text-align:center;min-width:60px;";

        var score = document.createElement("div");
        score.style.cssText = "font-size:" + (cfg.fontSize || 18) * 2 + "px;font-weight:bold;color:" + (team.color || "#06b6d4") + ";line-height:1;";
        score.textContent = team.score;
        cell.appendChild(score);

        var name = document.createElement("div");
        name.style.cssText = "font-size:" + (cfg.fontSize || 18) * 0.7 + "px;margin-top:4px;opacity:0.8;";
        name.textContent = team.name;
        cell.appendChild(name);

        row.appendChild(cell);

        // Add separator between teams (not after last)
        if (i < teams.length - 1) {
          var sep = document.createElement("div");
          sep.style.cssText = "font-size:" + (cfg.fontSize || 18) + "px;opacity:0.4;";
          sep.textContent = ":";
          row.appendChild(sep);
        }
      });
      el.appendChild(row);
    }
  }

  function renderTicker(w, existing) {
    var cfg = w.config || {};
    var el = _widgetBase(w, existing);

    // Only rebuild if content changed
    var contentKey = JSON.stringify(cfg.messages || []);
    if (el.getAttribute("data-ticker-key") === contentKey) return;
    el.setAttribute("data-ticker-key", contentKey);

    while (el.firstChild) el.removeChild(el.firstChild);

    el.style.background = cfg.bgColor || "rgba(15,23,42,0.85)";
    el.style.color = cfg.textColor || "#fff";
    el.style.padding = "6px 0";
    el.style.borderRadius = "0";
    el.style.overflow = "hidden";
    el.style.width = "100vw";
    el.style.left = "0";
    el.style.transform = "none";
    // Override position for ticker — always full width at its vertical position
    if (w.position.indexOf("bottom") === 0) {
      el.style.top = "auto";
      el.style.bottom = "0";
    } else {
      el.style.top = "0";
      el.style.bottom = "auto";
    }

    var messages = cfg.messages || [];
    if (messages.length === 0) return;

    var sep = cfg.separator || " \u2022 ";
    var fullText = messages.join(sep) + sep;

    var track = document.createElement("div");
    track.style.cssText = "display:flex;white-space:nowrap;font-size:" + (cfg.fontSize || 16) + "px;padding:0 8px;";

    // Duplicate text for seamless loop
    for (var i = 0; i < 2; i++) {
      var span = document.createElement("span");
      span.textContent = fullText;
      span.style.paddingRight = "40px";
      track.appendChild(span);
    }
    el.appendChild(track);

    // Calculate animation duration based on text length and speed
    var speed = cfg.speed || 60;
    var textWidth = fullText.length * (cfg.fontSize || 16) * 0.6; // approximate
    var duration = textWidth / speed;

    // Inject ticker animation
    var tickerStyleId = "ticker-anim-" + w.id;
    var existingStyle = document.getElementById(tickerStyleId);
    if (existingStyle) existingStyle.remove();
    var style = document.createElement("style");
    style.id = tickerStyleId;
    style.textContent = "@keyframes ticker-" + w.id + " { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }";
    document.head.appendChild(style);

    track.style.animation = "ticker-" + w.id + " " + duration + "s linear infinite";
  }

  function renderLabel(w, existing) {
    var cfg = w.config || {};
    var el = _widgetBase(w, existing);
    while (el.firstChild) el.removeChild(el.firstChild);

    el.style.background = cfg.bgColor || "rgba(15,23,42,0.85)";
    el.style.color = cfg.textColor || "#fff";
    el.style.padding = cfg.padding || "8px 16px";
    el.style.borderRadius = "8px";
    el.style.backdropFilter = "blur(8px)";
    el.style.border = "1px solid rgba(255,255,255,0.1)";
    el.style.fontSize = (cfg.fontSize || 24) + "px";
    el.style.fontWeight = "bold";

    var textNode = document.createTextNode(cfg.text || "");
    el.appendChild(textNode);
  }

  // ── Konami easter egg ─────────────────────────────────────────────────────
  // Triggered by admin POST /admin/konami/trigger → WS broadcast → onmessage
  // dispatches `{type:"konami"}` here. Freezes every visible danmu, scales
  // them up + spins outward 360°, fades to 0, then removes all of them.
  // Pure visual; no state change. Reduced-motion clients skip the animation
  // and just clear the screen.
  window.__konamiTrigger = function () {
    var nodes = document.querySelectorAll(
      "h1.danmu, img.danmu, div.danmu-wrapper, div[style*='translateX']"
    );
    if (!nodes.length) return;

    var prefersReduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      nodes.forEach(function (n) { n.remove(); });
      return;
    }

    var screenW = window.innerWidth || document.documentElement.clientWidth;
    var screenH = window.innerHeight || document.documentElement.clientHeight;
    var cx = screenW / 2;
    var cy = screenH / 2;
    var maxFly = Math.max(screenW, screenH) * 0.7;
    var DURATION_MS = 1200;

    nodes.forEach(function (el, i) {
      var rect = el.getBoundingClientRect();
      // Pin each element at its current screen position so the existing
      // scroll/float animation no longer tugs it sideways.
      el.style.transition = "none";
      el.style.animation = "none";
      el.style.position = "fixed";
      el.style.left = rect.left + "px";
      el.style.top = rect.top + "px";
      el.style.right = "auto";
      el.style.bottom = "auto";
      el.style.transform = "none";
      el.style.willChange = "transform, opacity";
      el.style.zIndex = "10000";

      // Compute outward vector relative to screen centre. Items already
      // off-centre fly further in their natural direction; centred items
      // get a deterministic angle from their index so they don't pile up.
      var elCx = rect.left + rect.width / 2;
      var elCy = rect.top + rect.height / 2;
      var dx = elCx - cx;
      var dy = elCy - cy;
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len < 40) {
        var ang = (i * 137.5) * Math.PI / 180;  // golden-angle stagger
        dx = Math.cos(ang);
        dy = Math.sin(ang);
        len = 1;
      }
      var ux = dx / len;
      var uy = dy / len;
      var fly = maxFly * (0.6 + Math.random() * 0.6);
      var flyX = ux * fly;
      var flyY = uy * fly;
      var spin = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 540);

      // Force layout flush before applying the transition so Safari picks
      // up the initial position frame.
      void el.offsetWidth;

      el.style.transition =
        "transform " + DURATION_MS + "ms cubic-bezier(0.22, 0.94, 0.62, 1), " +
        "opacity " + DURATION_MS + "ms ease-out";
      el.style.transform =
        "translate(" + flyX.toFixed(0) + "px, " + flyY.toFixed(0) + "px) " +
        "rotate(" + spin.toFixed(0) + "deg) scale(2.4)";
      el.style.opacity = "0";
    });

    setTimeout(function () {
      nodes.forEach(function (n) {
        if (n && n.parentNode) n.parentNode.removeChild(n);
      });
      console.log("[overlay] 🎮 KONAMI · cleared", nodes.length, "danmu");
    }, DURATION_MS + 50);
  };

  // ── Start ──────────────────────────────────────────────────────────────────
  connect();
})();
