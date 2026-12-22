/* admin 的路由表與 hash 解析：純資料與純函式，不碰 DOM。
 *
 * 2026-12-22 從 admin.js 拆出。admin-router.js（套用路由）、⌘K 指令面板
 * （window.ADMIN_ROUTES）與 jest（AdminRouter.resolve）都讀這一份。
 * 舊網址的轉址表留著：書籤與文件裡的舊連結仍然要落到正確的頁面。
 */
(function () {
  "use strict";

  const ADMIN_ROUTES = {
    // Phase A IA reorg (2026-05-06): primary nav slugs are
    //   live / display / effects / assets / viewer / polls / moderation / system.
    // The legacy slugs below
    // (dashboard / messages / widgets / appearance / automation / history)
    // remain in this table as aliases so deeplinks + `|| "dashboard"`
    // fallbacks in admin-*.js stay resolvable; HASH_REDIRECTS in the
    // router rewrites them to the new canonical hash on landing.
    // Phase B/D will move sec-* DOM under the new owners and then we can
    // strip aliases. Until then this is pure routing — no HTML moves.
    live:      { title: "控制台", sections: ["sec-live-feed"], showKpi: true },
    // 2026-05-19 v5 IA: `display` route retired. The bare-legacy
    // redirect (`#/display` → `#/viewer/defaults`) intercepts before
    // this lookup, so dropping the ADMIN_ROUTES entry is safe and
    // signals "this slug is no longer canonical".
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
    // Legacy aliases — same config as their canonical home. Kept so
    // existing `=== "dashboard"` checks + URL bookmarks keep working
    // until Phase B/D collapses them.
    dashboard: { title: "控制台", sections: [], showKpi: true },
    // v7 IA (2026-07-28): `messages` demoted to _bareLegacyRedirects → live
    // (it was the same sec-live-feed under a second name).
    // Slice 4 (P0-0): history is the merged tabbed nav. Each tab's section is
    // hidden when not active by AdminTabs.applyTabSectionVisibility.
    // 2026-09-07 設計稿 08 · H1：「重播」分頁退場（稿上四段＝場次／觀眾／
    // 搜尋／操作紀錄）。它底下的 sec-history-tabs / sec-history-list /
    // sec-history / replay-v2-section 一併移除；時間軸匯出已先搬到備份頁。
    history:   { title: "紀錄與匯出", sections: ["sec-sessions-overview", "sec-search-overview", "sec-audit-overview", "sec-audience-overview"] },
    polls:     { title: "投票",         sections: ["sec-polls"] },
    // 2026-09-06 設計稿 08/14：名稱去術語化 Desktop Widgets → 小工具。
    widgets:   { title: "小工具", sections: ["sec-widgets"] },
    // 2026-11-14：`themes` 條目移除，#/themes 由 _routeAliases 轉到
    // viewer/themes（彈幕樣式頁的主題區塊）。
    // Viewer owns the page/fields/defaults/limits surface. Legacy
    // `#/viewer-config` deep-links still resolve here for backward compat.
    // v7 S4: `viewer-config` entry removed — the alias (→ viewer) always
    // intercepted it, so the config object was dead code.

    // v7 S4 (2026-07-28): legacy `appearance` and `automation` shells
    // removed — both are pure aliases now (appearance → themes,
    // automation → system/scheduler with explicit tabs passing through).
    // v7 IA (2026-07-28): assets gains the fonts tab (sec-fonts) — fonts are
    // the fourth uploadable asset type; tab strip defined in admin-tabs.js.
    // 2026-09-06 設計稿 08：sec-widgets 移出——小工具回到側欄自己一列。
    // 2026-09-07 設計稿 08 · T2：sec-assets-overview（素材庫總覽）退場，
    // 稿上就是表情／貼圖／字型／音效四段。那頁的每一張卡都是連到別頁的
    // 連結（它自己寫著「素材庫只負責總覽」），唯一獨有的是各類數量，
    // 而數量現在印在分段標籤上。
    assets:    { title: "素材", sections: ["sec-emojis", "sec-stickers", "sec-sounds", "sec-fonts"] },
    // 2026-11-14 側欄收斂：`integrations`（擴充）與 `firetoken` 的條目移除，
    // 兩者都是系統頁的分頁了（_routeAliases / _bareLegacyRedirects 接住舊網址）。
    // 留著條目會讓 applyRoute「先查 ADMIN_ROUTES」把舊網址攔在沒有分頁列的
    // 獨立外殼裡（#/security 在 2026-10-29 就是這樣修的）。
    // Slice 4: moderation extended to host 4 tabs (blacklist / filters /
    // ratelimit / fingerprints). Each tab's section gets hidden by
    // AdminTabs.applyTabSectionVisibility when not active.
    // brief 0518-v3 #2: moderation gained queue + bans tabs (was deep-link only).
    moderation:{ title: "審核", sections: ["sec-modqueue", "sec-modbans-overview", "sec-blacklist", "sec-ratelimit", "sec-fingerprints"] },
    // v7 IA (2026-07-28): `ratelimit` demoted to _bareLegacyRedirects →
    // moderation/ratelimit (the tab owns sec-ratelimit).
    effects:   { title: "動畫效果",  sections: ["sec-effects", "sec-effects-mgmt"] },
    // v7 IA (2026-07-28): `fonts` demoted to _bareLegacyRedirects →
    // assets/fonts (fonts joined the assets tab strip).
    // v7 S3 (2026-07-28): the system accordion retired. System owns only
    // what has no other home: overview / scheduler / security / fire token
    // / wcag / about, as an AdminTabs strip (TabConfig.system). Old
    // #/system/<leaf> deep links to rehomed leaves translate via the
    // legacy leaf map in applyRoute.
    // 2026-10-29：security 的獨立條目移除，改由 _bareLegacyRedirects 指到
    // system/security——留著它，側欄「安全」與 system 的安全分頁會是同一頁的
    // 兩種外殼（一個有分頁列、一個沒有）。
    // 2026-11-14 側欄收斂：backup 與 integrations 也一樣併進來。
    // 2026-09-07 設計稿 08 · H1：時間軸匯出（sec-timeline-export）跟著備份頁——
    // 「把資料整批倒出來」是備份的事，場次面板只匯出單一場次。
    system:    { title: "系統", sections: ["sec-system-overview", "admin-security-v2-page", "admin-backup-v2-page", "sec-timeline-export", "sec-extensions-overview", "sec-webhooks", "sec-plugins", "sec-api-tokens-overview", "sec-scheduler", "sec-firetoken-overview", "sec-wcag-overview", "sec-about-overview"] },
    // 2026-09-07 設計稿 08 · N1：通知改成頂欄鈴鐺開的右上彈出面板，不再是
    // 一頁。route 保留但沒有 section——舊書籤 #/notifications 仍然解析得到，
    // admin-notifications.js 看到這個 hash 就把面板打開（同 #/setup 的做法）。
    notifications: { title: "通知", sections: [] },
    // P3 Group B (2026-04-27 V1Z4 batch7): fingerprint aggregation list.
    audience:  { title: "觀眾",           sections: ["sec-audience-overview"] },
    // v7 IA (2026-07-28): `audit` demoted to _bareLegacyRedirects →
    // history/audit (the history tabbed nav already owned sec-audit-overview).
    // P2-3 (2026-05-17 design v4): system event stream — aliases /admin/audit
    // backend with a v4 visual treatment (severity dot/chip + simpler row).
    events:    { title: "系統事件",    sections: ["sec-events"] },
    // 2026-05-18 brief 0518-v3 #2: modqueue + modbans live as moderation
    // sub-tabs (see TabConfig in admin-tabs.js). Deep-link entries
    // `#/modqueue` / `#/modbans` are alias-redirected to the moderation
    // route before ADMIN_ROUTES lookup, so no standalone entries needed.
    // Phase 2 P0-1 (2026-04-27 V1Z4 batch9): version + license + changelog.
    about:     { title: "關於", sections: ["sec-about-overview"] },
    // Phase 2 P0-2 (2026-04-27 batch3): #/setup opens the Setup Wizard
    // overlay (not a sidebar nav). Route exists so admin.js doesn't bounce
    // the hash back to /dashboard.
    setup:     { title: "設定精靈",   sections: [] },
    // Phase 2 P0-3 (2026-04-27 batch8): #/poll-deepdive opens analytics
    // for current/last poll. Entry point = 📊 button on polls page.
    "poll-deepdive": { title: "投票深度分析", sections: ["sec-poll-deepdive-overview"] },
    // 2026-05-18 P2-6 rename: route slug now matches the page title.
    // `broadcast` is alias-only (see _routeAliases above) — alias rewrites
    // the nav before this lookup so a standalone entry is dead code.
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

  // ────────────────────────────────────────────────────────────────────
  // Slice 2 — Hash route compat layer (P0-0a + design-v2-backlog § P0-0)
  //
  // Adds infrastructure for `#/<nav>/<tab>` deep links + per-nav last-tab
  // memory + alias map for legacy → P0-0 route migration. NO behavioral
  // change in Slice 2: `_parseHashRoute` returns `{nav, tab}` but only
  // `nav` is consumed today (tab is captured for forward compatibility).
  // Slice 3 wires tab into applyRoute; Slice 4 populates _routeAliases.
  // ────────────────────────────────────────────────────────────────────

  // Phase A IA reorg (2026-05-06) — bare retired top-level slugs.
  //
  // ONLY the 3 slugs whose new home actually owns the original sections
  // belong here. Phase A is a no-DOM-move PR; if the target route doesn't
  // already render the same sec-* IDs, redirecting would silently lose
  // content (cf. P1 review of d405943 where redirecting `history → system`
  // broke `#/audit` because the System accordion has no audit slug).
  //
  // Crucially: this map is consulted on the RAW URL slug, BEFORE
  // `_parseHashRoute` runs the alias map below. That ordering prevents
  // collisions like `#/audit` (alias-resolved to nav="history") getting
  // double-translated to "system". Phase B/D collapses the rest of the
  // legacy navs once their sections move into the new owners.
  // Each entry is either a plain string (just nav rename, tab inherited
  // from the URL or alias) or `{nav, tab}` (Phase B 2026-05-06: redirect
  // a retired top-level slug to a specific leaf inside the new home so
  // bookmarks like `#/automation` land on a meaningful section instead
  // of the system overview).
  const _bareLegacyRedirects = Object.create(null);
  Object.assign(_bareLegacyRedirects, {
    dashboard: "live",   // dashboard.sections=[]; live owns sec-live-feed → both render KPI strip via data-route-view="dashboard" alias
    // 2026-07-28 v7 IA: 訊息紀錄 was the same sec-live-feed with a different
    // title — the sidebar row is gone, old bookmarks land on the console.
    messages:  "live",
    // 2026-05-18 v5: widgets / messages / history / themes / fonts / plugins /
    // audit / webhooks / api-tokens / backup / ratelimit / extensions promoted
    // to first-class sidebar slugs via _routeAliases entries below — no
    // bare redirect needed; applyRoute() resolves them at click time.
    // 2026-05-19 v5 IA: ◐ 顯示設定 sidebar item retired; its content
    // (overlay/viewer defaults) was already absorbed by viewer's 4-tab
    // layout. Bare redirect (not alias) so #/display bookmarks resolve
    // BEFORE ADMIN_ROUTES lookup — otherwise the legacy display entry
    // would intercept.
    display:    { nav: "viewer", tab: "defaults" },
    // 2026-07-28 v7 IA: ratelimit demoted from first-class sidebar row back
    // to its moderation tab — one feature had two doors. audit folds into
    // the history tabbed nav (retitled 紀錄 & 匯出); fonts folds into the
    // assets tabbed nav. Bookmarks land on the right tab via object form.
    ratelimit:  { nav: "moderation", tab: "ratelimit" },
    // 2026-11-14 封鎖規則合一：黑名單與過濾規則現在是同一份清單。這兩個舊網址
    // 以前沒有任何一張表接住，會掉回控制台。
    blacklist:  { nav: "moderation", tab: "blacklist" },
    filters:    { nav: "moderation", tab: "blacklist" },
    audit:      { nav: "history", tab: "audit" },
    fonts:      { nav: "assets", tab: "fonts" },
    // 2026-09-07 設計稿 08 · X1：擴充四合一，四條舊路由的書籤落到對應分頁。
    // 2026-11-14：擴充併進系統頁，這四塊變成「系統 › 擴充」裡的收合區塊；
    // tab 寫的是區塊 slug，AdminTabs.foldFor 會把它換成擴充分頁並展開那一塊。
    webhooks:    { nav: "system", tab: "webhooks" },
    plugins:     { nav: "system", tab: "plugins" },
    "api-tokens": { nav: "system", tab: "api-tokens" },
    scheduler:   { nav: "system", tab: "scheduler" },
    // 2026-10-29：側欄「安全」與 #/security 書籤都落到系統頁的安全分頁。
    // ADMIN_ROUTES 裡那條 security 已移除，否則它會先被查到、alias 永遠不生效。
    security:    { nav: "system", tab: "security" },
    // 2026-11-14：Fire Token 詳情原本同時是一條獨立路由（沒有分頁列）與系統
    // 的分頁——同一頁兩種外殼，跟 security 當初一樣。只留系統分頁。
    firetoken:   { nav: "system", tab: "firetoken" },
  });

  // Maps deprecated single-segment routes → P0-0 nav homes.
  // Slice 4: each entry is either a string (just nav redirect) or a
  // {nav, tab} object (redirect to specific tab inside the new nav).
  // Slice 8 will remove the alias map once all callers use new routes.
  const _routeAliases = Object.create(null);
  Object.assign(_routeAliases, {
    // === Moderation tabs ===
    fingerprints: { nav: "moderation", tab: "fingerprints" },
    // brief 0518-v3 #2 (2026-05-18): queue + bans now moderation tabs.
    // Keep deep-link aliases so old bookmarks (#/modqueue, #/modbans) still
    // route correctly into the new tabbed shell.
    modqueue:     { nav: "moderation", tab: "queue" },
    modbans:      { nav: "moderation", tab: "bans" },
    // 2026-05-18 P2-6 polestar rename: `broadcast` slug aligned with the
    // user-facing "Desktop 控制" title. Old #/broadcast bookmarks resolve
    // to the same route via this alias.
    broadcast:    { nav: "overlay" },
    // (note: `moderation` is its own nav, blacklist+filters are tabs there)

    // === Appearance / viewer aliases ===
    // 2026-05-18 v5: themes / fonts promoted to first-class sidebar slugs.
    // Aliases removed so #/themes and #/fonts resolve directly to their
    // own ADMIN_ROUTES entries (no longer detour through appearance).
    "viewer-config": { nav: "viewer" },

    // === Automation tabs (Phase B 2026-05-06: now under system accordion) ===
    // 2026-05-18 v5: plugins promoted to first-class sidebar slug.
    // v7 S4 (2026-07-28): `automation` moved from _bareLegacyRedirects to an
    // alias so explicit-tab deep links (#/automation/webhooks) also translate
    // into the system accordion; its dead ADMIN_ROUTES entry is gone.
    automation: { nav: "system", tab: "scheduler" },
    // v7 S4: `appearance` retired — themes/fonts/viewer-config all have
    // first-class homes; old bookmarks land on the themes page. Alias (not
    // bare) so #/appearance/<anything> still resolves.
    // 2026-11-14 彈幕樣式合一：主題頁併進 #/viewer（彈幕樣式），主題是那一頁
    // 最上面的一塊。tab 寫的是頁內區塊（AdminTabs 的 PageAnchors），落地後
    // 捲到主題那一塊。
    appearance: { nav: "viewer", tab: "themes" },
    themes:     { nav: "viewer", tab: "themes" },
    scheduler: { nav: "system", tab: "scheduler" },
    // 2026-05-19: webhooks/search/audience/about/security promoted to
    // first-class routes with their own ADMIN_ROUTES entries. Aliases
    // removed so _parseHashRoute returns the leaf slug directly.

    // === History tabs (Phase B 2026-05-06: now under system accordion) ===
    // 2026-05-18 v5: audit promoted to first-class sidebar slug.
    // Note: session-detail is intentionally NOT aliased — its hash carries
    // a `?id=xxx` query that the parser would strip. session-detail keeps
    // its own route; admin-session-detail.js owns navigation back via UI.
    // v7 S3 (2026-07-28): accordion retired — replay's home is the history
    // tabbed nav (紀錄 & 匯出), same as audit.
    replay:          { nav: "history", tab: "replay" },

    // === System accordion (Slice 6) — alias old C-tier routes to system/<slug> ===
    // 2026-05-18 v5: api-tokens / backup / integrations promoted to
    // first-class sidebar slugs.
    // 2026-05-18 v5: sidebar "Extensions" → integrations route。
    // 2026-09-07 設計稿 08 · X1：擴充變成四個分段，而目錄卡片（Slido／Discord／
    // OBS／Bookmarklet，含 Fire Token 設定）歸在「插件」那一段——所以要明確
    // 指定分頁，不然 #/extensions 會落在預設的 Webhook 段，目錄根本不在畫面上。
    // 2026-11-14 側欄收斂：備份與還原、擴充從頂層路由變成系統頁的分頁。
    // 用 alias（不是 bare redirect），#/integrations/webhooks 這種帶區塊的
    // 舊連結才會把第二段原樣帶過去。
    extensions:   { nav: "system", tab: "integrations" },
    integrations: { nav: "system", tab: "integrations" },
    backup:       { nav: "system", tab: "backup" },
    // Dedicated mobile-admin was removed; admin relies on the normal RWD shell.
    mobile:       { nav: "system", tab: "system" },
  });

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

  // Parse `#/<nav>` or `#/<nav>/<tab>`. Returns `{nav, tab}` or `null`.
  // Aliases can be either a plain string (nav rename) or an object
  // `{nav, tab}` (Slice 4: redirect deprecated route to specific tab inside
  // a new tabbed nav). Explicit URL tab segment wins over alias-supplied tab.
  //
  // Phase A IA reorg: bare retired slugs (`#/dashboard`, `#/messages`,
  // `#/widgets`) get rewritten to their new home FIRST — before any tab
  // alias resolution. That prevents a deep-link alias such as `#/audit`
  // (which resolves to `nav: "history"`) from being incorrectly redirected
  // a second time. A bare URL has no tab segment, so deep-links pass
  // through untouched.
  function _parseHashRoute(hash) {
    const m = (hash || "").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);
    if (!m) return null;
    let rawNav = m[1];
    const explicitTab = m[2] || null;
    let bareTab = null;
    if (!explicitTab) {
      const bare = _bareLegacyRedirects[rawNav];
      if (typeof bare === "string") {
        rawNav = bare;
      } else if (bare && typeof bare === "object") {
        rawNav = bare.nav || rawNav;
        bareTab = bare.tab || null;
      }
    }
    const alias = _routeAliases[rawNav];
    let nav = rawNav, aliasTab = null;
    if (typeof alias === "string") {
      nav = alias;
    } else if (alias && typeof alias === "object") {
      nav = alias.nav || rawNav;
      aliasTab = alias.tab || null;
    }
    // v7 S4: surface legacy-slug hits (once per slug per session) so stale
    // bookmarks/docs get noticed before the redirect tables are removed.
    if (m[1] !== nav) {
      if (!_parseHashRoute._warned) _parseHashRoute._warned = new Set();
      if (!_parseHashRoute._warned.has(m[1])) {
        _parseHashRoute._warned.add(m[1]);
        try {
          console.info(
            "[admin] legacy route #/" + m[1] + " → #/" + nav +
            (explicitTab || aliasTab || bareTab ? "/" + (explicitTab || aliasTab || bareTab) : "") +
            " — update your bookmark; redirects are scheduled for removal."
          );
        } catch (_) {}
      }
    }
    return { nav, tab: explicitTab || aliasTab || bareTab, raw: rawNav };
  }

  // Build a hash route. Used by Slice 3 tab clicks.
  function _buildHashRoute(nav, tab) {
    return tab ? "#/" + nav + "/" + tab : "#/" + nav;
  }

  // v7 S3 (2026-07-28): the retired system accordion carried leaves that
  // now live elsewhere — old #/system/<leaf> deep links translate here.
  // (security/firetoken/wcag/about survive as system tabs and need no
  // entry; `system` was the overview leaf's own slug. 2026-11-14：backup /
  // integrations 又回到 system 當分頁，webhooks / plugins / api-tokens /
  // scheduler 是擴充分頁裡的收合區塊，都由 TabConfig.system 直接接住。)
  const SYSTEM_LEGACY_LEAF_HOMES = {
    system: { nav: "system", tab: "overview" },
    sessions: { nav: "history", tab: "sessions" },
    search: { nav: "history", tab: "search" },
    audit: { nav: "history", tab: "audit" },
    replay: { nav: "history", tab: "replay" },
    audience: { nav: "history", tab: "audience" },
  };

  // (name, requestedTab) → 實際顯示的路由、分頁與要展開的收合區塊。
  // 只讀上面幾張表、ADMIN_ROUTES 與 AdminTabs，不碰 DOM——applyRoute 與
  // jest（AdminRouter.resolve）共用同一份解析。
  function _resolveRoute(name, requestedTab, rawName) {
    // Track original/raw nav slug so the clicked alias button keeps
    // is-active after redirect (design v4 grouped sidebar 2026-05-18).
    rawName = rawName || name;
    // If called with an alias slug (e.g. "themes"), resolve to its real
    // route via _bareLegacyRedirects / _routeAliases. Hash-driven calls
    // already pre-resolve in _parseHashRoute; this branch handles direct
    // click → applyRoute(slug) where slug isn't in ADMIN_ROUTES.
    if (!ADMIN_ROUTES[name]) {
      const bare = _bareLegacyRedirects[name];
      if (typeof bare === "string") {
        name = bare;
      } else if (bare && typeof bare === "object") {
        if (bare.nav) name = bare.nav;
        if (!requestedTab && bare.tab) requestedTab = bare.tab;
      } else {
        const alias = _routeAliases[name];
        if (typeof alias === "string") {
          name = alias;
        } else if (alias && typeof alias === "object") {
          if (alias.nav) name = alias.nav;
          if (!requestedTab && alias.tab) requestedTab = alias.tab;
        }
      }
    }
    // Translate retired system-accordion leaves to their new homes.
    if (name === "system" && requestedTab && SYSTEM_LEGACY_LEAF_HOMES[requestedTab]) {
      const home = SYSTEM_LEGACY_LEAF_HOMES[requestedTab];
      name = home.nav;
      requestedTab = home.tab || null;
      rawName = name;
    }
    const route = ADMIN_ROUTES[name] ? name : "live";
    // Resolve tab (Slice 3): hint > sessionStorage > default. null for nav
    // routes that don't opt into tabs.
    const tabs = window.AdminTabs;
    const tab = tabs?.hasTabsFor?.(route) ? tabs.resolveActiveTab(route, requestedTab) : null;
    // 分頁裡的收合區塊，或單頁路由的頁內區塊（#/viewer/themes）——後者沒有分頁。
    const fold = tabs?.foldFor ? tabs.foldFor(route, requestedTab) : null;
    return {
      route,
      tab,
      rawName,
      fold: fold ? requestedTab : null,
      foldSection: fold ? fold.section : null,
    };
  }

  window.AdminRouter = window.AdminRouter || {};
  Object.assign(window.AdminRouter, {
    aliases: _routeAliases,
    tabMemory: _routeTabMemory,
    parseHash: _parseHashRoute,
    buildHash: _buildHashRoute,
    resolveRoute: _resolveRoute,
    // 跟 hashchange handler 同一條路：先 parse，再用網址第一段當 rawName。
    resolve(hash) {
      const parsed = _parseHashRoute(hash);
      if (!parsed) return null;
      return _resolveRoute(parsed.nav, parsed.tab, hash.match(/^#\/([\w-]+)/)[1]);
    },
  });
})();
