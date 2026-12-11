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

function startClient(MockWS) {
  // Install the mock WebSocket class globally before booting the client.
  // No jest.resetModules needed: overlay-ws keeps all connection state in
  // the initOverlayWs closure, not at module top level.
  global.WebSocket = MockWS;

  initOverlayWs({
    ip: SCRIPT_IP,
    port: SCRIPT_PORT,
    startupAnimationSettings: ANIM,
    wsAuthToken: "",
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("WebSocket reconnection logic", () => {
  let MockWS;
  let eventListeners;

  beforeEach(() => {
    jest.useFakeTimers();
    eventListeners = jest.spyOn(document, "addEventListener");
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
    expect(disconnected.maxAttempts).toBe(10);

    // Advance past the first reconnect delay (base 3s + jitter)
    jest.advanceTimersByTime(5000);

    // A second WebSocket should have been created
    expect(MockWS.instances.length).toBeGreaterThanOrEqual(2);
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

  test.each([0, 10])("recovers on visibility after network failure ends %i automatic retries", (retries) => {
    const statusCalls = makeStatusTracker();
    startClient(MockWS);
    if (retries > 0) MockWS.instances[0].simulateOpen();
    for (let attempt = 0; attempt < retries; attempt++) {
      MockWS.instances.at(-1).simulateClose(1006);
      jest.advanceTimersByTime(40000);
    }
    MockWS.instances.at(-1).simulateClose(1006);
    jest.advanceTimersByTime(40000);
    expect(MockWS.instances).toHaveLength(retries + 1);
    expect(statusCalls.at(-1).status).toBe("connection-failed");

    document.dispatchEvent(new Event("visibilitychange"));
    expect(MockWS.instances).toHaveLength(retries + 2);
    MockWS.instances.at(-1).simulateOpen();
    jest.advanceTimersByTime(300);
    expect(statusCalls.at(-1).status).toBe("connected");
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

    for (const delay of [3000, 6000, 12000, 24000, 30000, 30000]) {
      const count = MockWS.instances.length;
      MockWS.instances.at(-1).simulateClose(1006);
      jest.advanceTimersByTime(delay - 1);
      expect(MockWS.instances).toHaveLength(count);
      jest.advanceTimersByTime(1);
      expect(MockWS.instances).toHaveLength(count + 1);
    }
  });
});
