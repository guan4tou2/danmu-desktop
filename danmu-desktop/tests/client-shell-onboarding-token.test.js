/**
 * 首次設定精靈的「測試並繼續」：等連線測試的結果才關精靈。伺服器要連線密碼
 * （unauthorized）時展開密碼欄；密碼錯再說一次；連上才關。其他錯誤顯示原因。
 */
const { test, expect, beforeEach } = require("@jest/globals");
const fs = require("fs");
const path = require("path");

const SHELL_SRC = fs.readFileSync(path.join(__dirname, "..", "client-shell.js"), "utf8");

let calls;
let replies;

function mountShell() {
  document.body.innerHTML = `
    <div class="client-titlebar"></div>
    <div class="client-shell">
      <div data-client-main-card><button type="button" data-client-overlay-button>start</button></div>
      <div data-conn-display><button type="button" data-client-action="edit-conn">edit</button></div>
      <input id="conn-server-input" />
      <button type="button" data-conn-edit-save>save</button>
      <input id="host-input" /><input id="port-input" /><input id="ws-token-input" />
    </div>
    <div id="client-onboarding" role="dialog" aria-modal="true" hidden>
      <input id="client-onboarding-input" />
      <div data-onboarding-token hidden><input id="client-onboarding-token-input" /></div>
      <div data-onboarding-status hidden></div>
      <button type="button" data-onboarding-continue>go</button>
      <button type="button" data-onboarding-skip>skip</button>
    </div>`;
  // 模擬既有的儲存流程：把 host:port 寫進隱藏欄位；格式錯就標 aria-invalid，
  // 但跟真的一樣，格式對時不會把標記清掉。
  document.querySelector("[data-conn-edit-save]").addEventListener("click", () => {
    const field = document.getElementById("conn-server-input");
    if (/\s/.test(field.value)) {
      field.setAttribute("aria-invalid", "true");
      return;
    }
    const [host, port] = field.value.split(":");
    document.getElementById("host-input").value = host;
    document.getElementById("port-input").value = port || "443";
  });
  window.API = {
    testConnection: (payload) => {
      calls.push(payload);
      return Promise.resolve(replies.shift());
    },
  };
  // eslint-disable-next-line no-eval
  window.eval(SHELL_SRC);
}

const flush = () => new Promise((r) => setTimeout(r, 0));
const dialog = () => document.getElementById("client-onboarding");
const status = () => document.querySelector("[data-onboarding-status]");
const tokenBlock = () => document.querySelector("[data-onboarding-token]");

async function submit(value) {
  if (value !== undefined) document.getElementById("client-onboarding-input").value = value;
  document.querySelector("[data-onboarding-continue]").click();
  await flush();
  await flush();
}

beforeEach(() => {
  localStorage.clear();
  calls = [];
  replies = [];
  delete window.API;
});

test("a server that needs a password opens the password field and keeps the dialog", async () => {
  mountShell();
  replies.push({ ok: false, error: "unauthorized" });
  await submit("danmu.example.com:4000");
  expect(calls[0]).toEqual({ host: "danmu.example.com", port: 4000, token: "" });
  expect(dialog().hidden).toBe(false);
  expect(tokenBlock().hidden).toBe(false);
  expect(status().classList.contains("is-error")).toBe(true);
  expect(document.activeElement.id).toBe("client-onboarding-token-input");
  const firstText = status().textContent;

  // 密碼錯：換成「再確認一次」的說法，精靈還在。
  document.getElementById("client-onboarding-token-input").value = "wrong";
  replies.push({ ok: false, error: "unauthorized" });
  await submit();
  expect(calls[1].token).toBe("wrong");
  expect(status().textContent).not.toBe(firstText);
  expect(dialog().hidden).toBe(false);

  // 密碼對：關精靈，密碼留在設定欄位。
  document.getElementById("client-onboarding-token-input").value = " right ";
  replies.push({ ok: true, latencyMs: 12 });
  await submit();
  expect(calls[2].token).toBe("right");
  expect(document.getElementById("ws-token-input").value).toBe("right");
  expect(dialog().hidden).toBe(true);
});

test("an unreachable server shows the reason and keeps the dialog open", async () => {
  mountShell();
  replies.push({ ok: false, error: "connection-refused" });
  await submit("10.0.0.9:4000");
  expect(dialog().hidden).toBe(false);
  expect(tokenBlock().hidden).toBe(true);
  expect(status().hidden).toBe(false);
  expect(status().classList.contains("is-error")).toBe(true);
});

test("a reachable server without a password closes the dialog", async () => {
  mountShell();
  replies.push({ ok: true, latencyMs: 5 });
  await submit("danmu.example.com");
  expect(calls[0].port).toBe(443);
  expect(dialog().hidden).toBe(true);
});

test("fixing an invalid address clears the format error", async () => {
  mountShell();
  await submit("not an address");
  expect(calls).toHaveLength(0);
  expect(status().classList.contains("is-error")).toBe(true);

  replies.push({ ok: true, latencyMs: 5 });
  await submit("danmu.example.com:4000");
  expect(calls).toHaveLength(1);
  expect(dialog().hidden).toBe(true);
});

test("waits for the test the save button started instead of testing twice", async () => {
  mountShell();
  // 真的儲存流程會廣播它啟動的測試；精靈要等那一個，不再自己呼叫 testConnection。
  document.querySelector("[data-conn-edit-save]").addEventListener("click", () => {
    document.dispatchEvent(new CustomEvent("conn:saved", {
      detail: { test: Promise.resolve({ ok: false, error: "unauthorized" }) },
    }));
  });
  await submit("danmu.example.com:4000");
  expect(calls).toHaveLength(0);
  expect(tokenBlock().hidden).toBe(false);
});
