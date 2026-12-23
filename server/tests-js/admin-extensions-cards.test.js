const loadScript = require("./helpers/load-script");

// 擴充頁（2026-12-24，D18）：三張「即將支援」卡做完——OBS 快捷鍵、Discord
// 轉發、預填連結；Fire Token 獨立成第一列，三個外掛共用。
// loadScript 每次都在 document 掛一個 admin-route-mount 監聽器，畫出頁面的
// 會是第一次載入的那份；它的輪詢只在第一次啟動，所以留著最後拿到的 tick 手動呼叫。
let lastTick = null;

describe("Extensions page cards", () => {
  let qr;

  beforeEach(async () => {
    jest.useFakeTimers();
    document.body.innerHTML = '<div id="app-container"><div id="settings-grid"></div></div>';
    window.ServerI18n = { t: (key, vars) => key + (vars ? JSON.stringify(vars) : "") };
    window.AdminUtils = {
      escapeHtml: s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[c]),
      pollWhileVisible: ({ tick }) => { lastTick = tick; tick(); return () => {}; },
      copyText: jest.fn(),
    };
    qr = { url: "https://192.168.1.5:4000/", source: "lan", svg: "" };
    global.fetch = jest.fn(async url => ({
      ok: true,
      json: async () => (String(url).includes("/qr/public") ? qr
        : String(url).includes("/slido/status") ? { report: null, stale: true, extension: null }
        : { sources: [{ source: "obs" }] }),
    }));
    loadScript("admin-extensions.js");
    document.dispatchEvent(new CustomEvent("admin-route-mount", { detail: { route: "system", leaf: "integrations" } }));
    await jest.advanceTimersByTimeAsync(0);
  });

  afterEach(() => {
    jest.useRealTimers();
    delete window.AdminExtensions;
  });

  const card = id => document.querySelector(`.admin-ext-card[data-ext="${id}"]`);

  test("token row comes first, then the four integrations, none marked coming soon", () => {
    const ids = [...document.querySelectorAll(".admin-ext-card")].map(c => c.dataset.ext);
    expect(ids).toEqual(["firetoken", "slido", "obs", "discord", "link"]);
    expect(document.querySelector(".is-soon, .admin-ext-flag")).toBeNull();
    expect(document.body.textContent).not.toContain("extFlagSoon");
    expect(card("firetoken").querySelector('[data-fire-token-action="regen"]')).not.toBeNull();
    expect(card("slido").querySelector("[data-fire-token-action]")).toBeNull();
  });

  test.each([
    ["obs", "/static/extensions/danmu_obs_hotkeys.py"],
    ["discord", "/static/extensions/danmu_discord_bridge.py"],
  ])("%s card offers its script for download", (id, href) => {
    const link = card(id).querySelector("a.admin-ext-step-link[download]");
    expect(link.getAttribute("href")).toBe(href);
    expect(link.closest("li").hidden).toBe(false);
  });

  test("discord card shows a ready-to-run command with this server's address", () => {
    const cmd = card("discord").querySelector(".admin-ext-step-cmd").textContent;
    expect(cmd).toContain("--server " + window.location.origin);
    expect(cmd).toContain("--channel CHANNEL_ID");
  });

  test("status dot follows the source that fired; the link card has none", async () => {
    lastTick();
    await jest.advanceTimersByTimeAsync(0);
    expect(card("obs").querySelector("[data-ext-dot]").classList.contains("is-live")).toBe(true);
    expect(card("discord").querySelector("[data-ext-dot]").classList.contains("is-live")).toBe(false);
    expect(card("link").querySelector("[data-ext-dot]")).toBeNull();
  });

  test("link builder uses the join URL and updates as the host types", () => {
    const box = card("link");
    const url = () => box.querySelector("[data-ext-link-url]").textContent;
    expect(url()).toBe("https://192.168.1.5:4000/");
    const nick = box.querySelector("[data-ext-link-nick]");
    nick.value = "講者 A";
    nick.dispatchEvent(new Event("input", { bubbles: true }));
    expect(url()).toBe("https://192.168.1.5:4000/?nick=%E8%AC%9B%E8%80%85+A");
    const use = box.querySelector("[data-ext-link-use-color]");
    use.checked = true;
    use.dispatchEvent(new Event("change", { bubbles: true }));
    expect(box.querySelector("[data-ext-link-color]").disabled).toBe(false);
    expect(url()).toContain("color=ffd700");
    box.querySelector("[data-ext-link-copy]").click();
    expect(window.AdminUtils.copyText).toHaveBeenCalledWith(url(), "extLinkCopied");
    expect(box.querySelector("[data-ext-link-warn]").hidden).toBe(true);
  });

  test("buildViewerLink caps the nickname and ignores a bad colour", () => {
    const build = window.AdminExtensions.buildViewerLink;
    expect(build("https://h/", "x".repeat(30), "nope")).toBe("https://h/?nick=" + "x".repeat(12));
    expect(build("https://h/", "", "#ABCDEF")).toBe("https://h/?color=abcdef");
  });
});

test("a localhost-only join URL warns that viewers cannot open the link", async () => {
  jest.useFakeTimers();
  document.body.innerHTML = '<div id="app-container"><div id="settings-grid"></div></div>';
  window.ServerI18n = { t: key => key };
  window.AdminUtils = {
    escapeHtml: s => String(s == null ? "" : s),
    pollWhileVisible: () => () => {},
    copyText: jest.fn(),
  };
  global.fetch = jest.fn(async url => ({
    ok: true,
    json: async () => (String(url).includes("/qr/public")
      ? { url: "http://127.0.0.1:4000/", source: "unavailable" } : {}),
  }));
  loadScript("admin-extensions.js");
  document.dispatchEvent(new CustomEvent("admin-route-mount", { detail: { route: "system", leaf: "integrations" } }));
  await jest.advanceTimersByTimeAsync(0);
  const warn = document.querySelector("[data-ext-link-warn]");
  expect(warn.hidden).toBe(false);
  expect(warn.textContent).toBe("joinUrlLocalOnly");
  jest.useRealTimers();
});
