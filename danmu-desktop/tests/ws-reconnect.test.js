/**
 * Integration tests for the WebSocket reconnection logic in
 * renderer-modules/overlay-ws.js (formerly the child-ws-script.js template
 * string — L2 de-injection turned it into a real module).
 *
 * Strategy: call initOverlayWs() in the jsdom environment, replacing the
 * global WebSocket with a mock that we control.
 */

const { initOverlayWs } = require("../renderer-modules/overlay-ws");

// ---------------------------------------------------------------------------
// Mock WebSocket factory
// ---------------------------------------------------------------------------

/**
 * Creates a controllable mock WebSocket class.
 * Each instance records events and exposes helpers to trigger them.
 */
function createMockWebSocketClass() {
  const instances = [];

  class MockWebSocket {
    constructor(url) {
      this.url = url;
      this.readyState = MockWebSocket.CONNECTING;
      this.onopen = null;
      this.onclose = null;
      this.onerror = null;
      this.onmessage = null;
      this._sentMessages = [];
      instances.push(this);
    }

    send(data) {
      this._sentMessages.push(data);
    }

    close() {
      this.readyState = MockWebSocket.CLOSED;
    }

    // --- Test helpers ---
    simulateOpen() {
      this.readyState = MockWebSocket.OPEN;
      this.onopen?.();
    }

    simulateClose(code = 1000) {
      this.readyState = MockWebSocket.CLOSED;
      this.onclose?.({ code });
    }

    simulateError() {
      this.onerror?.({ message: "mock error" });
    }

    simulateMessage(data) {
      this.onmessage?.({ data: typeof data === "string" ? data : JSON.stringify(data) });
    }
  }

  MockWebSocket.CONNECTING = 0;
  MockWebSocket.OPEN = 1;
  MockWebSocket.CLOSING = 2;
  MockWebSocket.CLOSED = 3;

  MockWebSocket.instances = instances;
  return MockWebSocket;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeStatusTracker() {
  const calls = [];
  window.API = {
    sendConnectionStatus(status, attempt, maxAttempts) {
      calls.push({ status, attempt, maxAttempts });
    },
  };
  return calls;
}

const SCRIPT_IP = "127.0.0.1";
const SCRIPT_PORT = "443";
const ANIM = { enabled: false };

function startClient(MockWS, startupAnimationSettings = ANIM) {
  // Install the mock WebSocket class globally before booting the client.
  // No jest.resetModules needed: overlay-ws keeps all connection state in
  // the initOverlayWs closure, not at module top level.
  global.WebSocket = MockWS;

  initOverlayWs({
    ip: SCRIPT_IP,
    port: SCRIPT_PORT,
    startupAnimationSettings,
    wsAuthToken: "",
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("WebSocket reconnection logic", () => {
  let MockWS;
  let eventListeners;
  let windowListeners;

  beforeEach(() => {
    jest.useFakeTimers();
    eventListeners = jest.spyOn(document, "addEventListener");
    windowListeners = jest.spyOn(window, "addEventListener");
    MockWS = createMockWebSocketClass();
    makeStatusTracker();
    // Reset document visibility to 'visible' default
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      get: () => "visible",
    });
  });

  afterEach(() => {
    for (const [type, handler] of eventListeners.mock.calls) {
      if (type === "visibilitychange") document.removeEventListener(type, handler);
    }
    for (const [type, handler] of windowListeners.mock.calls) {
      if (type === "online") window.removeEventListener(type, handler);
    }
    jest.restoreAllMocks();
    jest.useRealTimers();
    delete global.WebSocket;
  });

  // -------------------------------------------------------------------------
  // 1. Initial connection
  // -------------------------------------------------------------------------
  test("creates a WebSocket to the correct URL on first call", () => {
    startClient(MockWS);
    expect(MockWS.instances).toHaveLength(1);
    // v5.0.0+: WSS-only — always wss:// with /ws path.
    expect(MockWS.instances[0].url).toBe(`wss://${SCRIPT_IP}:${SCRIPT_PORT}/ws`);
  });

  test("sends 'connected' status when connection opens", () => {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();

    // Allow debounce to settle
    jest.advanceTimersByTime(300);
    const connected = statusCalls.find((c) => c.status === "connected");
    expect(connected).toBeDefined();
  });

  // -------------------------------------------------------------------------
  // 2. First connection timeout → connection-failed
  // -------------------------------------------------------------------------
  test("sends connection-failed when initial connection times out", () => {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);

    // Trigger the 10-second connection timeout without the WS opening
    jest.advanceTimersByTime(10500);

    // Now simulate close (which fires when ws.close() is called by timeout handler)
    MockWS.instances[0].simulateClose();
    jest.advanceTimersByTime(300); // debounce

    const failed = statusCalls.find((c) => c.status === "connection-failed");
    expect(failed).toBeDefined();
  });

  // -------------------------------------------------------------------------
  // 3. Successful connection then disconnection → reconnects
  // -------------------------------------------------------------------------
  test("sends disconnected and schedules reconnect after server drops", () => {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);

    // First connection succeeds
    MockWS.instances[0].simulateOpen();
    jest.advanceTimersByTime(300);

    // Then server closes connection
    MockWS.instances[0].simulateClose(1006);
    jest.advanceTimersByTime(300); // debounce

    const disconnected = statusCalls.find((c) => c.status === "disconnected");
    expect(disconnected).toBeDefined();
    expect(disconnected.attempt).toBe(1);
    // 連上過之後斷線會一直重試，沒有次數上限可顯示。
    expect(disconnected.maxAttempts).toBeUndefined();

    // Advance past the first reconnect delay (base 1s + jitter)
    jest.advanceTimersByTime(1300);

    // A second WebSocket should have been created
    expect(MockWS.instances.length).toBeGreaterThanOrEqual(2);
  });

  test("keeps retrying past 10 attempts, at most about 10s apart", () => {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();
    jest.advanceTimersByTime(300);
    MockWS.instances[0].simulateClose(1006);

    // 每次重試都失敗：15 次之後仍在排下一次，且每次間隔不超過 10s + 20% 抖動。
    for (let i = 1; i <= 15; i++) {
      const before = MockWS.instances.length;
      jest.advanceTimersByTime(12000);
      expect(MockWS.instances.length).toBe(before + 1);
      MockWS.instances.at(-1).simulateClose(1006);
    }
    jest.advanceTimersByTime(300);
    expect(statusCalls.some((c) => c.status === "connection-failed")).toBe(false);
    expect(statusCalls.at(-1)).toMatchObject({ status: "disconnected", attempt: 16 });

    // 伺服器回來：下一次就接上。
    jest.advanceTimersByTime(12000);
    MockWS.instances.at(-1).simulateOpen();
    jest.advanceTimersByTime(300);
    expect(statusCalls.at(-1).status).toBe("connected");
  });

  test("becoming visible leaves an in-progress handshake alone", () => {
    startClient(MockWS);
    document.dispatchEvent(new Event("visibilitychange"));
    expect(MockWS.instances).toHaveLength(1);
    expect(MockWS.instances[0].readyState).toBe(MockWS.CONNECTING);
  });

  test("becoming visible waits for the closing socket's close event", () => {
    startClient(MockWS);
    const original = MockWS.instances[0];
    original.simulateOpen();
    original.readyState = MockWS.CLOSING;
    document.dispatchEvent(new Event("visibilitychange"));
    expect(MockWS.instances).toHaveLength(1);
  });

  test("becoming visible retries once and keeps a quickly restored connection online", () => {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();
    jest.advanceTimersByTime(300);
    MockWS.instances[0].simulateClose(1006);

    document.dispatchEvent(new Event("visibilitychange"));
    expect(MockWS.instances).toHaveLength(2);
    const replacement = MockWS.instances[1];
    replacement.simulateOpen();
    jest.advanceTimersByTime(5000);

    expect(MockWS.instances).toHaveLength(2);
    expect(replacement.readyState).toBe(MockWS.OPEN);
    expect(statusCalls.at(-1).status).toBe("connected");
  });

  test("becoming visible after a policy rejection does not restart the connection", () => {
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();
    MockWS.instances[0].simulateClose(1008);
    document.dispatchEvent(new Event("visibilitychange"));
    jest.advanceTimersByTime(5000);
    expect(MockWS.instances).toHaveLength(1);
  });

  // 連上過之後的斷線不會停止重試（見 "keeps retrying past 10 attempts"），
  // 只剩第一次就連不上這條路會停，喚醒螢幕時要能再試一次。
  test("recovers on visibility after the first connection attempt fails", () => {
    const retries = 0;
    const statusCalls = makeStatusTracker();
    startClient(MockWS);
    MockWS.instances.at(-1).simulateClose(1006);
    jest.advanceTimersByTime(40000);
    expect(MockWS.instances).toHaveLength(retries + 1);
    expect(statusCalls.at(-1).status).toBe("connection-failed");

    document.dispatchEvent(new Event("visibilitychange"));
    expect(MockWS.instances).toHaveLength(retries + 2);
    MockWS.instances.at(-1).simulateOpen();
    jest.advanceTimersByTime(300);
    expect(statusCalls.at(-1).status).toBe("connected");

    // 恢復之後再斷線，要照常自動重連（不能沿用第一次失敗留下的「停止重試」）。
    MockWS.instances.at(-1).simulateClose(1006);
    jest.advanceTimersByTime(1300);
    expect(MockWS.instances).toHaveLength(retries + 3);
  });

  // -------------------------------------------------------------------------
  // 4. Reconnect resets attempt counter on success
  // -------------------------------------------------------------------------
  test("resets reconnect counter after a successful reconnection", () => {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);

    // First connection succeeds, then drops
    MockWS.instances[0].simulateOpen();
    jest.advanceTimersByTime(300);
    MockWS.instances[0].simulateClose(1006);
    jest.advanceTimersByTime(5000);

    // Second WS connects successfully
    const ws2 = MockWS.instances[1];
    if (ws2) {
      ws2.simulateOpen();
      jest.advanceTimersByTime(300);

      const connectedCalls = statusCalls.filter((c) => c.status === "connected");
      expect(connectedCalls.length).toBeGreaterThanOrEqual(1);
    }
  });

  // -------------------------------------------------------------------------
  // 5. Heartbeat messages
  // -------------------------------------------------------------------------
  test("sends a heartbeat JSON message after opening", () => {
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();

    // Advance past 15-second heartbeat interval
    jest.advanceTimersByTime(16000);

    const ws = MockWS.instances[0];
    const heartbeats = ws._sentMessages.filter((m) => {
      try {
        return JSON.parse(m).type === "heartbeat";
      } catch {
        return false;
      }
    });
    expect(heartbeats.length).toBeGreaterThanOrEqual(1);
  });

  // -------------------------------------------------------------------------
  // 6. Message handling — ping/pong
  // -------------------------------------------------------------------------
  test("responds to ping with pong", () => {
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();
    MockWS.instances[0].simulateMessage({ type: "ping" });

    const pong = MockWS.instances[0]._sentMessages.find((m) => {
      try { return JSON.parse(m).type === "pong"; } catch { return false; }
    });
    expect(pong).toBeDefined();
  });

  test("ignores heartbeat_ack without crashing", () => {
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();
    expect(() => {
      MockWS.instances[0].simulateMessage({ type: "heartbeat_ack" });
    }).not.toThrow();
  });

  // -------------------------------------------------------------------------
  // 7. Exponential backoff — delays grow with each attempt
  // -------------------------------------------------------------------------
  test("exponential backoff: reconnect delay grows with each attempt", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.5); // no jitter
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();

    for (const delay of [1000, 2000, 4000, 8000, 10000, 10000]) {
      const count = MockWS.instances.length;
      MockWS.instances.at(-1).simulateClose(1006);
      jest.advanceTimersByTime(delay - 1);
      expect(MockWS.instances).toHaveLength(count);
      jest.advanceTimersByTime(1);
      expect(MockWS.instances).toHaveLength(count + 1);
    }
  });

  // -------------------------------------------------------------------------
  // 主動確認連線（2026-12-25，參考 alma）
  // -------------------------------------------------------------------------
  function connectedClient() {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);
    MockWS.instances[0].simulateOpen();
    jest.advanceTimersByTime(300);
    return statusCalls;
  }

  test("network back online: a silent socket is dropped after 5s and redialed", () => {
    const statusCalls = connectedClient();
    const socket = MockWS.instances[0];
    window.dispatchEvent(new Event("online"));
    expect(socket._sentMessages.some((m) => JSON.parse(m).type === "heartbeat")).toBe(true);

    jest.advanceTimersByTime(4900);
    expect(MockWS.instances).toHaveLength(1);
    jest.advanceTimersByTime(400);
    expect(statusCalls.some((c) => c.status === "disconnected")).toBe(true);
    // 不等 onclose（死掉的 TCP 可能很久才回）：退避 1s 後就重撥。
    jest.advanceTimersByTime(1300);
    expect(MockWS.instances).toHaveLength(2);
  });

  test("network back online: a socket that answers is kept", () => {
    const statusCalls = connectedClient();
    window.dispatchEvent(new Event("online"));
    MockWS.instances[0].simulateMessage({ type: "heartbeat_ack" });
    jest.advanceTimersByTime(6000);
    expect(MockWS.instances).toHaveLength(1);
    expect(statusCalls.at(-1).status).toBe("connected");
  });

  test("network back online during backoff: redials right away", () => {
    connectedClient();
    MockWS.instances[0].simulateClose(1006);
    expect(MockWS.instances).toHaveLength(1);
    window.dispatchEvent(new Event("online"));
    expect(MockWS.instances).toHaveLength(2);
    // 原本排好的那次不會再多撥一條。
    jest.advanceTimersByTime(1300);
    expect(MockWS.instances).toHaveLength(2);
  });

  test("a reconnect attempt that never opens is given up after 10s", () => {
    connectedClient();
    MockWS.instances[0].simulateClose(1006);
    jest.advanceTimersByTime(1300);
    expect(MockWS.instances).toHaveLength(2);
    // 第二條卡在 CONNECTING：10 秒後放棄，排下一次。
    jest.advanceTimersByTime(9800);
    expect(MockWS.instances).toHaveLength(2);
    jest.advanceTimersByTime(200 + 2500);
    expect(MockWS.instances).toHaveLength(3);
  });

  test("a reconnect triggered by the network coming back does not replay the startup animation", () => {
    makeStatusTracker();
    document.body.innerHTML = "";
    startClient(MockWS, { enabled: true });
    MockWS.instances[0].simulateOpen();
    jest.advanceTimersByTime(900);
    expect(document.querySelector(".link-start")).not.toBeNull();
    document.querySelectorAll(".scene, .link-start").forEach((el) => el.remove());

    MockWS.instances[0].simulateClose(1006);
    window.dispatchEvent(new Event("online"));
    MockWS.instances.at(-1).simulateOpen();
    jest.advanceTimersByTime(900);
    expect(document.querySelector(".link-start")).toBeNull();
  });

  test("a server that accepts then closes (1013) still backs off", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.5); // no jitter
    connectedClient();
    MockWS.instances[0].simulateMessage({ type: "broadcast_state" });
    MockWS.instances[0].simulateClose(1006);
    // 每次都握手成功、立刻被 1013 關掉，沒有任何訊息：間隔要照常變長。
    for (const delay of [1000, 2000, 4000, 8000]) {
      const count = MockWS.instances.length;
      jest.advanceTimersByTime(delay - 1);
      expect(MockWS.instances).toHaveLength(count);
      jest.advanceTimersByTime(1);
      expect(MockWS.instances).toHaveLength(count + 1);
      MockWS.instances.at(-1).simulateOpen();
      MockWS.instances.at(-1).simulateClose(1013);
    }
  });
});
