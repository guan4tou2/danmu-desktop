/* admin 的路由表與 hash 解析：純資料與純函式，不碰 DOM。
 *
 * 2026-12-22 從 admin.js 拆出。admin-router.js（套用路由）、⌘K 指令面板
 * （window.ADMIN_ROUTES）與 jest（AdminRouter.resolve）都讀這一份。
 *
 * 只有正式網址：#/<路由> 或 #/<路由>/<分頁或區塊>。2026-12-22 舊網址的轉址表
 * （_bareLegacyRedirects、_routeAliases、SYSTEM_LEGACY_LEAF_HOMES）移除——
 * 不認得的網址落到控制台，網址列改寫成 #/live。後台自己產生的連結由
 * tests-js/admin-internal-routes.test.js 確保都是正式網址。
 */
(function () {
  "use strict";

  const ADMIN_ROUTES = {
    live:      { title: "控制台", sections: ["sec-live-feed"], showKpi: true },
    // D-6 階段 4 (2026-07-29): `sec-viewer-config-tabs`（admin-display.js
    // 自製的 .admin-tabstrip）退場，viewer 改用 AdminTabs 的 TabConfig，
    // strip 由 shell 掛在標題列下方。剩下的 info banner 不屬於任何 tab，
    // 所以留在 route-level sections 裡（四個 tab 都看得到）。
    // 2026-11-14 彈幕樣式合一：顯示層收合區的外觀、主題頁、觀眾頁三處併成
    // 這一頁。sections 的順序就是畫面順序（admin-display.js 依此排）：
    // 主題 → 樣式表（每列一個屬性＋「觀眾可改」）→ 觀眾頁外觀 → 限制。
    // 說明橫幅（sec-viewer-config-info）與「表單欄位」面板（只改畫面、不寫
    // 後端的假開關）退場。
    viewer:    { title: "彈幕樣式", sections: ["sec-themes", "sec-viewer-config-defaults", "sec-viewer-theme", "sec-viewer-config-limits"] },
    // Slice 4 (P0-0): history is the merged tabbed nav. Each tab's section is
    // hidden when not active by AdminTabs.applyTabSectionVisibility.
    // 2026-09-07 設計稿 08 · H1：「重播」分頁退場（稿上四段＝場次／觀眾／
    // 搜尋／操作紀錄）。它底下的 sec-history-tabs / sec-history-list /
    // sec-history / replay-v2-section 一併移除；時間軸匯出已先搬到備份頁。
    history:   { title: "紀錄與匯出", sections: ["sec-sessions-overview", "sec-search-overview", "sec-audit-overview", "sec-audience-overview"] },
    polls:     { title: "投票",         sections: ["sec-polls"] },
    // 2026-09-06 設計稿 08/14：名稱去術語化 Desktop Widgets → 小工具。
    widgets:   { title: "小工具", sections: ["sec-widgets"] },
    // v7 IA (2026-07-28): assets gains the fonts tab (sec-fonts) — fonts are
    // the fourth uploadable asset type; tab strip defined in admin-tabs.js.
    // 2026-09-06 設計稿 08：sec-widgets 移出——小工具回到側欄自己一列。
    // 2026-09-07 設計稿 08 · T2：sec-assets-overview（素材庫總覽）退場，
    // 稿上就是表情／貼圖／字型／音效四段。那頁的每一張卡都是連到別頁的
    // 連結（它自己寫著「素材庫只負責總覽」），唯一獨有的是各類數量，
    // 而數量現在印在分段標籤上。
    assets:    { title: "素材", sections: ["sec-emojis", "sec-stickers", "sec-sounds", "sec-fonts"] },
    // 安全、備份、擴充、Fire Token 都是系統頁的分頁，不另設獨立條目——同一頁
    // 兩種外殼（一個有分頁列、一個沒有）在 2026-10-29 出過事。
    // Slice 4: moderation extended to host 4 tabs (blacklist / filters /
    // ratelimit / fingerprints). Each tab's section gets hidden by
    // AdminTabs.applyTabSectionVisibility when not active.
    // brief 0518-v3 #2: moderation gained queue + bans tabs (was deep-link only).
    moderation:{ title: "審核", sections: ["sec-modqueue", "sec-modbans-overview", "sec-blacklist", "sec-ratelimit", "sec-fingerprints"] },
    effects:   { title: "動畫效果",  sections: ["sec-effects", "sec-effects-mgmt"] },
    // v7 S3 (2026-07-28): the system accordion retired. System owns only
    // what has no other home: overview / scheduler / security / fire token
    // / wcag / about, as an AdminTabs strip (TabConfig.system).
    // 2026-09-07 設計稿 08 · H1：時間軸匯出（sec-timeline-export）跟著備份頁——
    // 「把資料整批倒出來」是備份的事，場次面板只匯出單一場次。
    system:    { title: "系統", sections: ["sec-system-overview", "admin-security-v2-page", "admin-backup-v2-page", "sec-timeline-export", "sec-extensions-overview", "sec-webhooks", "sec-plugins", "sec-api-tokens-overview", "sec-scheduler", "sec-firetoken-overview", "sec-wcag-overview", "sec-about-overview"] },
    // 2026-09-07 設計稿 08 · N1：通知改成頂欄鈴鐺開的右上彈出面板，不再是
    // 一頁。route 保留但沒有 section——#/notifications 仍然解析得到，
    // admin-notifications.js 看到這個 hash 就把面板打開（同 #/setup 的做法）。
    notifications: { title: "通知", sections: [] },
    // P3 Group B (2026-04-27 V1Z4 batch7): fingerprint aggregation list.
    audience:  { title: "觀眾",           sections: ["sec-audience-overview"] },
    // P2-3 (2026-05-17 design v4): system event stream — aliases /admin/audit
    // backend with a v4 visual treatment (severity dot/chip + simpler row).
    events:    { title: "系統事件",    sections: ["sec-events"] },
    // Phase 2 P0-1 (2026-04-27 V1Z4 batch9): version + license + changelog.
    about:     { title: "關於", sections: ["sec-about-overview"] },
    // Phase 2 P0-2 (2026-04-27 batch3): #/setup opens the Setup Wizard
    // overlay (not a sidebar nav). Route exists so the router doesn't bounce
    // the hash back to #/live.
    setup:     { title: "設定精靈",   sections: [] },
    // Phase 2 P0-3 (2026-04-27 batch8): #/poll-deepdive opens analytics
    // for current/last poll. Entry point = 📊 button on polls page.
    "poll-deepdive": { title: "投票深度分析", sections: ["sec-poll-deepdive-overview"] },
    // sections 必須列出 admin-broadcast.js 掛進 settings-grid 的頁面 ID——
    // 空陣列會讓 syncRouteContainerVisibility() 算出空 owner set 並藏掉
    // 整個容器，模組再怎麼把自己設成 display:"" 都沒用（#/security 也曾
    // 這樣壞過）。
    // 2026-11-14：收合區只剩大螢幕本身的排版（sec-overlay-layout）；彈幕外觀
    // 那張表搬到彈幕樣式頁。
    overlay:   { title: "顯示層",       sections: ["admin-broadcast-v2-page", "sec-overlay-layout"] },
    // Missing prototype pages — implemented 2026-04-29
    sessions:     { title: "場次",  sections: ["sec-sessions-overview"] },
    "session-detail": { title: "場次詳情", sections: ["sec-session-detail-overview"] },
    search:       { title: "搜尋",          sections: ["sec-search-overview"] },
    // A11y + i18n tools (2026-04-29)
    wcag:         { title: "WCAG 對比度",    sections: ["sec-wcag-overview"] },
    // Onboarding route — overlay only, no section
    "onboarding-tour": { title: "新手導覽",          sections: [] },
  };

  // Single source of truth for route titles — the ⌘K palette reads this at
  // open time instead of keeping its own drift-prone copy.
  window.ADMIN_ROUTES = ADMIN_ROUTES;

  // Per-nav last-active-tab memory (sessionStorage). Cleared on logout.
  const _routeTabMemory = {
    _key: (nav) => "admin:tab:" + nav,
    get(nav) {
      try { return sessionStorage.getItem(this._key(nav)) || null; } catch (_) { return null; }
    },
    set(nav, tab) {
      try {
        if (tab) sessionStorage.setItem(this._key(nav), tab);
        else sessionStorage.removeItem(this._key(nav));
      } catch (_) { /* ignore quota / private mode */ }
    },
  };

  // `#/<nav>` 或 `#/<nav>/<tab>` → `{nav, tab}`；不是路由形狀就回 null。
  // 第二段可以是分頁、收合區塊（#/system/webhooks）或頁內區塊
  // （#/viewer/themes），由 _resolveRoute 交給 AdminTabs 判斷。
  function _parseHashRoute(hash) {
    const m = (hash || "").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);
    if (!m) return null;
    return { nav: m[1], tab: m[2] || null };
  }

  function _buildHashRoute(nav, tab) {
    return tab ? "#/" + nav + "/" + tab : "#/" + nav;
  }

  // (name, requestedTab) → 實際顯示的路由、分頁與要展開的收合區塊。
  // 只讀 ADMIN_ROUTES 與 AdminTabs，不碰 DOM——applyRoute 與 jest
  // （AdminRouter.resolve）共用同一份解析。不認得的路由落到控制台。
  function _resolveRoute(name, requestedTab) {
    const route = ADMIN_ROUTES[name] ? name : "live";
    if (route !== name) requestedTab = null;
    // 分頁：網址指定 > sessionStorage 記住的 > 預設；不分頁的路由為 null。
    const tabs = window.AdminTabs;
    const tab = tabs?.hasTabsFor?.(route) ? tabs.resolveActiveTab(route, requestedTab) : null;
    // 分頁裡的收合區塊，或單頁路由的頁內區塊（#/viewer/themes）——後者沒有分頁。
    const fold = tabs?.foldFor ? tabs.foldFor(route, requestedTab) : null;
    return {
      route,
      tab,
      fold: fold ? requestedTab : null,
      foldSection: fold ? fold.section : null,
    };
  }

  window.AdminRouter = window.AdminRouter || {};
  Object.assign(window.AdminRouter, {
    tabMemory: _routeTabMemory,
    parseHash: _parseHashRoute,
    buildHash: _buildHashRoute,
    resolveRoute: _resolveRoute,
    // 跟 hashchange handler 同一條路。
    resolve(hash) {
      const parsed = _parseHashRoute(hash);
      return parsed ? _resolveRoute(parsed.nav, parsed.tab) : null;
    },
  });
})();
