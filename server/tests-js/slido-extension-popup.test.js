const fs = require("node:fs");
const path = require("node:path");

const extension = name => fs.readFileSync(path.resolve(__dirname, "../../slido-extension", name), "utf8");
const sendMessage = jest.fn();

beforeAll(async () => {
  document.body.innerHTML = new DOMParser().parseFromString(extension("popup.html"), "text/html").body.innerHTML;
  global.chrome = {
    storage: { local: { get: async () => ({}) } },
    runtime: { sendMessage },
  };
  sendMessage.mockResolvedValueOnce({ ok: true, stats: null });
  window.eval(extension("core.js"));
  window.eval(extension("popup.js"));
  document.dispatchEvent(new Event("DOMContentLoaded"));
  await Promise.resolve();
  await Promise.resolve();
});

afterAll(() => { delete global.chrome; });

test("popup and background use the same local defaults and keep custom endpoints", () => {
  expect(document.getElementById("serverUrl").value).toBe("http://localhost:8080");
  expect(document.getElementById("minIntervalMs").value).toBe("3000");
  const saved = window.SlidoDanmuCore.normalizeSettings({ serverUrl: "http://localhost:4000", enabled: false });
  expect(saved.serverUrl).toBe("http://localhost:4000");
  expect(saved.enabled).toBe(false);
});

test.each([
  [{ ok: true, outcome: "queued", standby: true }, "standby"],
  [{ ok: true, outcome: "queued", standby: false }, "space opens"],
  [{ ok: true, outcome: "held" }, "awaiting approval"],
  [{ ok: false, outcome: "blocked" }, "blocked"],
  [{ ok: false, error: "token_invalid" }, "Fire token rejected"],
  [{ ok: true, outcome: "sent" }, "Test forwarded"],
])("test feedback describes the actual server response %j", async (response, expected) => {
  sendMessage.mockResolvedValueOnce(response);
  const button = document.getElementById("test");
  button.click();
  expect(button.disabled).toBe(true);
  await Promise.resolve();
  expect(button.disabled).toBe(false);
  expect(document.getElementById("status").textContent).toContain(expected);
});
