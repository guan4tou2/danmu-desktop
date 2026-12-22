/* admin 的路由套用：依網址顯示對應區塊、掛分頁列、同步側欄與頁首。
 *
 * 2026-12-22 從 admin.js 拆出。路由表與 hash 解析在 admin-routes.js；這裡
 * 只負責 DOM。admin.js 每次重建控制台外殼後呼叫 AdminRouter.init()。
 */
(function () {
  "use strict";

  const ADMIN_ROUTES = window.ADMIN_ROUTES;
  const _parseHashRoute = window.AdminRouter.parseHash;
  const _buildHashRoute = window.AdminRouter.buildHash;
  const _resolveRoute = window.AdminRouter.resolveRoute;

  let _adminSectionObserver = null;
  let _routeHashHandler = null;

  const ADMIN_SECTION_GROUPS = {
    moderation: {
      containerId: "moderation-grid",
      orderedIds: [
        "sec-live-feed",
        // brief 0518-v3 #2 (2026-05-18): moderation queue + bans now live
        // here as tabs (defined in admin-tabs.js TabConfig.moderation).
        "sec-modqueue",
        "sec-modbans-overview",
        "sec-blacklist",
        "sec-polls",
        "sec-security",
        "sec-ws-auth",
      ],
    },
    assets: {
      containerId: "assets-grid",
      orderedIds: [
        "sec-emojis",
        "sec-stickers",
        "sec-sounds",
        // 2026-11-14：sec-themes 移出——主題併進「彈幕樣式」頁，要跟樣式表
        // 待在同一個容器（settings-grid），才排得在它上面。
        // 2026-11-14：sec-plugins 移出——它是「系統 › 擴充」的收合區塊，
        // 要跟 Webhook／API 金鑰／定時發送待在同一個容器（settings-grid）。
        "sec-widgets",
      ],
    },
  };

  function syncAdminSectionLayout() {
    Object.values(ADMIN_SECTION_GROUPS).forEach((group) => {
      const target = document.getElementById(group.containerId);
      if (!target) return;
      group.orderedIds.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section && section.parentElement !== target) {
          target.appendChild(section);
        }
      });
    });
  }

  function initAdminRouter() {
    const shell = document.querySelector(".admin-dash-grid");
    if (!shell) return;

    let currentRoute = "dashboard";

    let _activeTab = null;  // last-applied tab for currentRoute (Slice 3 + 6)

    function routeSectionOwner(sectionId) {
      if (ADMIN_SECTION_GROUPS.moderation.orderedIds.indexOf(sectionId) !== -1) return "moderation-grid";
      if (ADMIN_SECTION_GROUPS.assets.orderedIds.indexOf(sectionId) !== -1) return "assets-grid";
      return "settings-grid";
    }

    // 單一 section 的路由常出現「頂欄路由標題」與「區塊標題」逐字相同
    // （素材庫/風格主題包/備份…共 8 條）。2026-07-30 升級（使用者指出兩張
    // bar 內容重複佔空間）：標題相同時**整張區塊頁首上收**——kicker 與
    // 路由 kicker 重複、直接藏；note 是有效資訊、上移到頂欄標題下的
    // [data-route-note] 插槽。標題不同的（審核 vs 審核佇列）原樣保留。
    function _dedupSectionTitles() {
      const routeTitle = shell.querySelector("[data-route-title]")
        ?.textContent?.trim().replace(/\s+/g, " ");
      const noteSlot = shell.querySelector("[data-route-note]");
      const actionSlot = shell.querySelector("[data-route-action]");
      // 2026-11-14：這一步必須冪等。插槽在 MutationObserver 監看的範圍內，
      // 而那個 observer 會排下一輪同步——以前每輪都把動作搬回去再搬過來、
      // 每輪都重寫 note 的 innerHTML，內容沒變也算變動，於是同步自己觸發
      // 自己，前景分頁每個畫格跑一次、永不停止。現在先算出「該借哪個動作、
      // note 該是什麼」，只有和現況不同時才動 DOM。
      //
      // 動作是搬節點而不是 clone：搬 DOM 節點不會弄丟 listener，clone 會讓
      // 按鈕變成死的。已經借在插槽裡的動作不在它的頁首裡，所以找某個頁首的
      // 動作時也要看插槽裡「家是這個頁首」的那一個。
      const borrowed = actionSlot ? Array.prototype.slice.call(actionSlot.children) : [];
      const actionsOf = (head) => head.querySelector(".admin-ui-page-actions")
        || borrowed.find((node) => node._adminHomeHead === head) || null;
      const syncActionSlot = (wanted, home) => {
        if (!actionSlot) return;
        borrowed.forEach((node) => {
          if (node === wanted) return;
          if (node._adminHomeHead) node._adminHomeHead.appendChild(node);
          else node.remove();
        });
        if (wanted && wanted.parentNode !== actionSlot) {
          wanted._adminHomeHead = home;
          actionSlot.appendChild(wanted);
        }
      };
      if (!routeTitle) { syncActionSlot(null, null); return; }
      // 2026-07-30（全掃後定案）：分頁式路由（審核/素材庫/觀眾頁/系統/紀錄）
      // 的 section page-head 一律是多餘——分頁列本身就是 section 的標題，
      // 麵包屑也已寫出位置。實測 30 個 tab section 的標題全部是 tab 標籤的
      // 重複（相同/前綴/同義），無一例外。所以不逐條比對，直接：分頁路由
      // 的 section page-head 全隱藏、note 上移頂欄。非分頁路由維持「標題等於
      // 路由標題才隱藏」。page-head 只含 kicker/title/note（互動元素都在其後
      // 的工具列或 note 內的 inline 連結，隱藏無損）。
      const isTabbed = !!(window.AdminTabs && window.AdminTabs.hasTabsFor
        && window.AdminTabs.hasTabsFor(currentRoute));
      const heads = Array.prototype.slice.call(
        shell.querySelectorAll(".admin-ui-page-head"));
      // 先清掉舊的隱藏標記——才能用 offsetParent 量到「這一屏真正可見」的
      // 那個 page-head。offsetParent === null 代表自己或任一祖先 display:none，
      // 比 getComputedStyle(自己).display 可靠（共用容器會讓後者謊報可見，
      // 正是先前 queue 抓到 replay note 的成因）。
      heads.forEach((h) => h.classList.remove("is-merged-into-topbar"));
      // F-103（design audit 2026-08-02）：頂欄標題吃 i18n（en 下是
      // "Backup & Export"），section 頁首卻是硬編中文（"備份 & 匯出"），
      // 只比渲染文字會在非中文 locale 下比不中 → 雙標題復活。section
      // 頁首在 D-4 解掉前永遠是 zh，所以再拿 ROUTE_META 的 zh title
      // 比一次，四語都成立。
      const cfgTitle = (ADMIN_ROUTES[currentRoute]?.title || "")
        .trim().replace(/\s+/g, " ");
      let mergedNote = null;
      let wantedAction = null;
      let wantedActionHome = null;
      heads.forEach((head) => {
        const titleEl = head.querySelector(".admin-ui-page-title");
        const t = titleEl && titleEl.textContent.trim().replace(/\s+/g, " ");
        const dup = !!t && (isTabbed || t === routeTitle || t === cfgTitle);
        if (!dup) return;
        // 這一步在 add class 之前量：唯一 offsetParent 非 null 的重複頁首，
        // 就是當前分頁真正顯示的那個 —— 只取它的 note。
        if (head.offsetParent !== null) {
          if (mergedNote === null) {
            mergedNote = head.querySelector(".admin-ui-page-note")?.innerHTML || "";
          }
          // 動作與 note 分開找：分頁式路由上，同時可見的頁首可能有好幾個
          // （擴充頁的目錄卡片頁首排在 Webhook 分頁的頁首前面），而帶著
          // 主要動作的通常不是第一個。綁在一起找會讓動作永遠取不到。
          const actions = actionsOf(head);
          if (actions && !wantedAction) {
            wantedAction = actions;
            wantedActionHome = head;
          }
        }
        head.classList.add("is-merged-into-topbar");
      });
      syncActionSlot(wantedAction, wantedActionHome);
      if (noteSlot) {
        const html = mergedNote || "";
        // innerHTML 讀回來的是序列化結果；mergedNote 本身也是從另一個元素的
        // innerHTML 讀來的，兩邊同一種序列化，相同內容就會逐字相等。
        if (noteSlot.innerHTML !== html) noteSlot.innerHTML = html;
        // toggleAttribute 在狀態相同時什麼都不做。（別寫成拿 .hidden 屬性和
        // 布林值做不等比較：壓縮後的 bundle 會出現 tailwind 當成「hidden 加
        // 驚嘆號」工具類別的字樣，tailwind.css 多一條規則、新鮮度檢查變紅。）
        noteSlot.toggleAttribute("hidden", !mergedNote);
      }
    }

    function syncRouteContainerVisibility() {
      const cfg = ADMIN_ROUTES[currentRoute];
      const wantedOwners = new Set((cfg.sections || []).map(routeSectionOwner));
      // 「配置擁有」只回答「這條路由可能用到這個容器」；section 本身是按
      // 當前分頁顯示的。只看配置會留下 0 高的幽靈容器（例如審核路由的
      // settings-grid 只裝速率限制分頁的 section），它在 flex 欄裡白吃
      // 兩個 24px gap —— 分頁列下面那個 48px 的洞就是這樣來的。
      // 所以再加一個條件：容器目前真的有可見內容才顯示。
      const hasVisiblePayload = (container) => Array.from(container.children)
        .some((k) => getComputedStyle(k).display !== "none");
      shell.querySelectorAll(".admin-route-sections").forEach((container) => {
        if (!wantedOwners.has(container.id)) { container.style.display = "none"; return; }
        // 先還原再量：display:none 底下量不到子元素的真實狀態
        container.style.display = "";
        container.style.display = hasVisiblePayload(container) ? "" : "none";
      });
    }

    const applySectionVisibility = () => {
      const cfg = ADMIN_ROUTES[currentRoute];
      const wanted = new Set(cfg.sections);
      shell.querySelectorAll("[id^=\"sec-\"]").forEach((el) => {
        if (!el.id) return;
        el.style.display = wanted.has(el.id) ? "" : "none";
      });
      // Slice 3: tab-aware visibility wins over route-level visibility for
      // tabbed nav routes.
      if (_activeTab && window.AdminTabs?.hasTabsFor?.(currentRoute)) {
        window.AdminTabs.applyTabSectionVisibility(currentRoute, _activeTab, shell);
      }
      syncRouteContainerVisibility();
      // 晚到的 section（fetch 完才 insertAdjacentHTML 的模組）走
      // MutationObserver 重跑到這裡——標題去重要在這條路徑也跑，
      // 否則素材庫/整合等五條路由的重複標題會漏網。
      _dedupSectionTitles();
    };

    // 深連結到收合區塊（#/system/webhooks）時展開那一塊並捲過去。
    //
    // 「現在是哪一塊」是路由狀態的一部分（_activeFold，跟 _activeTab 並列）：
    // 重新套用目前路由的路徑（_adminNavigateTo——開機與切語言時 updateUI 會
    // 呼叫它）必須帶著它，不然會被降級成「擴充」分頁、網址改寫、展開丟失。
    //
    // 展開動作本身是 pending：區塊是各模組晚到才注入的，套路由當下常常還不在
    // DOM 裡、或還在被藏起來的容器裡。MutationObserver 那條路徑會再試，直到
    // 真的看得到、展開並捲過去才清掉；使用者導到別處時才會被換掉。
    let _activeFold = null;
    let _pendingFold = null;
    function _openPendingFold() {
      const el = _pendingFold && document.getElementById(_pendingFold);
      if (!el || !el.getClientRects().length) return;
      _pendingFold = null;
      if (el.tagName === "DETAILS") el.open = true;
      el.scrollIntoView({ block: "start" });
    }

    // 目前網址 hash 的查詢參數（含 `?`），只在網址列的路由跟 resolved 是同一頁
    // （同路由、同分頁、同區塊）時回傳；否則回空字串。
    function _hashQueryFor(resolved) {
      const hash = window.location.hash || "";
      const q = hash.indexOf("?");
      if (q === -1) return "";
      const parsed = _parseHashRoute(hash);
      if (!parsed) return "";
      const m = hash.match(/^#\/([\w-]+)/);
      const here = _resolveRoute(parsed.nav, parsed.tab, (m && m[1]) || parsed.raw);
      const same = here.route === resolved.route &&
        (here.tab || null) === (resolved.tab || null) &&
        (here.fold || null) === (resolved.fold || null);
      return same ? hash.slice(q) : "";
    }

    const applyRoute = (name, requestedTab, rawName) => {
      const resolved = _resolveRoute(name, requestedTab, rawName);
      rawName = resolved.rawName;
      currentRoute = resolved.route;
      shell.dataset.activeRoute = currentRoute;
      // Slice 8: legacy modules (admin-backup / admin-audit / admin-audience /
      // admin-search / admin-sessions / admin-session-detail /
      // admin-notifications / admin-broadcast / admin-poll-deepdive) check the
      // shell's active route to decide their own visibility. After Slice 4/6
      // alias redirect, `dataset.activeRoute` is the P0-0 top nav (history,
      // system, etc.) — not the leaf those modules expect. `activeLeaf` carries
      // the canonical leaf slug: tab slug if tabbed/accordion, else top route.
      // Legacy modules read this instead so they keep working under aliases.
      const activeTab = resolved.tab;

      // Sync URL hash. When applyRoute was called with an alias slug
      // (rawName differs from resolved currentRoute), keep rawName in
      // the URL so the matching sidebar button stays highlighted on
      // re-entry via hashchange. Otherwise use canonical `#/<nav>(/<tab>)`.
      // 收合區塊一律寫成 #/system/<區塊>：重新整理後還會展開同一塊。
      // 整理網址只正規化路徑：網址列上那條路由解析出來就是這一頁時，`?` 之後
      // 的查詢參數原樣帶回去（#/session-detail?id=… 靠它知道是哪個場次）。
      // 從別頁點過來（側欄、分頁列）時網址上的參數屬於上一頁，不帶。
      const wantedHash = (resolved.fold
        ? _buildHashRoute(currentRoute, resolved.fold)
        : (rawName && rawName !== currentRoute)
          ? "#/" + rawName
          : _buildHashRoute(currentRoute, activeTab)) + _hashQueryFor(resolved);
      if (window.location.hash !== wantedHash) {
        try { history.replaceState(null, "", wantedHash); } catch (_) {}
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }
      const cfg = ADMIN_ROUTES[currentRoute];

      // Active state — prefer the alias button (matching rawName) over the
      // resolved-nav button so the user's clicked sidebar item stays lit
      // after alias redirect. Falls back to currentRoute match otherwise.
      // 只掃側欄的 nav row。頂欄的顯示層狀態鈕也帶 data-route="overlay"
      // （它是導航捷徑），用寬的 [data-route] 選擇器會讓 #/overlay 同時點亮
      // 兩顆，違反「該 slug 的按鈕唯一亮起」這條契約。
      const _allBtns = Array.from(shell.querySelectorAll(".admin-dash-nav-row[data-route]"));
      const _aliasBtn = (rawName !== currentRoute)
        ? _allBtns.find((b) => b.dataset.route === rawName)
        : null;
      _allBtns.forEach((btn) => {
        const on = _aliasBtn ? (btn === _aliasBtn) : (btn.dataset.route === currentRoute);
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });

      const title = shell.querySelector("[data-route-title]");
      var _t = window.ServerI18n ? window.ServerI18n.t.bind(window.ServerI18n) : function (k) { return k; };
      var _titleKey = "adminRouteTitle_" + currentRoute;
      var _titleText = _t(_titleKey);
      // textContent 而不是 innerHTML（2026-09-17，CodeQL #84）：標題全是純文字
      // （四語 locale 與 ADMIN_ROUTES 都沒有任何標記）。currentRoute 雖已對
      // ADMIN_ROUTES 白名單過濾、實際打不進來，但 i18next 對缺字的 key 會原樣
      // 回傳 key——那是從網址 hash 組出來的字串，沒理由讓它有機會被當 HTML 解析。
      if (title) title.textContent = (_titleText !== _titleKey) ? _titleText : cfg.title;

      // Phase A IA reorg: `live` is the cockpit successor to `dashboard`;
      // until Phase C reframes the dashboard view, `data-route-view=
      // "dashboard"` content (KPI strip + session banner + summary) renders
      // on both slugs so the live cockpit isn't blank.
      const _isCockpit = currentRoute === "dashboard" || currentRoute === "live";
      shell.querySelectorAll("[data-route-view=\"dashboard\"]").forEach((el) => {
        el.style.display = _isCockpit ? "" : "none";
      });

      // Slice 3 + 6: stash tab/slug so applySectionVisibility (and the
      // MutationObserver re-fire path) respects per-tab visibility. Cleared
      // for non-tabbed/non-accordion routes.
      _activeTab = activeTab;
      if (activeTab) {
        window.AdminRouter?.tabMemory?.set?.(currentRoute, activeTab);
      }
      // Slice 8: expose canonical leaf slug for legacy modules.
      shell.dataset.activeLeaf = activeTab || currentRoute;

      // 先讓本頁同步掛上區塊，再一次處理分頁顯示、標題和深連結。
      // 版面變動只重發 admin-route-applied，不會重建表單。
      document.dispatchEvent(new CustomEvent("admin-route-mount", {
        detail: { route: currentRoute, leaf: activeTab },
      }));

      applySectionVisibility();

      // 分頁可見性已確定，通知需要讀取實際版面的模組。
      document.dispatchEvent(new CustomEvent("admin-route-applied", {
        detail: { route: currentRoute, leaf: activeTab },
      }));

      // dispatchEvent 是同步的：跑到這裡，各分頁模組已經把自己的 section
      // 調整完了。容器同步要在這之後再跑一次，否則模組剛顯示的 section
      // 會被困在一個剛被判定為空、display:none 的容器裡。
      syncRouteContainerVisibility();
      _dedupSectionTitles();

      _renderTabStripFor(currentRoute, activeTab);
      // 同一塊重新套用（切語言、巢狀的 hashchange）不重設：已經展開過的不會
      // 再捲一次，還沒展開的照樣等著。換到別塊或離開才換掉。
      if (resolved.fold !== _activeFold) {
        _activeFold = resolved.fold;
        _pendingFold = resolved.foldSection;
      }
      _openPendingFold();

      try { history.replaceState(null, "", wantedHash); } catch (e) { /* ignore */ }
    };

    // Mounts (or removes) the tab strip / system accordion in the topbar host.
    // Strip lives between `.admin-dash-topbar` and the route-view sections.
    function _renderTabStripFor(nav, activeTab) {
      let host = shell.querySelector("[data-admin-tabs-host]");
      if (!host) {
        const topbar = shell.querySelector(".admin-dash-topbar");
        if (!topbar) return;
        host = document.createElement("div");
        host.dataset.adminTabsHost = "";
        topbar.insertAdjacentElement("afterend", host);
      }
      const restoreTabFocus = host.contains(document.activeElement);
      host.innerHTML = "";

      // Slice 3: tabbed nav routes
      if (window.AdminTabs?.hasTabsFor?.(nav) && activeTab) {
        host.hidden = false;
        const strip = window.AdminTabs.renderTabStrip(nav, activeTab, {
          onSelect: (tab) => applyRoute(nav, tab),
        });
        if (strip) {
          host.appendChild(strip);
          const selected = strip.querySelector('[aria-selected="true"]');
          // 只捲動分頁列，避免影響頁內錨點。
          if (selected) {
            if (restoreTabFocus) selected.focus({ preventScroll: true });
            const item = selected.getBoundingClientRect();
            const bar = strip.getBoundingClientRect();
            if (item.right > bar.right || item.left < bar.left) {
              strip.scrollLeft += item.left - bar.left - (bar.width - item.width) / 2;
            }
          }
        }
        host.classList.remove("admin-tabs-host--accordion");
        return;
      }

      // v7 S3 (2026-07-28): the system accordion branch is gone — system
      // mounts a normal AdminTabs strip like every other tabbed route.
      host.classList.remove("admin-tabs-host--accordion");
      host.hidden = true;
    }

    // Slice 8: backstage toggle + collapsible panel removed (Slice 4 collapsed
    // the sidebar to 10 P0-0 buttons, the panel had nothing to host). The
    // _backstageHandlerBound guard above is now also dead — kept as no-op
    // until next code-quality pass.

    // Rebind hash listener on every router init so hash changes always target
    // the latest shell/applyRoute closure after panel re-render.
    if (_routeHashHandler) {
      window.removeEventListener("hashchange", _routeHashHandler);
    }
    _routeHashHandler = () => {
      if (!shell.isConnected) return;
      const parsed = _parseHashRoute(window.location.hash);
      // Capture user-typed slug (before alias resolution) so the matching
      // sidebar button stays highlighted under the 5-section grouped nav.
      const m = (window.location.hash || "").match(/^#\/([\w-]+)/);
      const urlRaw = m ? m[1] : null;
      if (parsed) applyRoute(parsed.nav, parsed.tab, urlRaw || parsed.raw);
    };
    window.addEventListener("hashchange", _routeHashHandler);

    shell.querySelectorAll("[data-route]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        applyRoute(btn.dataset.route);
      });
    });

    const fromHash = _parseHashRoute(window.location.hash);
    const _initMatch = (window.location.hash || "").match(/^#\/([\w-]+)/);
    const _initRaw = _initMatch ? _initMatch[1] : (fromHash?.raw || fromHash?.nav || "live");
    applyRoute(fromHash?.nav || "live", fromHash?.tab || null, _initRaw);

    // Expose for i18n: re-apply route title on language change
    // 帶著目前展開的區塊（_activeFold 是區塊 slug，會被解析回同一個分頁）。
    window._adminNavigateTo = () => applyRoute(currentRoute, _activeFold || _activeTab);

    let routeVisibilitySyncScheduled = false;
    let routeVisibilitySyncRaf = 0;
    let routeVisibilitySyncTimer = 0;
    function scheduleRouteVisibilitySync() {
      if (routeVisibilitySyncScheduled) return;
      routeVisibilitySyncScheduled = true;
      const run = () => {
        if (!routeVisibilitySyncScheduled) return;
        routeVisibilitySyncScheduled = false;
        // 先到的那個跑，並把另一個取消掉。只看旗標不夠：這次 run 會發事件，
        // 有些頁面的模組聽到就重繪（→ MutationObserver → 再排一輪、旗標又
        // 立起來），沒取消的那個回呼晚點醒來會把「下一輪」當成自己的來跑。
        // 每輪因此變成兩次 run、各自再排一輪，次數倍增到把頁面卡死。
        if (routeVisibilitySyncRaf && typeof cancelAnimationFrame === "function") {
          cancelAnimationFrame(routeVisibilitySyncRaf);
        }
        clearTimeout(routeVisibilitySyncTimer);
        routeVisibilitySyncRaf = 0;
        routeVisibilitySyncTimer = 0;
        if (!shell.isConnected) return;
        applySectionVisibility();
        // 只有版面變動，沿用原路由的區塊與表單。
        document.dispatchEvent(new CustomEvent("admin-route-applied", {
          detail: { route: currentRoute, leaf: _activeTab },
        }));
        _openPendingFold();
      };
      // 2026-11-14：rAF 優先（在下一次繪製前跑完，晚到的 section 不會先閃一下），
      // 但不能只靠它。被遮住或在背景的分頁裡 visibilityState 仍可能回報
      // "visible"，rAF 卻整個停住——run 永遠不跑、旗標卡在 true，晚到的
      // section 再也不會觸發容器同步。整頁載入時，開機那次同步發生在各模組
      // 注入之前（容器裡還沒有這條路由的 section → 被判空、藏起來），於是整頁
      // 空白到下一次換路由為止。setTimeout 保證 run 一定會跑。
      if (typeof requestAnimationFrame === "function" && document.visibilityState !== "hidden") {
        routeVisibilitySyncRaf = requestAnimationFrame(run);
        routeVisibilitySyncTimer = setTimeout(run, 100);
      } else {
        routeVisibilitySyncTimer = setTimeout(run, 0);
      }
    }

    // Late sections and header changes can still arrive after navigation.
    const main = shell.querySelector(".admin-dash-main");
    if (main && typeof MutationObserver === "function") {
      _adminSectionObserver?.disconnect();
      _adminSectionObserver = new MutationObserver((changes) => {
        // 區塊移入、移出或頁首內容變化才影響版面。訊息列與計時器不必重跑整個路由。
        const sectionsChanged = changes.some(({ target }) => target.matches(".admin-route-sections"));
        if (sectionsChanged) syncAdminSectionLayout();
        if (sectionsChanged || changes.some(({ target }) => target.closest(".admin-ui-page-head")
          || target.parentElement?.matches(".admin-route-sections"))) {
          scheduleRouteVisibilitySync();
        }
      });
      _adminSectionObserver.observe(main, { childList: true, subtree: true });
      scheduleRouteVisibilitySync();
    }
  }

  window.addEventListener("beforeunload", () => {
    if (_adminSectionObserver) {
      _adminSectionObserver.disconnect();
      _adminSectionObserver = null;
    }
  });

  Object.assign(window.AdminRouter, {
    init: initAdminRouter,
    syncSectionLayout: syncAdminSectionLayout,
  });
})();
