const fs = require("fs");
const path = require("path");
const loadScript = require("./helpers/load-script");

// 2026-12-22 舊網址轉址表移除：後台自己產生的每一條路由都必須是正式路由
// （ADMIN_ROUTES 的鍵，第二段是那一頁的分頁、收合區塊或頁內區塊），不能
// 依賴轉址。這份測試把原始碼裡所有路由字串撈出來逐一解析。
const JS_DIR = path.join(__dirname, "..", "static", "js");
const SKIP = /bundle|^i18n\.|^admin-routes\.js$/;

const { parse } = require("@babel/parser");

// 用真的 parser 找註解範圍：「Viewer/* rows」這種註解文字會讓正規式誤以為
// 是區塊註解的開頭，吞掉後面半個檔。
function stripComments(src, name) {
  let out = src;
  if (name.endsWith(".js")) {
    const ast = parse(src, { sourceType: "script", errorRecovery: true, allowReturnOutsideFunction: true });
    for (const c of [...ast.comments].sort((x, y) => y.start - x.start)) {
      out = out.slice(0, c.start) + " ".repeat(c.end - c.start) + out.slice(c.end);
    }
  }
  return out.replace(/<!--[\s\S]*?-->/g, "");
}

function collectRoutes() {
  const found = new Map(); // route -> [file]
  const add = (route, file) => {
    route = route.replace(/[?].*$/, "");
    if (!found.has(route)) found.set(route, new Set());
    found.get(route).add(file);
  };
  const files = fs
    .readdirSync(JS_DIR)
    .filter((f) => f.endsWith(".js") && !SKIP.test(f))
    .map((f) => [f, path.join(JS_DIR, f)]);
  files.push(["admin.html", path.join(__dirname, "..", "templates", "admin.html")]);
  // 桌面端（Electron）開後台的連結。
  const DESKTOP_DIR = path.join(__dirname, "..", "..", "danmu-desktop");
  for (const f of fs.readdirSync(DESKTOP_DIR).filter((f) => f.endsWith(".js") && !/config\.js$/.test(f))) {
    files.push([`desktop/${f}`, path.join(DESKTOP_DIR, f)]);
  }
  for (const lang of ["zh", "en", "ja", "ko"]) {
    files.push([`locales/${lang}`, path.join(__dirname, "..", "static", "locales", lang, "translation.json")]);
  }
  for (const [name, p] of files) {
    const src = stripComments(fs.readFileSync(p, "utf8"), name);
    if (name.startsWith("desktop/")) {
      // 桌面端只認「admin#/…」連到後台的部分；組字的 route 變數由
      // display-readiness.test.js 釘住實際網址。
      for (const m of src.matchAll(/admin#\/([a-z][\w-]*(?:\/[a-z][\w-]*)?)/g)) add(m[1], name);
      continue;
    }
    for (const m of src.matchAll(/#\/([a-z][\w-]*(?:\/[a-z][\w-]*)?)/g)) add(m[1], name);
    for (const m of src.matchAll(/\broute:\s*"([a-z][\w-]*(?:\/[a-z][\w-]*)?)"/g)) add(m[1], name);
    for (const m of src.matchAll(/data-(?:vt-jump|route|mn-route)="([a-z][\w-]*)"/g)) add(m[1], name);
  }
  return found;
}

describe("admin internal routes are canonical", () => {
  beforeAll(() => {
    window.fetch = jest.fn(() => new Promise(() => {}));
    window.AdminUtils = { loadDetailsState: () => ({}), saveDetailsState() {}, escapeHtml: String };
    window.DANMU_CONFIG = { session: { logged_in: false } };
    loadScript("admin-tabs.js");
    loadScript("admin-routes.js");
    jest.spyOn(console, "info").mockImplementation(() => {});
  });

  // 不是後台路由的 hash：觀眾頁、導覽與設定精靈的觸發詞、場次詳情（帶 ?id）。
  const NOT_ROUTES = new Set(["onboarding-tour", "setup", "session-detail"]);
  // 出現在顯示文字裡、不是連結的舊網址（關於頁的版本紀錄）。
  const TEXT_ONLY = new Set(["broadcast@admin-about.js"]);

  test("every route the admin links to resolves without a redirect", () => {
    const bad = [];
    for (const [route, files] of collectRoutes()) {
      if (NOT_ROUTES.has(route)) continue;
      const linkFiles = [...files].filter((f) => !TEXT_ONLY.has(`${route}@${f}`));
      if (!linkFiles.length) continue;
      const [nav, tab] = route.split("/");
      const ok = (() => {
        if (!window.ADMIN_ROUTES[nav]) return false;
        // 轉址層若會改寫它（例如 dashboard 先被轉到 live），就不是正式路由。
        const parsed = window.AdminRouter.parseHash("#/" + route);
        if (parsed.nav !== nav || (parsed.tab || null) !== (tab || null)) return false;
        if (!tab) return true;
        const r = window.AdminRouter.resolveRoute(nav, tab, nav);
        return r.route === nav && (r.tab === tab || r.fold === tab);
      })();
      if (!ok) bad.push(`${route}  (${[...files].join(", ")})`);
    }
    expect(bad).toEqual([]);
  });

  test("command palette entries put the tab in the route, not a separate field", () => {
    // _activate() 只讀 item.route；`tab:` 欄位沒人讀，會落在記住的分頁上。
    const src = stripComments(fs.readFileSync(path.join(JS_DIR, "admin-command-palette.js"), "utf8"), "x.js");
    expect(src.match(/\broute:\s*"[^"]*",\s*tab:/g) || []).toEqual([]);
  });
});
