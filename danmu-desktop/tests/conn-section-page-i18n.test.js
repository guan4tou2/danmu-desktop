// The page loads i18n.js before renderer.bundle.js. Connection labels follow
// that instance, including when the locale arrives after settings hydration.
const { test, expect, beforeEach, afterEach } = require("@jest/globals");

jest.mock("../renderer-modules/settings", () => ({
  loadSettings: () => ({ host: "", port: "" }),
  saveSettings: () => {},
}));

function buildDOM() {
  document.body.innerHTML = `
    <input id="conn-server-input" value="" />
    <input id="host-input" value="" hidden />
    <input id="port-input" value="" hidden />
    <input id="ws-token-input" value="" />
    <div data-client-server-host></div>
    <div data-conn-canonical-preview></div>
    <button data-conn-test-btn type="button"><span data-i18n="connTestBtn">x</span></button>
    <div data-conn-test-chip></div>
    <div data-conn-display></div>
    <div data-conn-edit hidden></div>
    <div data-conn-last-addr></div>
    <div data-conn-last-when data-empty></div>
    <div data-conn-auth-status></div>
  `;
}

beforeEach(() => {
  jest.resetModules();
  buildDOM();
});

afterEach(() => {
  delete global.i18n;
});

test("uses the page locale for in-flight and failed connection tests", async () => {
  global.i18n = require("../i18n");
  global.i18n.currentLang = "zh";

  const { initConnSection } = require("../renderer-modules/conn-section-wire");
  const api = { testConnection: jest.fn(() => Promise.resolve({ ok: false, error: "timeout" })) };
  initConnSection({ api });

  const zh = require("../locales/zh/translation.json");
  const btnLabel = document.querySelector("[data-i18n='connTestBtn']");
  expect(btnLabel.textContent).toBe(zh.connTestBtn);

  document.getElementById("conn-server-input").value = "danmu.example.com:443";
  document.querySelector("[data-conn-test-btn]").click();
  const chip = document.querySelector("[data-conn-test-chip]");
  expect(chip.textContent).toBe(zh.connTesting);

  await new Promise((r) => setTimeout(r, 0));
  expect(chip.dataset.state).toBe("fail");
  expect(chip.textContent).toBe(zh.connErrTimeout);
  expect(chip.textContent).not.toMatch(/[A-Za-z]/);
});

test("late locale detection keeps a saved address and localizes the password status", () => {
  global.i18n = require("../i18n");
  document.getElementById("host-input").value = "example.com";
  document.getElementById("port-input").value = "8443";
  document.getElementById("ws-token-input").value = "test";
  const host = document.querySelector("[data-client-server-host]");
  host.dataset.i18n = "connHostEmptyHint";
  const connection = require("../renderer-modules/conn-section-wire").initConnSection();
  global.i18n.setLanguage("zh");
  connection.refreshLabels();
  expect(host.textContent).toBe("example.com:8443");
  expect(document.querySelector("[data-conn-auth-status]").textContent)
    .toContain(global.i18n.t("connAuthStatusSet"));
});
