const loadScript = require("./helpers/load-script");

// 正式網址解析成哪個路由／分頁／收合區塊；舊網址（2026-12-22 轉址表移除）
// 一律落到控制台。AdminRouter.resolve 跟 hashchange handler 走同一條解析路徑。
describe("admin hash routes", () => {
  beforeAll(() => {
    window.fetch = jest.fn(() => new Promise(() => {}));
    window.AdminUtils = { loadDetailsState: () => ({}), saveDetailsState() {}, escapeHtml: String };
    window.DANMU_CONFIG = { session: { logged_in: false } };
    jest.spyOn(console, "info").mockImplementation(() => {});
    loadScript("admin-tabs.js");
    loadScript("admin-routes.js");
    loadScript("admin-router.js");
    loadScript("admin-shell.js");
    loadScript("admin.js");
    document.dispatchEvent(new Event("DOMContentLoaded"));
  });
  beforeEach(() => sessionStorage.clear());

  const resolve = (hash) => {
    const r = window.AdminRouter.resolve(hash);
    return [r.route, r.tab, r.foldSection];
  };

  test.each([
    // 這一批併進系統頁的三個側欄列
    // 擴充原本的四個分段 → 擴充分頁裡的收合區塊
    // 新的正式網址
    ["#/system", "system", "overview", null],
    ["#/system/overview", "system", "overview", null],
    ["#/system/security", "system", "security", null],
    ["#/system/backup", "system", "backup", null],
    ["#/system/integrations", "system", "integrations", null],
    ["#/system/webhooks", "system", "integrations", "sec-webhooks"],
    ["#/system/plugins", "system", "integrations", "sec-plugins"],
    ["#/system/api-tokens", "system", "integrations", "sec-api-tokens-overview"],
    ["#/system/scheduler", "system", "integrations", "sec-scheduler"],
    ["#/system/firetoken", "system", "firetoken", null],
    ["#/system/wcag", "system", "wcag", null],
    ["#/system/about", "system", "about", null],
    // 系統頁不認得的分頁落在預設分頁（舊手風琴的葉節點已沒有轉址）
    ["#/system/system", "system", "overview", null],
    ["#/system/sessions", "system", "overview", null],
    ["#/system/audit", "system", "overview", null],
    ["#/system/audience", "system", "overview", null],
    ["#/system/search", "system", "overview", null],
    // 封鎖規則合一：黑名單、過濾規則的舊網址都落在同一份清單
    ["#/moderation", "moderation", "blacklist", null],
    ["#/moderation/blacklist", "moderation", "blacklist", null],
    ["#/moderation/filters", "moderation", "blacklist", null],
    // 2026-11-14 彈幕樣式合一：顯示層的外觀、主題頁、觀眾頁三處併成 #/viewer。
    // 舊網址都落在這一頁，第二段指出要捲到（並展開）哪一塊。
    ["#/viewer", "viewer", null, null],
    ["#/viewer/themes", "viewer", null, "sec-themes"],
    ["#/viewer/defaults", "viewer", null, "sec-viewer-config-defaults"],
    ["#/viewer/fields", "viewer", null, "sec-viewer-config-defaults"],
    ["#/viewer/page", "viewer", null, "sec-viewer-theme"],
    ["#/viewer/limits", "viewer", null, "sec-viewer-config-limits"],
    ["#/viewer/unknown", "viewer", null, null],
    ["#/overlay", "overlay", null, null],
  ])("%s → %s / %s / %s", (hash, route, tab, fold) => {
    expect(resolve(hash)).toEqual([route, tab, fold]);
  });

  // 2026-12-22 舊網址的轉址表移除：不認得的第一段一律落到控制台。
  test.each([
    "#/security",
    "#/backup",
    "#/integrations",
    "#/extensions",
    "#/firetoken",
    "#/integrations/webhooks",
    "#/integrations/plugins",
    "#/integrations/api-tokens",
    "#/integrations/scheduler",
    "#/webhooks",
    "#/plugins",
    "#/api-tokens",
    "#/scheduler",
    "#/automation",
    "#/automation/webhooks",
    "#/mobile",
    "#/blacklist",
    "#/filters",
    "#/dashboard",
    "#/messages",
    "#/ratelimit",
    "#/fingerprints",
    "#/modqueue",
    "#/audit",
    "#/fonts",
    "#/broadcast",
    "#/viewer-config",
    "#/display",
    "#/themes",
    "#/appearance",
    "#/appearance/themes",
    "#/viewer-config/limits",
    // 2026-12-24：分頁的重複獨立路由移除
    "#/audience",
    "#/sessions",
    "#/search",
    "#/wcag",
    "#/about",
  ])("old bookmark %s lands on the console", (hash) => {
    expect(resolve(hash)).toEqual(["live", null, null]);
  });

  test("the merged style page owns every old style section, in page order", () => {
    expect(window.ADMIN_ROUTES.viewer.sections).toEqual([
      "sec-themes", "sec-viewer-config-defaults", "sec-viewer-theme", "sec-viewer-config-limits",
    ]);
    expect(window.ADMIN_ROUTES.themes).toBeUndefined();
    // 顯示層頁只剩場中控制與大螢幕排版
    expect(window.ADMIN_ROUTES.overlay.sections).toEqual(["admin-broadcast-v2-page", "sec-overlay-layout"]);
  });

  test("the remembered tab never overrides an explicit fold link", () => {
    window.AdminRouter.tabMemory.set("system", "about");
    expect(resolve("#/system/webhooks")).toEqual(["system", "integrations", "sec-webhooks"]);
    expect(resolve("#/system")).toEqual(["system", "about", null]);
  });
});

describe("AdminTabs folds", () => {
  beforeAll(() => loadScript("admin-tabs.js"));

  test("fold slugs map to the extensions tab and their section", () => {
    expect(window.AdminTabs.foldFor("system", "webhooks")).toEqual({ tab: "integrations", section: "sec-webhooks" });
    expect(window.AdminTabs.foldFor("system", "integrations")).toBeNull();
    expect(window.AdminTabs.foldFor("moderation", "webhooks")).toBeNull();
    expect(window.AdminTabs.getConfig("integrations")).toBeNull();
  });

  test("system tab order: overview, security, backup, extensions, then the existing three", () => {
    expect(window.AdminTabs.getConfig("system").tabs.map((t) => t.slug))
      .toEqual(["overview", "security", "backup", "integrations", "firetoken", "wcag", "about"]);
  });

  test("the extensions tab puts its sections in config order", () => {
    document.body.innerHTML = `
      <div id="shell">
        <div id="settings-grid">
          <details id="sec-api-tokens-overview"></details>
          <details id="sec-scheduler"></details>
          <div id="sec-other"></div>
          <details id="sec-plugins"></details>
          <details id="sec-webhooks"></details>
          <div id="sec-extensions-overview"></div>
        </div>
      </div>`;
    const shell = document.getElementById("shell");
    window.AdminTabs.applyTabSectionVisibility("system", "integrations", shell);
    const ids = (sel) => [...shell.querySelectorAll(sel + " > [id]")].map((e) => e.id);
    // 原本分頁列的順序：Webhook → 插件 → API 金鑰 → 定時發送，目錄在最上面
    expect(ids("#settings-grid")).toEqual([
      "sec-other", "sec-extensions-overview", "sec-webhooks", "sec-plugins", "sec-api-tokens-overview", "sec-scheduler",
    ]);
    // 已經排好就不再搬（router 的 MutationObserver 才不會一直重跑）
    const observer = new MutationObserver(() => {});
    observer.observe(shell, { childList: true, subtree: true });
    window.AdminTabs.applyTabSectionVisibility("system", "integrations", shell);
    expect(observer.takeRecords()).toEqual([]);
    // 其他分頁不碰順序，只藏起來
    window.AdminTabs.applyTabSectionVisibility("system", "security", shell);
    expect(document.getElementById("sec-plugins").style.display).toBe("none");
  });
});
