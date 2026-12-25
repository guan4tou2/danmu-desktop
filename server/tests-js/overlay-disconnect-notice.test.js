const fs = require("node:fs");
const path = require("node:path");
const loadScript = require("./helpers/load-script");

// 網頁顯示端斷線（重連失敗 3 次以上）時，左下角出現一張小卡片。
// OBS 瀏覽器來源也用這一頁：卡片不能蓋滿畫面，也不能把 ?token= 連線密碼
// 印在投影幕上。重新連上就收掉。

const sockets = [];

class FakeWebSocket {
  constructor(url) {
    this.url = url;
    this.readyState = 0;
    sockets.push(this);
  }
  send() {}
  close() {}
}
FakeWebSocket.OPEN = 1;

const latest = () => sockets[sockets.length - 1];

function failOnce() {
  const before = sockets.length;
  latest().onclose({ code: 1006 });
  // 等到下一次重連建立新的 socket（退避最長 16 秒）。
  for (let i = 0; i < 40 && sockets.length === before; i++) jest.advanceTimersByTime(1000);
}

beforeAll(() => {
  jest.useFakeTimers();
  window.OVERLAY_CONFIG = { wsToken: "s3cret-token" };
  document.body.innerHTML = '<div id="danmubody"></div>';
  window.WebSocket = FakeWebSocket;
  window.fetch = jest.fn(() => new Promise(() => {}));
  jest.spyOn(console, "log").mockImplementation(() => {});
  loadScript("effect-pulse.js");
  loadScript("overlay-layout.js");
  loadScript("overlay-render-confirmation.js");
  loadScript("overlay-message.js");
  loadScript("overlay.js");
});

afterAll(() => jest.useRealTimers());

test("the socket really carries the token (so the redaction below means something)", () => {
  expect(latest().url).toContain("token=s3cret-token");
});

test("after three failed reconnects a corner notice appears without the token", () => {
  for (let i = 0; i < 3; i++) failOnce();
  expect(document.getElementById("overlay-silent-mode")).toBeNull();
  latest().onclose({ code: 1006 });
  const notice = document.getElementById("overlay-silent-mode");
  expect(notice).not.toBeNull();
  expect(notice.getAttribute("role")).toBe("status");
  expect(notice.textContent).toContain("大螢幕已斷線");
  expect(notice.textContent).toContain("/ws");
  expect(notice.textContent).not.toContain("s3cret-token");
  expect(notice.textContent).not.toContain("token=");
  // 上次連線時間立刻就有，不先顯示「—」。
  expect(notice.querySelector("[data-silent-last]").textContent).not.toContain("—");
});

test("reconnecting removes the notice", () => {
  for (let i = 0; i < 40 && !latest().onopen; i++) jest.advanceTimersByTime(1000);
  const before = sockets.length;
  for (let i = 0; i < 40 && sockets.length === before; i++) jest.advanceTimersByTime(1000);
  latest().readyState = 1;
  latest().onopen();
  expect(document.getElementById("overlay-silent-mode")).toBeNull();
});

test("the notice is styled by a sheet overlay.html loads, and stays in a corner", () => {
  const root = path.resolve(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "templates/overlay.html"), "utf8");
  expect(html).toMatch(/css\/overlay\.css/);
  const css = fs.readFileSync(path.join(root, "static/css/overlay.css"), "utf8");
  const rule = css.match(/\.overlay-silent\s*\{([^}]*)\}/);
  expect(rule).not.toBeNull();
  expect(rule[1]).toMatch(/position:\s*fixed/);
  expect(rule[1]).toMatch(/bottom:/);
  expect(rule[1]).not.toMatch(/inset:\s*0/);
  expect(rule[1]).toMatch(/pointer-events:\s*none/);
});
