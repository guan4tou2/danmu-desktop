// AdminTabs — shared tab strip for tabbed admin pages (P0-0a)
//
// Config per nav: tab list + default tab + which DOM section each tab owns.
// Slice 3 ships moderation only (POC). Slice 4 adds appearance / automation /
// history once their content is consolidated.
//
// Visual reference: docs/designs/design-v2/components/tab-chrome.jsx
// Decisions: design-v2-backlog § P0-0a (default tab = mid-event likely).
//
// Public API on window.AdminTabs:
//   hasTabsFor(nav)              → bool
//   getConfig(nav)               → {defaultTab, tabs} | null
//   resolveActiveTab(nav, hint)  → slug — applies hint > sessionStorage > default
//   renderTabStrip(nav, active, {onSelect}) → <div class="admin-tabs-strip">
//   applyTabSectionVisibility(nav, activeTab, container)
//
// Tab clicks call onSelect(slug). Caller is responsible for: writing hash
// (window.AdminRouter.buildHash) + invoking applyRoute and persisting via
// AdminRouter.tabMemory.

(function (window) {
  "use strict";

  // 4 tabbed nav per P0-0a, defaults = "most likely needed mid-event".
  // Each tab maps to a single DOM section ID (route-level visibility shows
  // them all; tab visibility hides inactive ones). For tabs whose content
  // spans multiple sections (e.g. history/replay = 3 sections), use
  // `sections: [...]` array instead of `section: "..."`.
  const TabConfig = {
    moderation: {
      // v8（2026-08-19 設計稿 07 · R3）：6 個分頁併成 3 個，依「你在管什麼」
      // 而不是「後端有幾張表」分：
      //   封鎖字     ← blacklist（字串黑名單）+ filters（規則）
      //              2026-11-14 起兩者是同一份規則清單、同一個區塊（admin-filters.js）
      //   被封鎖的觀眾 ← bans（人）+ fingerprints（同一個人的裝置指紋）
      //   發送上限   ← ratelimit
      // queue（待審佇列）保留為第四個分頁，未併入——設計稿的「命中時 →
      // 先保留待審」這個選項會產生待審訊息，沒有佇列就沒地方看，
      // 稿上三格是示意，不是要把佇列刪掉。
      // 舊的 6 個 slug 全部保留為 deep-link 別名（_tabAliases）。
      // 2026-10-29：預設分頁從 queue 改成 blacklist。
      // 佇列只收 action="review" 的規則，而那個動作直到同一天才出現在
      // 規則下拉裡——在這之前，這個頁面的**預設落地頁永遠是 All Clear**，
      // 等於告訴主持人「沒事」，同時把真正被攔下的訊息留在訊息流的灰列裡。
      // 佇列保留為第一個分頁（有內容時才值得看），但不再當門面。
      defaultTab: "blacklist",
      tabs: [
        { slug: "queue",        labelKey: "tabModQueue",       en: "QUEUE",   section: "sec-modqueue" },
        { slug: "blacklist",    labelKey: "tabModBlockedWords", en: "WORDS", section: "sec-blacklist" },
        { slug: "bans",         labelKey: "tabModBlockedViewers", en: "VIEWERS",
          sections: ["sec-modbans-overview", "sec-fingerprints"] },
        { slug: "ratelimit",    labelKey: "tabModSendLimits",  en: "LIMITS",  section: "sec-ratelimit" },
      ],
    },
    // v7 S4 (2026-07-28): dead `appearance` group removed — the route is a
    // pure alias (→ themes) now, so this strip could never mount.
    // v7 IA (2026-07-28): assets absorbed fonts as its fifth tab — fonts
    // are the fourth uploadable asset type. Overview stays the landing tab.
    assets: {
      // 2026-09-06 設計稿 08 · T2：分段順序照稿——表情 · 貼圖 · 字型 · 音效。
      // 「小工具」從這條 strip 移除：它 2026-09-06 起是側欄自己一列
      // （設計稿 08/14），同一個東西不該同時是一列又是一個分頁。
      //
      // 2026-09-07：「總覽」分頁退場（稿上就是這四段）。那頁自己寫著
      // 「上傳與編輯仍在各自頁面」「素材庫只負責總覽」——每一張卡都是連到
      // 別頁的連結，唯一獨有的資訊是各類的數量，而數量現在就印在分段標籤上。
      defaultTab: "emojis",
      tabs: [
        { slug: "emojis",   labelKey: "tabAssetsEmojis", en: "EMOJIS",   section: "sec-emojis"   },
        { slug: "stickers", labelKey: "tabAssetsStickers", en: "STICKERS", section: "sec-stickers" },
        { slug: "fonts",    labelKey: "tabAssetsFonts", en: "FONTS",    section: "sec-fonts"    },
        { slug: "sounds",   labelKey: "tabAssetsSounds", en: "SOUNDS",   section: "sec-sounds"   },
      ],
    },
    // D-6 階段 4 (2026-07-29): viewer 從 admin-display.js 自製的
    // `.admin-tabstrip` 併進來。舊的那條不只長得不一樣，位置也不一樣——
    // 它渲染在 settings-grid 裡（頁面最底部 y≈1214），其他四個分頁 nav
    // 的 strip 都在標題列正下方（y≈197）。同一層級的控制不該長在兩個地方。
    // slug 沿用 body.dataset.viewerConfigTab 的既有值（page/fields/
    // defaults/limits），deep link 與 ⌘K 才不用改。
    // v8（2026-08-19 設計稿 07 · R4）：觀眾頁的四個分頁退場，改成單頁三群組
    // ——觀眾可以調整 / 限制 / 頁面外觀。稿上這頁沒有分頁列：四個分頁講的
    // 是同一件事的四個面向（觀眾看到什麼、能改什麼、改到什麼程度、長什麼樣），
    // 拆成分頁反而要點四次才看得完一頁的設定。
    // 舊 deep link（#/viewer/defaults 等）仍有效——沒有 TabConfig 時
    // resolveActiveTab 回 null，applyRoute 直接顯示 route 的全部 section；
    // 第二段由下面的 PageAnchors 換成要展開、捲過去的那一塊。
    // viewer: 已移除（保留這段註解，避免下次有人「補回來」）

    // v7 S3 (2026-07-28): the system accordion retired — 16 leaves were
    // mostly duplicate doors to first-class routes. What genuinely lives
    // here is now a tab strip; everything else rehomed (see the legacy
    // leaf map in admin.js).
    //
    // 2026-11-14 側欄收斂：「安全」「備份與還原」「擴充」三列併進「系統」。
    // 三者本來同時出現在側欄與系統概覽的導向列，同一件事兩三個入口；現在
    // 系統頁的分頁列是它們唯一的入口。
    //
    // 「擴充」底下原本又有一條四段的分頁列（Webhook／插件／API 金鑰／定時
    // 發送）。疊成兩條長得一樣的分頁列分不出層級，攤平成九個分頁又太長，
    // 所以改成：打開就是整合目錄（主持人會用的 Slido 與 Fire Token），
    // 四塊給 IT 人員的內容各自是預設收合的 <details>（`folds`）。舊的分段
    // slug 仍是有效的深連結——#/system/webhooks 會落在「擴充」並展開那一塊。
    // `sections` 的順序就是畫面順序：五塊都在 settings-grid，由
    // applyTabSectionVisibility 照這個順序排（模組各自晚到才注入）。
    system: {
      defaultTab: "overview",
      tabs: [
        { slug: "overview",  labelKey: "tabSystemOverview", en: "OVERVIEW",  section: "sec-system-overview" },
        { slug: "security",  labelKey: "tabSystemSecurity", en: "SECURITY",  section: "admin-security-v2-page" },
        { slug: "backup",    labelKey: "adminNavBackup",
          sections: ["admin-backup-v2-page", "sec-timeline-export"] },
        { slug: "integrations", labelKey: "adminNavIntegrations",
          sections: ["sec-extensions-overview", "sec-webhooks", "sec-plugins", "sec-api-tokens-overview", "sec-scheduler"],
          folds: {
            webhooks: "sec-webhooks",
            plugins: "sec-plugins",
            "api-tokens": "sec-api-tokens-overview",
            scheduler: "sec-scheduler",
          } },
        { slug: "firetoken", label: "Fire Token", en: "FIRETOKEN", section: "sec-firetoken-overview" },
        { slug: "wcag",      labelKey: "tabSystemWcag", en: "WCAG",      section: "sec-wcag-overview" },
        { slug: "about",     labelKey: "tabSystemAbout", en: "ABOUT",     section: "sec-about-overview" },
      ],
    },
    // 設計稿 15 · AU1 的分段順序是「場次 / 觀眾 / 搜尋 / 操作日誌」。
    // 2026-09-07：`replay` 分頁退場（稿上沒有）。前置條件依序解掉了——
    // 進行中的暫停／停止搬成全域 .admin-replay-bar、時間軸匯出搬到備份頁、
    // 「全部清除」確認在備份頁與 ⌘K 都有、「重播這場」在場次的匯出面板。
    // 刻意放棄的是「重播個別訊息」那一類（勾選重播／單則 re-fire）與錄製
    // 回放、匯出 JSON —— 稿上沒畫，使用者裁定照稿走。
    history: {
      defaultTab: "sessions",
      tabs: [
        { slug: "sessions", labelKey: "tabHistorySessions", en: "SESSIONS", section: "sec-sessions-overview" },
        { slug: "audience", labelKey: "tabHistoryAudience", en: "AUDIENCE", section: "sec-audience-overview" },
        { slug: "search",   labelKey: "tabHistorySearch", en: "SEARCH",   section: "sec-search-overview"   },
        { slug: "audit",    labelKey: "tabHistoryAudit", en: "AUDIT",    section: "sec-audit-overview"    },
      ],
    },
  };

  // Resolve a tab's section ID(s) to an array regardless of which key is used.
  function _tabSections(tab) {
    if (Array.isArray(tab.sections)) return tab.sections;
    if (tab.section) return [tab.section];
    return [];
  }

  function hasTabsFor(nav) {
    return !!TabConfig[nav];
  }

  function getConfig(nav) {
    return TabConfig[nav] || null;
  }

  // v8（2026-08-19）：審核 6 分頁併成 4 之後，被併掉的 slug 仍是有效書籤
  // （#/moderation/filters 這種）。沒有這張表的話 resolveActiveTab 會退回
  // defaultTab，使用者點舊連結會落到佇列而不是他要看的內容。
  const _tabAliases = {
    moderation: {
      filters: "blacklist",        // 規則併入「封鎖字」
      fingerprints: "bans",        // 指紋併入「被封鎖的觀眾」
    },
  };

  // 沒有分頁列的單頁路由，第二段網址指的是頁內的一塊（展開並捲過去）。
  // 2026-11-14 彈幕樣式合一：顯示層的外觀、主題、觀眾頁三處併成 #/viewer
  // 一頁。舊網址的第二段（#/viewer/page、#/viewer/limits、#/display →
  // defaults、#/themes → themes）都還有意義，落在同一頁的對應區塊。
  const PageAnchors = {
    viewer: {
      themes: "sec-themes",
      defaults: "sec-viewer-config-defaults",
      // 「表單欄位」分頁的內容（每個欄位觀眾能不能改）就是樣式表的開關欄
      fields: "sec-viewer-config-defaults",
      page: "sec-viewer-theme",
      limits: "sec-viewer-config-limits",
    },
  };

  // 收合區塊的 slug（例如 system 的 webhooks）→ { tab, section }，不是區塊就回 null。
  // 單頁路由的區塊（PageAnchors）回 { tab: null, section }。
  function foldFor(nav, slug) {
    if (!slug) return null;
    const anchor = PageAnchors[nav] && PageAnchors[nav][slug];
    if (anchor) return { tab: null, section: anchor };
    const cfg = TabConfig[nav];
    if (!cfg) return null;
    const tab = cfg.tabs.find((t) => t.folds && t.folds[slug]);
    return tab ? { tab: tab.slug, section: tab.folds[slug] } : null;
  }

  function resolveActiveTab(nav, requestedTab) {
    const cfg = TabConfig[nav];
    if (!cfg) return null;
    const has = (slug) => cfg.tabs.some((t) => t.slug === slug);
    const fold = foldFor(nav, requestedTab);
    if (fold) return fold.tab;
    const aliased = _tabAliases[nav]?.[requestedTab];
    if (aliased && has(aliased)) return aliased;
    if (requestedTab && has(requestedTab)) return requestedTab;
    const mem = window.AdminRouter?.tabMemory?.get?.(nav);
    if (mem && has(mem)) return mem;
    return cfg.defaultTab;
  }

  function renderTabStrip(nav, activeTab, opts) {
    const cfg = TabConfig[nav];
    if (!cfg) return null;
    const strip = document.createElement("div");
    strip.className = "admin-tabs-strip";
    strip.dataset.nav = nav;
    strip.setAttribute("role", "tablist");
    strip.setAttribute("aria-label", ServerI18n.t("ariaTabsOf", { name: ServerI18n.t("adminRouteTitle_" + nav) }));

    cfg.tabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "admin-tabs-btn" + (tab.slug === activeTab ? " is-active" : "");
      btn.dataset.nav = nav;
      btn.dataset.tab = tab.slug;
      btn.tabIndex = tab.slug === activeTab ? 0 : -1;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", tab.slug === activeTab ? "true" : "false");

      const label = document.createElement("span");
      label.className = "admin-tabs-btn-label";
      label.textContent = tab.labelKey ? ServerI18n.t(tab.labelKey) : tab.label;
      btn.appendChild(label);

      // 數量（設計稿 08 · T2「表情 12 / 貼圖 3 包」）。strip 是在各分頁的
      // 資料抓回來之前就渲染的，所以先掛一個空的位子，等 setTabCount 填。
      const count = document.createElement("span");
      count.className = "admin-tabs-btn-count";
      count.dataset.tabCount = tab.slug;
      count.textContent = _counts[nav] && _counts[nav][tab.slug] ? _counts[nav][tab.slug] : "";
      btn.appendChild(count);

      // v8（2026-08-19 設計稿 07）：分頁不再印英文對照。稿上的分頁列就是
      // 「封鎖字 / 被封鎖的觀眾 / 發送上限」三個中文詞——中文已經是標籤，
      // 再疊一行大寫英文只是把同一件事說兩次，還讓分頁列高多一截。
      // tab.en 欄位保留在 TabConfig（其他地方可能引用），只是不再渲染。

      btn.addEventListener("click", () => {
        if (typeof opts?.onSelect === "function") opts.onSelect(tab.slug);
      });

      strip.appendChild(btn);
    });

    strip.addEventListener("keydown", (event) => {
      const tabs = Array.from(strip.querySelectorAll('[role="tab"]'));
      const i = tabs.indexOf(event.target);
      if (i < 0) return;
      const next = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      tabs[next].click();
    });
    return strip;
  }

  // 各分頁自己抓完資料後回報數量。記在模組裡而不是只寫進 DOM——strip 會
  // 因為換路由被整個重畫，重畫時要能把已知的數量補回去。
  const _counts = {};

  function setTabCount(nav, slug, text) {
    if (!TabConfig[nav]) return;
    _counts[nav] = _counts[nav] || {};
    _counts[nav][slug] = text == null ? "" : String(text);
    const el = document.querySelector(
      '.admin-tabs-strip[data-nav="' + nav + '"] [data-tab-count="' + slug + '"]'
    );
    if (el) el.textContent = _counts[nav][slug];
  }

  function applyTabSectionVisibility(nav, activeTab, container) {
    const cfg = TabConfig[nav];
    if (!cfg || !container) return;
    cfg.tabs.forEach((tab) => {
      const isActive = tab.slug === activeTab;
      const lastIn = new Map();
      _tabSections(tab).forEach((id) => {
        const sec = container.querySelector("#" + id);
        if (!sec) return;
        sec.style.display = isActive ? "" : "none";
        // 有收合區塊的分頁，各模組是各自晚到才注入的，注入順序不等於畫面
        // 該有的順序（目錄要在最上面）。同一個容器裡的照 sections 排；只在
        // 順序不對時才搬，router 的 MutationObserver 不會因此一直重跑。
        const last = lastIn.get(sec.parentElement);
        if (isActive && tab.folds && last && last.nextElementSibling !== sec) last.after(sec);
        lastIn.set(sec.parentElement, sec);
      });
    });
  }

  window.AdminTabs = {
    hasTabsFor,
    getConfig,
    foldFor,
    resolveActiveTab,
    renderTabStrip,
    applyTabSectionVisibility,
    setTabCount,
  };
})(window);
