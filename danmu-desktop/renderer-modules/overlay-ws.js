const { installStyles, recall, control } = require("../../server/static/js/overlay-message");
const showEffectBanner = require("../../shared/effect-pulse");
const { clearDanmu, setDisplayPath } = require("./track-manager");

// overlay-ws.js — WebSocket client for the overlay (child) window.
//
// Historically this logic lived as an 800-line template string in
// main-modules/child-ws-script.js and was injected via executeJavaScript
// after did-finish-load. It is now a real module in the child bundle
// (overlay-entry.js); the per-session values that used to be string-
// interpolated (IP/port/animation settings/token/idle-screen host+QR)
// arrive as a config object from main via the overlay:get-config invoke.
//
// v5.3.0+: WS merged onto Flask's port. The overlay connects via
// wss://IP:PORT/ws + token query (same port as the web UI).

/** Pure URL builder — kept separate so the wss/token shape is unit-testable. */
function buildWsUrl(ip, port, token) {
  let url = `wss://${ip}:${port}/ws`;
  if (token) {
    url = `${url}?token=${encodeURIComponent(token)}`;
  }
  return url;
}

/**
 * Boots the overlay WS client. All connection state lives in this closure —
 * calling it again starts an independent client (main only ever calls it
 * once per overlay window).
 *
 * @param {Object} config - built by main-modules/child-ws-script.js
 *   buildOverlayConfig(): { ip, port, startupAnimationSettings, wsAuthToken,
 *   displayHost, qrSvg }
 */
function initOverlayWs(config) {
  if (config.tuning) window.overlayTuning = config.tuning;
  if ("path" in config) {
    setDisplayPath(config.path);
    window.API.onOverlayPath(setDisplayPath);
  }
  const tuning = config.tuning;
  const IP_ADDR = String(config.ip);
  const HTTPS_PORT_NUM = Number(config.port);
  const STARTUP_ANIM_SETTINGS = config.startupAnimationSettings || { enabled: false };
  const WS_AUTH_TOKEN = config.wsAuthToken || "";
  console.log(IP_ADDR, HTTPS_PORT_NUM, "wss");
  const url = buildWsUrl(IP_ADDR, HTTPS_PORT_NUM, WS_AUTH_TOKEN);
  // 投影安全區把顯示範圍再往內縮一圈（設計稿 16 · OS1）。模組沒載進來時
  // 原樣放行——安全區是加分項，不該讓彈幕整個不顯示。
  function _insetArea(area) {
    const dl = window.OverlayDisplayLayer;
    return dl && typeof dl.insetArea === "function" ? dl.insetArea(area) : (area || { top: 0, height: 100 });
  }
  let ws = null;

  function renderMessage(data, socket, retries = 0) {
    if (socket !== ws) return;
    if (typeof window.showdanmu !== "function") {
      if (retries >= 30) {
        console.error("[WebSocket] window.showdanmu unavailable after 30 retries, dropping danmu");
        return;
      }
      console.warn("[WebSocket] window.showdanmu not ready, retrying in 100ms");
      setTimeout(() => renderMessage(data, socket, retries + 1), 100);
      return;
    }

    // The public desktop plugin API uses a 1–10 speed scale.
    const speed = Math.max(0.5, Math.min(3, Number(data.speed) || 1));
    const rendered = window.showdanmu(
      data.text, tuning ? (data.opacity ?? 75) * tuning.opacity / 100 : data.opacity,
      "#" + (data.color || "ffffff"), data.size, 1 + (speed - 0.5) * 9 / 2.5,
      data.fontInfo, data.textStyles, tuning?.safe != null ? data.displayArea : _insetArea(data.displayArea),
      data.effectCss || null, data.layout || "scroll", data.layoutConfig || null,
      data.nickname || null, data.emojis || null, data.message_id || null, data.isImage === true, ...(data.localOnly ? [true] : [])
    );
    Promise.resolve(rendered).then((confirmed) => {
      if (confirmed === true && typeof data.message_id === "string" &&
          socket === ws && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ type: "render_ack", message_id: data.message_id }));
      }
    }).catch((error) => console.warn("[WebSocket] Render not confirmed:", error.message));
  }

  let pollFadeTimer = null;
  let pollRemoveTimer = null;
  let reconnectAttempts = 0;
  let reconnectTimer = null;
  let policyRejected = false;
  // 第一次就連不上（位址錯、伺服器沒開）或被伺服器拒絕時，不再重試，交給
  // 主視窗顯示錯誤。連上過之後斷線則一直重試：大螢幕通常沒人盯著，伺服器
  // 重啟或網路恢復後要自己接回來。
  let reconnectStopped = false;
  // 開場動畫只在這個視窗第一次連上時播；不能看 reconnectAttempts（主動重連會
  // 把它歸零，見 checkAlive）。
  let hasConnected = false;
  // 退避 1→2→4→8→10 秒，之後每 10 秒一次，±20% 抖動。原本 3→6→12→24→30 秒、
  // 10 次後放棄：伺服器重啟 25 秒，實測恢復後還要再等 19 秒才接回；斷超過
  // 約 3.7 分鐘就要有人手動重開（2026-12-25 實測，owner 決定改）。
  const reconnectBaseDelay = 1000;
  const reconnectMaxDelay = 10000;
  let heartbeatInterval = null;
  let lastHeartbeatResponse = Date.now();
  const heartbeatTimeout = 30000;
  let connectionLost = false;
  let connectionTimeout = null;
  const connectionTimeoutDuration = 10000;
  let isFirstConnectionAttempt = true;
  let lastSentStatus = null;
  let statusSendTimeout = null;
  let displayState = null;
  let lastMessageSecond = -1;

  function reportDiagnostics(messageReceived = false) {
    if (displayState && window.API?.sendOverlayDiagnostics) {
      // The control window shows whole seconds. Keep state changes immediate
      // and limit only the redundant "last received" IPC during a burst.
      if (messageReceived) {
        const second = Math.floor(Date.now() / 1000);
        if (second === lastMessageSecond) return;
        lastMessageSecond = second;
      }
      window.API.sendOverlayDiagnostics({ state: displayState, messageReceived });
    }
  }

  function getReconnectDelay(attempt) {
    const exponential = reconnectBaseDelay * Math.pow(2, Math.min(attempt, 10));
    const capped = Math.min(exponential, reconnectMaxDelay);
    // Add ±20% jitter to avoid thundering herd when multiple windows reconnect
    const jitter = capped * 0.2 * (Math.random() * 2 - 1);
    return Math.round(capped + jitter);
  }

  function sendConnectionStatus(status, attempt, maxAttempts, reason) {
    if (statusSendTimeout) {
      clearTimeout(statusSendTimeout);
      statusSendTimeout = null;
    }
    if (lastSentStatus === status && status !== "disconnected") {
      return;
    }
    statusSendTimeout = setTimeout(() => {
      if (window.API && typeof window.API.sendConnectionStatus === "function") {
        try {
          window.API.sendConnectionStatus(status, attempt, maxAttempts, reason);
          lastSentStatus = status;
        } catch (e) {
          console.error("Error sending connection status:", e.message);
        }
      } else {
        setTimeout(() => sendConnectionStatus(status, attempt, maxAttempts, reason), 100);
      }
      statusSendTimeout = null;
    }, 200);
  }

  // 判定連線已死時直接走斷線流程，不等 onclose：TCP 已經靜默斷掉時，瀏覽器
  // 送出關閉訊框後要等很久才放棄，這段時間大螢幕什麼都不做。
  function dropSocket(reason) {
    const dead = ws;
    if (!dead || dead.readyState === WebSocket.CLOSED) return;
    const onclose = dead.onclose;
    dead.onclose = null;
    dead.onerror = null;
    dead.onmessage = null;
    try {
      dead.close();
    } catch (_) {
      // already closing
    }
    console.log("Dropping connection:", reason);
    if (typeof onclose === "function") onclose.call(dead, { code: 1006, reason });
  }

  // 主動確認連線還活著（2026-12-25，參考 alma PM-267）：睡眠喚醒、換網路後
  // 連線常常已經死了卻還是 OPEN，原本要等心跳逾時（30～45 秒）才發現。
  // 送一次心跳，5 秒內沒有任何訊息就判定斷線。已經斷線、正在退避的就立刻重試。
  const probeTimeout = 5000;
  let probeTimer = null;
  // 收到的訊息數：探測用計數判斷「送出後有沒有收到東西」，不比時間戳——同
  // 一毫秒內收到的上一則訊息會讓時間戳比較誤判。
  let messagesReceived = 0;
  function checkAlive(trigger) {
    if (policyRejected) return;
    if (ws && ws.readyState === WebSocket.OPEN) {
      if (probeTimer) return;
      const probed = ws;
      const seenBefore = messagesReceived;
      try {
        probed.send(JSON.stringify({ type: "heartbeat", timestamp: Date.now() }));
      } catch (_) {
        dropSocket(`${trigger}: send failed`);
        return;
      }
      probeTimer = setTimeout(() => {
        probeTimer = null;
        if (ws === probed && probed.readyState === WebSocket.OPEN && messagesReceived === seenBefore) {
          connectionLost = true;
          dropSocket(`${trigger}: no reply in ${probeTimeout / 1000}s`);
        }
      }, probeTimeout);
    } else if (!ws || ws.readyState === WebSocket.CLOSED) {
      // 等待中的重連提早做；退避從頭算。
      reconnectAttempts = 0;
      connect();
    }
  }

  function startHeartbeat() {
    clearInterval(heartbeatInterval);
    lastHeartbeatResponse = Date.now();

    heartbeatInterval = setInterval(() => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        try {
          ws.send(JSON.stringify({ type: "heartbeat", timestamp: Date.now() }));
          const timeSinceLastResponse = Date.now() - lastHeartbeatResponse;
          if (timeSinceLastResponse > heartbeatTimeout) {
            console.log("Heartbeat timeout, connection may be lost");
            clearInterval(heartbeatInterval);
            if (ws.readyState === WebSocket.OPEN) {
              connectionLost = true;
              dropSocket("heartbeat timeout");
            }
          }
        } catch (error) {
          console.error("Error sending heartbeat:", error.message);
          clearInterval(heartbeatInterval);
          if (ws.readyState === WebSocket.OPEN) {
            connectionLost = true;
            ws.close();
          }
        }
      }
    }, 15000);
  }

  function connect() {
    let nextEffect = null;
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
    clearTimeout(probeTimer);
    probeTimer = null;

    if (connectionTimeout) {
      clearTimeout(connectionTimeout);
      connectionTimeout = null;
    }

    if (isFirstConnectionAttempt) {
      connectionTimeout = setTimeout(() => {
        if (ws && ws.readyState !== WebSocket.OPEN) {
          console.log("Connection timeout - server unreachable");
          try {
            ws.close();
          } catch (e) {
            // Connection might already be closed
          }
          sendConnectionStatus("connection-failed");
          reconnectStopped = true;
        }
      }, connectionTimeoutDuration);
    } else {
      // 重連的每一次嘗試也要有上限（參考 alma 的 REGISTER_TIMEOUT）：被吞掉的
      // 連線（換網路途中、封包被丟）既不成功也不失敗，要等作業系統的 TCP
      // 逾時才輪到下一次。
      connectionTimeout = setTimeout(() => {
        connectionTimeout = null;
        if (ws && ws.readyState === WebSocket.CONNECTING) dropSocket("connect timeout");
      }, connectionTimeoutDuration);
    }

    ws = new WebSocket(url);

    ws.onopen = () => {
      if (connectionTimeout) {
        clearTimeout(connectionTimeout);
        connectionTimeout = null;
      }
      isFirstConnectionAttempt = false;
      // 喚醒螢幕重連成功後，之後的斷線要照常重試（1008 另由 policyRejected 擋）。
      reconnectStopped = false;

      console.log("Connection opened");
      const isFirstConnection = !hasConnected;
      hasConnected = true;
      // 退避計數不在這裡歸零：伺服器會先完成握手、再用 1013（連線數已滿）之類
      // 關掉，在這裡歸零的話退避永遠停在第一格，變成每秒重試。收到第一則
      // 伺服器訊息（見 onmessage）才算真的連上。
      connectionLost = false;
      lastHeartbeatResponse = Date.now();
      startHeartbeat();

      sendConnectionStatus("connected");

      if (!isFirstConnection) {
        return;
      }

      const showSceneAnimation = (animationText) => {
        const oldStyle = document.getElementById("link-start-style");
        if (oldStyle) oldStyle.remove();
        const oldScene = document.querySelector(".scene");
        if (oldScene) oldScene.remove();
        const oldLinkStart = document.querySelector(".link-start");
        if (oldLinkStart) oldLinkStart.remove();

        const style = document.createElement("style");
        style.id = "link-start-style";
        style.textContent = `
          /* Orbitron 700 comes from child.css @font-face (vendored woff2) —
             injected <style> shares the same document, so the family
             resolves without any network fetch. */
          html, body {
            height: 100%;
            width: 100%;
            overflow: hidden;
            background-color: transparent;
          }

          body {
            text-align: center;
          }

          body:before {
            content: '';
            display: inline-block;
            height: 100%;
            vertical-align: middle;
          }

          .scene {
            display: inline-block;
            vertical-align: middle;
            perspective: 5px;
            perspective-origin: 50% 50%;
            position: relative;
            opacity: 0;
            transform: scale(0.2);
            animation: scene-zoom-in 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }

          .wrap {
            position: absolute;
            width: 1000px;
            height: 1000px;
            left: -500px;
            top: -500px;
            transform-style: preserve-3d;
            animation: move 6s infinite linear;
            animation-fill-mode: forwards;
          }

          .wrap:nth-child(2) {
            animation: move 6s infinite linear;
            animation-delay: 3s;
          }

          .wall {
            width: 100%;
            height: 100%;
            position: absolute;
            background: url(assets/linkstart.png);
            background-size: cover;
            opacity: 0;
            animation: fade 6s infinite linear;
            animation-delay: 0;
          }

          .wrap:nth-child(2) .wall {
            animation-delay: 3s;
          }

          .wall-right { transform: rotateY(90deg) translateZ(500px); }
          .wall-left { transform: rotateY(-90deg) translateZ(500px); }
          .wall-top { transform: rotateX(90deg) translateZ(500px); }
          .wall-bottom { transform: rotateX(-90deg) translateZ(500px); }
          .wall-back { transform: rotateX(180deg) translateZ(500px); }

          @keyframes move {
            0% { transform: translateZ(-500px) rotateY(0deg); }
            100% { transform: translateZ(500px) rotateY(360deg); }
          }

          @keyframes fade {
            0%   { opacity: 0; }
            20%  { opacity: 0.8; }
            80%  { opacity: 0.8; }
            100% { opacity: 0; }
          }

          @keyframes scene-zoom-in {
            from { opacity: 0; transform: scale(0.2); }
            to { opacity: 1; transform: scale(1); }
          }

          @keyframes scene-fade-out {
            from { opacity: 1; }
            to { opacity: 0; }
          }

          .link-start {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-family: 'Orbitron', sans-serif;
            font-size: 100px;
            font-weight: 700;
            color: #00d4ff;
            text-shadow:
              0 0 3px #00d4ff,
              0 0 6px #00d4ff,
              0 0 12px #00d4ff;
            z-index: 9999;
            animation: text-flicker 2s linear infinite, text-fade-in-out 4s ease-out forwards;
            opacity: 0;
          }

          .link-start::after,
          .link-start::before {
            content: attr(data-text);
            position: absolute;
            top: 0;
            left: 0;
            color: #00d4ff;
            background: transparent;
            overflow: hidden;
            clip: rect(0, 900px, 0, 0);
          }

          .link-start::after {
            left: 2px;
            text-shadow: -1px 0 red;
            animation: glitch-anim-1 2s infinite linear alternate-reverse;
          }

          .link-start::before {
            left: -2px;
            text-shadow: 1px 0 blue;
            animation: glitch-anim-2 3s infinite linear alternate-reverse;
          }

          @keyframes text-fade-in-out {
            0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            10%  { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            20%  { transform: translate(-50%, -50%) scale(1); }
            80%  { opacity: 1; }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(1.05); }
          }

          @keyframes text-flicker {
            0% { opacity:0.1; }
            2% { opacity:1; }
            8% { opacity:0.1; }
            9% { opacity:1; }
            12% { opacity:0.1; }
            20% { opacity:1; }
            25% { opacity:0.3; }
            30% { opacity:1; }
            70% { opacity:0.7; }
            72% { opacity:0.2; }
            77% { opacity:1; }
            100% { opacity:1; }
          }

          @keyframes glitch-anim-1 {
            0% { clip: rect(42px, 9999px, 44px, 0); }
            5% { clip: rect(17px, 9999px, 94px, 0); }
            10% { clip: rect(83px, 9999px, 86px, 0); }
            15% { clip: rect(28px, 9999px, 16px, 0); }
            20% { clip: rect(42px, 9999px, 62px, 0); }
            25% { clip: rect(34px, 9999px, 14px, 0); }
            30% { clip: rect(77px, 9999px, 77px, 0); }
            35% { clip: rect(61px, 9999px, 52px, 0); }
            40% { clip: rect(40px, 9999px, 50px, 0); }
            45% { clip: rect(43px, 9999px, 86px, 0); }
            50% { clip: rect(97px, 9999px, 82px, 0); }
            55% { clip: rect(26px, 9999px, 47px, 0); }
            60% { clip: rect(10px, 9999px, 10px, 0); }
            65% { clip: rect(74px, 9999px, 80px, 0); }
            70% { clip: rect(10px, 9999px, 15px, 0); }
            75% { clip: rect(35px, 9999px, 4px, 0); }
            80% { clip: rect(21px, 9999px, 74px, 0); }
            85% { clip: rect(2px, 9999px, 79px, 0); }
            90% { clip: rect(88px, 9999px, 7px, 0); }
            95% { clip: rect(43px, 9999px, 73px, 0); }
            100% { clip: rect(50px, 9999px, 95px, 0); }
          }

          @keyframes glitch-anim-2 {
            0% { clip: rect(85px, 9999px, 9px, 0); }
            5% { clip: rect(8px, 9999px, 3px, 0); }
            10% { clip: rect(42px, 9999px, 94px, 0); }
            15% { clip: rect(23px, 9999px, 33px, 0); }
            20% { clip: rect(38px, 9999px, 49px, 0); }
            25% { clip: rect(12px, 9999px, 48px, 0); }
            30% { clip: rect(81px, 9999px, 91px, 0); }
            35% { clip: rect(30px, 9999px, 75px, 0); }
            40% { clip: rect(88px, 9999px, 100px, 0); }
            45% { clip: rect(22px, 9999px, 66px, 0); }
            50% { clip: rect(1px, 9999px, 52px, 0); }
            55% { clip: rect(41px, 9999px, 40px, 0); }
            60% { clip: rect(28px, 9999px, 86px, 0); }
            65% { clip: rect(59px, 9999px, 55px, 0); }
            70% { clip: rect(7px, 9999px, 20px, 0); }
            75% { clip: rect(32px, 9999px, 83px, 0); }
            80% { clip: rect(54px, 9999px, 26px, 0); }
            85% { clip: rect(24px, 9999px, 12px, 0); }
            90% { clip: rect(74px, 9999px, 69px, 0); }
            95% { clip: rect(10px, 9999px, 7px, 0); }
            100% { clip: rect(20px, 9999px, 75px, 0); }
          }
        `;
        document.head.appendChild(style);

        const scene = document.createElement("div");
        scene.className = "scene";
        scene.innerHTML = `
          <div class="wrap">
            <div class="wall wall-right"></div>
            <div class="wall wall-left"></div>
            <div class="wall wall-top"></div>
            <div class="wall wall-bottom"></div>
            <div class="wall wall-back"></div>
          </div>
          <div class="wrap">
            <div class="wall wall-right"></div>
            <div class="wall wall-left"></div>
            <div class="wall wall-top"></div>
            <div class="wall wall-bottom"></div>
            <div class="wall wall-back"></div>
          </div>
        `;
        document.body.appendChild(scene);

        const linkStart = document.createElement("div");
        linkStart.className = "link-start";
        linkStart.textContent = animationText || "Link Start";
        linkStart.setAttribute("data-text", animationText || "Link Start");
        document.body.appendChild(linkStart);

        const totalDuration = 3000;
        const fadeOutDuration = 1500;

        setTimeout(() => {
          scene.style.animation = `scene-fade-out ${fadeOutDuration / 1000}s ease-out forwards`;
          setTimeout(() => {
            document.body.contains(scene) && scene.remove();
            document.head.contains(style) && style.remove();
            document.body.contains(linkStart) && linkStart.remove();
          }, fadeOutDuration);
        }, totalDuration);
      };

      if (STARTUP_ANIM_SETTINGS && STARTUP_ANIM_SETTINGS.enabled !== false) {
        let animationText = "LINK START";
        if (STARTUP_ANIM_SETTINGS.type === "domain-expansion") {
          animationText = "領域展開";
        } else if (STARTUP_ANIM_SETTINGS.type === "custom" && STARTUP_ANIM_SETTINGS.customText) {
          animationText = STARTUP_ANIM_SETTINGS.customText;
        }

        // The flask-sock server accepts the handshake first then closes
        // with 1008 if WS_REQUIRE_TOKEN is enabled and the token is
        // missing/invalid. ws.onopen still fires in that case, so we wait
        // briefly and only play the intro if the socket is still alive.
        setTimeout(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            showSceneAnimation(animationText);
          }
        }, 800);
      }
    };

    ws.onclose = (event) => {
      console.log("Connection closed", event.code, event.reason);
      lastMessageSecond = -1;
      displayState = null;
      clearTimeout(pollFadeTimer);
      clearTimeout(pollRemoveTimer);
      document.getElementById("poll-panel")?.remove();
      clearInterval(heartbeatInterval);

      if (connectionTimeout) {
        clearTimeout(connectionTimeout);
        connectionTimeout = null;
      }

      // 1008 = Policy Violation. The server uses this for token auth and
      // Origin-allowlist rejection. Reconnecting won't help — stop and
      // surface the failure to the user. (Capacity limits close with 1013
      // Try Again Later instead, which falls through to normal backoff.)
      if (event.code === 1008) {
        policyRejected = true;
        console.error("WebSocket rejected by server (1008):", event.reason);
        // 伺服器關閉時寫明原因：連線密碼不對是 "unauthorized"，其餘（例如
        // Origin 不在允許清單）都算被拒絕。主視窗依此換掉「請確認位址」的說明。
        sendConnectionStatus(
          "connection-failed",
          undefined,
          undefined,
          event.reason === "unauthorized" ? "unauthorized" : "rejected"
        );
        reconnectStopped = true;
        return;
      }

      if (reconnectStopped) return;
      if (isFirstConnectionAttempt && reconnectAttempts === 0) {
        sendConnectionStatus("connection-failed");
        reconnectStopped = true;
        return;
      }

      const nextAttempt = reconnectAttempts + 1;
      sendConnectionStatus("disconnected", nextAttempt);

      const delay = getReconnectDelay(reconnectAttempts);
      console.log(`Attempting to reconnect in ${(delay / 1000).toFixed(1)}s (attempt ${nextAttempt})...`);
      reconnectTimer = setTimeout(connect, delay);
      reconnectAttempts++;
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error.message);
      if (isFirstConnectionAttempt && connectionTimeout) {
        clearTimeout(connectionTimeout);
        connectionTimeout = null;
      }
    };

    ws.onmessage = (event) => {
      lastHeartbeatResponse = Date.now();
      messagesReceived++;
      reconnectAttempts = 0;

      let txt = event.data;

      if (txt === "connection") {
        console.log(txt);
      } else if (txt === "heartbeat_ack") {
        console.log("Received heartbeat response");
      } else {
        try {
          let data = JSON.parse(txt);
          if (data && typeof data === "object") {
            for (const key in data) {
              if (typeof data[key] === "string") {
                data[key] = data[key].replace(/\r\n|\r|\n|\t/g, " ");
              }
            }
          }

          if (data.type === "heartbeat_ack") {
            console.log("Received heartbeat response");
            return;
          }
          if (data.type === "ping") {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ type: "pong" }));
            }
            return;
          }

          if (data.type === "broadcast_state") {
            displayState = data.state;
            reportDiagnostics();
            return;
          }

          // 顯示層設定（設計稿 16 · OS1／OS2）：投影安全區與淺底描邊。
          // admin 一改就推過來，不必重開顯示層。
          if (control?.(data)) return;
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
            if (window.OverlayDisplayLayer) window.OverlayDisplayLayer.apply(data.settings);
            return;
          }

          // 管理員 Remote Control：清除所有彈幕（保留 #danmu-counter 等非彈幕元素）
          if (data.type === "clear") {
            nextEffect = null;
            document.querySelectorAll("[data-effect-banner]").forEach(el => el.remove());
            clearDanmu();
            if ("path" in config) window.API.resetOverlayTracks();
            console.log("[WebSocket] Overlay cleared by admin remote control");
            return;
          }

          if (data.type === "recall") {
            recall(data.message_id);
            return;
          }

          // Konami easter egg from web admin (POST /admin/konami/trigger
          // → server WS broadcast). Local Electron Konami detection still
          // goes through the existing IPC path in renderer-modules/konami.js;
          // this handler is the bridge for web-admin-triggered events so
          // ALL connected overlays (web + Electron) react together.
          if (data.type === "konami") {
            try {
              if (typeof window.__konamiTrigger === "function") {
                window.__konamiTrigger();
              } else {
                // Fallback: same freeze + explode + clear used by overlay.js
                var nodes = document.querySelectorAll(
                  "h1.danmu, img.danmu, div.danmu-wrapper, div[style*='translateX']"
                );
                if (nodes.length) {
                  var screenW = window.innerWidth;
                  var screenH = window.innerHeight;
                  var cx = screenW / 2;
                  var cy = screenH / 2;
                  var maxFly = Math.max(screenW, screenH) * 0.7;
                  var DURATION = 1200;
                  nodes.forEach(function (el, i) {
                    var rect = el.getBoundingClientRect();
                    el.style.transition = "none";
                    el.style.animation = "none";
                    el.style.position = "fixed";
                    el.style.left = rect.left + "px";
                    el.style.top = rect.top + "px";
                    el.style.right = "auto";
                    el.style.bottom = "auto";
                    el.style.transform = "none";
                    el.style.zIndex = "10000";
                    var elCx = rect.left + rect.width / 2;
                    var elCy = rect.top + rect.height / 2;
                    var dx = elCx - cx;
                    var dy = elCy - cy;
                    var len = Math.sqrt(dx * dx + dy * dy);
                    if (len < 40) {
                      var ang = (i * 137.5) * Math.PI / 180;
                      dx = Math.cos(ang);
                      dy = Math.sin(ang);
                      len = 1;
                    }
                    var fly = maxFly * (0.6 + Math.random() * 0.6);
                    var flyX = (dx / len) * fly;
                    var flyY = (dy / len) * fly;
                    var spin = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 540);
                    void el.offsetWidth;
                    el.style.transition =
                      "transform " + DURATION + "ms cubic-bezier(0.22, 0.94, 0.62, 1), opacity " + DURATION + "ms ease-out";
                    el.style.transform =
                      "translate(" + flyX.toFixed(0) + "px, " + flyY.toFixed(0) + "px) rotate(" +
                      spin.toFixed(0) + "deg) scale(2.4)";
                    el.style.opacity = "0";
                  });
                  setTimeout(function () {
                    nodes.forEach(function (n) {
                      if (n && n.parentNode) n.parentNode.removeChild(n);
                    });
                  }, DURATION + 50);
                }
              }
              console.log("[WebSocket] Konami easter egg triggered by admin");
            } catch (err) {
              console.warn("[WebSocket] Konami trigger error:", err && err.message);
            }
            return;
          }

          // 投票結果推上大螢幕（設計稿 09 · D3 ＋ 16 · OS3）。
          // 原本是右上角一張 280px 小面板、字 11–14px——投影出去後排讀不到。
          // 現在是置中 560px 毛玻璃卡：題目 30px、選項 22px、百分比等寬對齊，
          // 結果條同色（最高票不另外標色，讓數字說話），結束後 15 秒自動收起。
          if (data.type === "poll_update") {
            let panel = document.getElementById("poll-panel");

            clearTimeout(pollFadeTimer);
            clearTimeout(pollRemoveTimer);
            if (data.state === "idle" || data.current_index === -1) {
              if (panel) panel.remove();
              return;
            }

            if (!panel) {
              panel = document.createElement("div");
              panel.id = "poll-panel";
              document.body.appendChild(panel);
            }
            panel.style.opacity = "";

            while (panel.firstChild) panel.removeChild(panel.firstChild);

            var question = document.createElement("div");
            question.className = "overlay-poll-question";
            question.textContent = data.question || "";
            panel.appendChild(question);

            var pollStatus = document.createElement("div");
            pollStatus.className = "overlay-poll-status";
            pollStatus.textContent =
              (data.state === "ended" ? "投票結果" : "投票進行中") +
              "：" + (data.total_votes || 0) + " 票";
            panel.appendChild(pollStatus);

            var rows = document.createElement("div");
            rows.className = "overlay-poll-rows";
            (data.options || []).forEach(function (o) {
              var row = document.createElement("div");
              row.className = "overlay-poll-row";

              var label = document.createElement("span");
              label.className = "overlay-poll-label";
              label.textContent = o.text;

              var track = document.createElement("span");
              track.className = "overlay-poll-track";
              var fill = document.createElement("span");
              fill.className = "overlay-poll-fill";
              fill.style.width = (Number(o.percentage) || 0) + "%";
              track.appendChild(fill);

              var pct = document.createElement("span");
              pct.className = "overlay-poll-pct";
              pct.textContent = (Number(o.percentage) || 0) + "%";

              row.appendChild(label);
              row.appendChild(track);
              row.appendChild(pct);
              rows.appendChild(row);
            });
            panel.appendChild(rows);

            if (data.state === "ended") {
              // 設計稿 09 · D3：15 秒後自動收起（原本 5 秒開始淡出、7 秒移除，
              // 對「剛剛發生什麼」來說太短，後排的人常常還沒看完）。
              pollFadeTimer = setTimeout(function () {
                if (panel) panel.style.opacity = "0";
              }, 15000);
              pollRemoveTimer = setTimeout(function () { if (panel) panel.remove(); }, 15600);
            }
            return;
          }

          installStyles(data);

          // 播放音效（僅允許已連線 server / 本機來源）。
          // server 送的是相對路徑 "/static/sounds/x.mp3"（瀏覽器版 overlay
          // 同源可直接播；file:// 的 child.html 會解析成 file:///static/…），
          // 先絕對化成連線中 server 的 origin 再過 allowlist。
          // 用 startsWith(serverOrigin) 而非 regex：IP_ADDR 內含 "." 直接
          // 插進 regex 會變萬用字元。CSP media-src 是第二層閘門，host 級
          // 的細粒度仍靠這裡。
          if (data.sound && data.sound.url) {
            try {
              let soundUrl = String(data.sound.url);
              const serverOrigin = "https://" + IP_ADDR + ":" + HTTPS_PORT_NUM;
              if (soundUrl.startsWith("/")) soundUrl = serverOrigin + soundUrl;
              if (soundUrl.startsWith(serverOrigin + "/")
                  || /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(soundUrl)
                  || /^blob:/.test(soundUrl)
                  || /^data:audio\//.test(soundUrl)) {
                const audio = new Audio(soundUrl);
                audio.volume = Math.min(1.0, Math.max(0, Number(data.sound.volume) || 1.0));
                audio.play().catch(() => {});
              } else {
                console.warn("[WebSocket] Blocked non-local sound URL:", soundUrl.substring(0, 50));
              }
            } catch (e) { /* ignore sound errors */ }
          }

          if (data.text != null) reportDiagnostics(true);
          renderMessage(data, ws);
        } catch (e) {
          console.error(
            "Error processing message:",
            e.message,
            "Raw message was:",
            typeof txt === "string" ? txt.replace(/\n|\r|\t/g, " ") : txt
          );
        }
      }
    };
  }

  document.addEventListener("visibilitychange", () => {
    // Waking the display can recover from network loss even after automatic retries stop.
    if (document.visibilityState === "visible") checkAlive("visible");
  });
  window.addEventListener("online", () => checkAlive("online"));
  // 電腦睡眠時計時器停擺：醒來後兩次 tick 的間隔遠大於 5 秒，就當作剛喚醒。
  let lastTick = Date.now();
  setInterval(() => {
    const now = Date.now();
    if (now - lastTick > 20000) checkAlive("wake");
    lastTick = now;
  }, 5000);

  // v5.0.0+: real "clear" — drop currently-rendering danmu without
  // disconnecting WS. Main broadcasts overlay-clear via webContents.send;
  // preload exposes window.API.onOverlayClear for the child to subscribe.
  if (window.API && typeof window.API.onOverlayClear === "function") {
    window.API.onOverlayClear(function () {
      console.log("[Overlay] overlay-clear received — removing danmu nodes");
      clearDanmu();
    });
  }

  // ── Hydrate idle screen with actual server URL + QR ──────────────
  (function _hydrateIdleScreen() {
    var host = config.displayHost || "";
    var qrSvg = config.qrSvg || "";
    var subtitleEl = document.querySelector(".overlay-idle-subtitle");
    var urlEl = document.querySelector(".overlay-idle-url");
    var qrContainer = document.querySelector(".overlay-idle-qr");
    // 設計稿 09 · D1：副標是一句白話「打字，就會飛到這個螢幕上」（寫死在
    // child.html），網址單獨一行用等寬大字——原本把網址塞在副標句子中間，
    // 10 公尺外根本讀不出來。所以這裡只灌網址。
    if (subtitleEl && !subtitleEl.textContent.trim()) {
      subtitleEl.textContent = "打字，就會飛到這個螢幕上";
    }
    if (urlEl) {
      urlEl.textContent = host;
    }
    if (qrSvg && qrContainer) {
      qrContainer.innerHTML = qrSvg;
    }
  })();

  connect();
}

module.exports = { initOverlayWs, buildWsUrl };
