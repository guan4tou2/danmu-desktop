// admin-dashboard.js — Dashboard KPI + summary helpers extracted from admin.js (P6-2).
// Loads BEFORE admin.js. Exposes window.AdminDashboard.
// Reads bootstrap cache via window.__danmuAdminBootstrap (set by admin.js)
// and uses window.AdminUtils.escapeHtml for safe HTML.
(function () {
  "use strict";

  function _bootstrap() { return window.__danmuAdminBootstrap || { prime: () => Promise.resolve(null), get: () => null }; }
  function _escapeHtml(s) {
    return (window.AdminUtils && window.AdminUtils.escapeHtml)
      ? window.AdminUtils.escapeHtml(s)
      : String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  async function refreshDashboardKpi() {
    const tilePeak = document.querySelector('[data-kpi="peak"]');
    if (!tilePeak || tilePeak.dataset.loaded) return;
    tilePeak.dataset.loaded = "1";
    try {
      const boot = _bootstrap();
      await boot.prime();
      const cachedHist = boot.get("history_stats");
      // /admin/stats/hourly is not bundled — always fetch. /admin/history IS
      // bundled as history_stats (same shape), so consult cache first.
      const [histRes, hourlyRes] = await Promise.all([
        cachedHist ? null : fetch("/admin/history?hours=24&limit=200", { credentials: "same-origin" }),
        fetch("/admin/stats/hourly?hours=24", { credentials: "same-origin" }),
      ]);
      if (!hourlyRes.ok) { delete tilePeak.dataset.loaded; return; }
      const hist = cachedHist || (histRes && histRes.ok ? await histRes.json() : null);
      if (!hist) { delete tilePeak.dataset.loaded; return; }
      const dist = (await hourlyRes.json()).distribution || [];
      const peakEntry = dist.reduce((m, e) => (e.count > (m?.count || -1) ? e : m), null);
      const peakVal = peakEntry ? peakEntry.count : 0;

      tilePeak.querySelector("[data-kpi-value]").textContent = peakVal.toLocaleString();

      // 觀眾裝置 —— 由 /admin/history 的紀錄推出不重複指紋數。多花一點
      // payload（limit=200）換一個真數字，不必新開 endpoint。
      const tileFp = document.querySelector('[data-kpi="unique-fp"]');
      if (tileFp) {
        const fpSet = new Set();
        (hist.records || []).forEach((r) => {
          const fp = r.fingerprint || r.fp || r.user_fingerprint;
          if (fp) fpSet.add(fp);
        });
        tileFp.querySelector("[data-kpi-value]").textContent = fpSet.size.toLocaleString();
      }

    } catch (e) {
      delete tilePeak.dataset.loaded;
    }
  }

  // ── 這一場的兩個數字：訊息、已進行 ─────────────────────────────────────
  // 原本兩格都只在開頁後算一次：「訊息」顯示的是整份保留紀錄的筆數，不是
  // 這一場的；「已進行」不會走。現在訊息數由 /admin/session/current 提供
  // （場次開始之後送出的則數），已進行每秒更新；兩者都跟著 10 秒一次的
  // 場次輪詢刷新。沒有進行中的場次時兩格都是「—」。
  let _sessionTileStartedAt = null;
  let _sessionTileTimer = null;

  // Ignore responses superseded by a poll, a session action or navigation.
  let _sessionTicket = 0;
  function _nextSessionTicket() { return ++_sessionTicket; }
  function _isLatestSession(ticket) { return ticket === _sessionTicket; }

  function _tickSessionTile() {
    const text = _sessionTileStartedAt ? _fmtDuration(_sessionTileStartedAt) : "—";
    for (const el of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]')) {
      if (el.textContent !== text) el.textContent = text;
    }
  }

  function applySessionTiles(sess) {
    const live = !!(sess && sess.status === "live" && sess.started_at);
    const msg = document.querySelector('[data-kpi="messages"] [data-kpi-value]');
    if (msg) {
      const text = live && typeof sess.message_count === "number" ? sess.message_count.toLocaleString() : "—";
      if (msg.textContent !== text) msg.textContent = text;
    }
    _sessionTileStartedAt = live ? sess.started_at : null;
    _tickSessionTile();
    if (live && !document.hidden && !_sessionTileTimer) {
      _sessionTileTimer = setInterval(_tickSessionTile, 1000);
    } else if (!live && _sessionTileTimer) {
      clearInterval(_sessionTileTimer);
      _sessionTileTimer = null;
    }
  }

  // ── Sidebar badge counts — prototype admin-pages.jsx:36–57 ─────────────
  // Reads bootstrap data (single round trip) to populate the count badges
  // that the prototype sidebar shows next to each nav item. Failures are
  // silent — badges just stay hidden if data isn't available.
  function _setBadge(selector, count) {
    const el = document.querySelector(selector);
    if (!el) return;
    if (typeof count !== "number" || count <= 0) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.textContent = count > 999 ? "999+" : String(count);
  }

  async function refreshSidebarBadges() {
    try {
      const boot = _bootstrap();
      await boot.prime();
      const blacklist = boot.get("blacklist");
      const histStats = boot.get("history_stats");
      const effects = boot.get("effects");
      _setBadge(
        "[data-count-blacklist]",
        Array.isArray(blacklist) ? blacklist.length : 0
      );
      _setBadge("[data-count-messages]", histStats?.stats?.last_24h || 0);
      _setBadge(
        "[data-count-effects]",
        Array.isArray(effects?.effects) ? effects.effects.length : 0
      );
    } catch (_) { /* keep the previous badges */ }
  }

  // ── Session management ───────────────────────────────────────────────────
  // Session banner lives in #admin-session-banner (injected by admin.js into
  // the dashboard section, data-route-view="dashboard").
  // Polls /admin/session/current every 10 s while dashboard is visible.

  let _sessionState = null;
  let _sessionPollTimer = null;

  function _fmtDuration(startedAt) {
    const secs = Math.max(0, Math.floor((Date.now() / 1000) - startedAt));
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function _renderSessionBanner(state) {
    const banner = document.getElementById("admin-session-banner");
    // 版面跟著場次狀態走（2026-07-30）：無場次時「開啟場次」是頁面主角、
    // 即時訊息流收成薄卡（沒有訊息可看的時刻，別讓空面板佔主舞台）；
    // 場次中還原成全高主面板。直接切 class，樣式在 style.css。
    const feedSec = document.getElementById("sec-live-feed");
    if (feedSec) feedSec.classList.toggle("is-idle-collapsed", !(state && state.status === "live"));
    if (banner) banner.classList.toggle("is-hero", !(state && state.status === "live"));
    if (!banner) return;
    const isLive = state && state.status === "live";
    const previous = _sessionState;
    _sessionState = state;
    // 輪詢只更新有變化的場次，避免清掉草稿、輸入法選字與按鈕焦點。
    if (!isLive && banner.querySelector("[data-sess-name]")) return;
    if (isLive && previous?.status === "live" && previous.id === state.id &&
        previous.started_at === state.started_at && previous.name === state.name &&
        previous.viewer_end_behavior === state.viewer_end_behavior &&
        banner.querySelector("[data-sess-timer]")) return;

    if (!isLive) {
      banner.hidden = false;
      banner.innerHTML = `
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`;
    } else {
      // LIVE — show session info + controls
      banner.hidden = false;
      banner.innerHTML = `
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${_escapeHtml(state.name || ServerI18n.t("dashSessFallbackName"))}</span>
            <span class="admin-session-live-timer" data-sess-timer></span>
          </div>
          <!-- 2026-07-30：拆掉這裡的「⏸ 暫停顯示」——它是同一個
               broadcast standby 開關的第三個入口（overlay 主按鈕、
               已砍的 overlay 次要鈕之外又一顆）。一功能一扇門：
               顯示控制住在 #/overlay，這裡只留場次生命週期＋捷徑。 -->
          <!-- 2026-07-30 場中審查：「結束後 viewer」下拉從橫幅移出——它是
               場次設定、場中每一秒都在旁邊等於干擾。改在「結束場次」確認
               彈窗裡一次設定（見 close handler）。data-current-behavior
               暫存目前值供彈窗預選。 -->
          <div class="admin-session-live-actions" data-current-behavior="${state.viewer_end_behavior || "continue"}">
            <a class="admin-ui-action admin-session-display-link" href="#/overlay" title="${ServerI18n.t("dashSessDisplayLinkTitle")}">${ServerI18n.t("dashSessDisplayLink")}</a>
            <button type="button" class="admin-ui-action is-danger admin-session-end-btn" data-sess-action="close">${ServerI18n.t("dashSessEndBtn")}</button>
          </div>
        </div>`;

    }

    // Bind actions (delegate from banner)
    if (!banner.dataset.bound) {
      banner.dataset.bound = "1";
      banner.addEventListener("click", _handleSessionBannerClick);
      banner.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" || e.isComposing || e.keyCode === 229 || !e.target.matches("[data-sess-name]")) return;
        e.preventDefault();
        banner.querySelector('[data-sess-action="open"]')?.click();
      });
    }
  }

  async function _handleSessionBannerClick(e) {
    const btn = e.target.closest("[data-sess-action]");
    if (!btn) return;
    const action = btn.dataset.sessAction;

    if (action === "open") {
      const input = document.querySelector("[data-sess-name]");
      const name = (input ? input.value : "").trim();
      if (!name) { input && input.focus(); window.showToast && window.showToast(ServerI18n.t("dashToastNeedName"), false); return; }
      btn.disabled = true;
      try {
        const r = await window.csrfFetch("/admin/session/open", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
        const data = await r.json();
        if (!r.ok) { window.showToast && window.showToast(data.error || ServerI18n.t("dashToastOpenFailed"), false); return; }
        window.showToast && window.showToast(ServerI18n.t("dashToastSessOpened", { name: name }), true);
        // 領一張新號碼：開場前送出、還在路上的那次輪詢回來時不能把畫面改回去。
        _nextSessionTicket();
        _renderSessionBanner(data.session);
        refreshCockpitOverlay();
        applySessionTiles(Object.assign({ message_count: 0 }, data.session));
      } catch (err) {
        window.showToast && window.showToast(ServerI18n.t("dashToastOpenSessFailed"), false);
      } finally {
        btn.disabled = false;
      }
    } else if (action === "close") {
      const expectedId = _sessionState?.id;
      const cur = btn.closest("[data-current-behavior]")?.dataset.currentBehavior || "continue";
      const opt = (v, zh) => `<option value="${v}"${v === cur ? " selected" : ""}>${zh}</option>`;
      const dialog = window.HudConfirm?.open({
        icon: "■",
        title: ServerI18n.t("dashCloseTitle"),
        subtitle: ServerI18n.t("cfmSubCloseSession"),
        severity: "danger",
        body: `
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")} ${ServerI18n.t("stageCloseNote")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${opt("continue", ServerI18n.t("dashCloseBehaviorContinue"))}
              ${opt("ended_screen", ServerI18n.t("dashCloseBehaviorEnded"))}
              ${opt("reload", ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,
        confirmLabel: ServerI18n.t("dashCloseTitle"),
      });
      const behavior = document.getElementById("sessCloseBehavior");
      if (!await dialog) return;
      btn.disabled = true;
      try {
        const r = await window.csrfFetch("/admin/session/close", {
          method:"POST", headers:{"Content-Type":"application/json"},
          body: JSON.stringify({expected_id:expectedId,viewer_end_behavior:behavior?.value}),
        });
        const data = await r.json();
        if (!r.ok) { window.showToast && window.showToast(data.error || ServerI18n.t("dashToastCloseFailed"), false); return; }
        window.showToast && window.showToast(ServerI18n.t("dashToastSessClosed"), true);
        _nextSessionTicket(); // 同上：收場前送出的輪詢不能把剛結束的場次畫回來
        _renderSessionBanner({ status: "idle", viewer_end_behavior: data.archived && data.archived.viewer_end_behavior || "continue" });
        applySessionTiles(null);
        refreshCockpitOverlay();
      } catch (err) {
        window.showToast && window.showToast(ServerI18n.t("dashToastCloseSessFailed"), false);
      } finally {
        btn.disabled = false;
      }
    }
  }


  async function refreshSessionBanner() {
    try {
      const ticket = _nextSessionTicket();
      const r = await fetch("/admin/session/current", { credentials: "same-origin" });
      if (!r.ok) return;
      const data = await r.json();
      if (!_isLatestSession(ticket)) return; // 有更新的一次在路上，讓它來畫
      _renderSessionBanner(data);
      applySessionTiles(data);
    } catch (_) { /* silent */ }
  }

  function startSessionPolling() {
    if (_sessionPollTimer) return;
    refreshSessionBanner();
    _sessionPollTimer = setInterval(refreshSessionBanner, 10000);
  }

  function stopSessionPolling() {
    _nextSessionTicket();
    clearInterval(_sessionPollTimer);
    clearInterval(_sessionTileTimer);
    _sessionPollTimer = _sessionTileTimer = null;
  }

  // ── 控制台的顯示層卡（設計稿 06 · K1）────────────────────────────
  //
  // /overlay_status 同時回傳播放模式與顯示端數量。只有兩者都就緒才亮綠燈。
  // 字樣由 AdminOverlayControl.statusText / toggleKey 決定，與顯示層頁同一份。
  //
  // 狀態快取在 _cockpitState，畫面一律從它重畫：
  //   · 自己的輪詢（只在卡片看得見時打 API）
  //   · admin-overlay-state 事件（任何入口切換成功、顯示層頁輪詢）——卡片
  //     看不見也照寫，切回 #/live 時已經是新的
  //   · admin-route-applied 進到控制台的那一刻，先用快取畫、再補問一次
  let _cockpitTimer = null;
  let _cockpitState = null;
  // 每次事件更新顯示狀態就 +1。輪詢開始時記下當時的值；回來時若已不同，
  // 代表期間有更新的事件（例如剛按了暫停），輪詢讀到的 mode 是舊的，不採用。
  let _cockpitRev = 0;

  // 頂欄右上的「顯示層 · 開」膠囊。原本它讀的是排版設定（"scroll"），只要
  // 不是 "off" 就顯示「開」——等於永遠開著，按了暫停也不會變。現在跟卡片用
  // 同一份狀態。
  function renderOverlayPill() {
    const pill = document.querySelector("[data-overlay-pill]");
    const st = _cockpitState;
    if (!pill || !st) return;
    const ready = st.live && st.count > 0;
    pill.classList.toggle("is-on", !!ready);
    pill.classList.toggle("is-off", !ready);
    const label = pill.querySelector("[data-overlay-pill-state]");
    if (label) {
      const key = st.live == null ? "uiDisplayUnavailable" : !st.live ? "statePaused"
        : st.count === 0 ? "uiDisplayDisconnected" : "statusOn";
      const text = ServerI18n.t(key);
      label.dataset.i18n = key;
      if (label.textContent !== text) label.textContent = text;
    }
  }

  // 其他頁只有頂欄，進入時也用同一筆資料更新，不再從排版設定猜測播放狀態。
  async function refreshOverlayPill() {
    if (document.querySelector("[data-overlay-pill]")) await refreshDisplayState(false);
  }

  function renderCockpitOverlay() {
    renderOverlayPill();
    const card = document.querySelector("[data-cockpit-overlay]");
    const ctl = window.AdminOverlayControl;
    const st = _cockpitState;
    if (!card || !ctl || !st) return;
    card.classList.toggle("is-on", st.live && st.count > 0);
    // 只在內容真的變了才寫入：每次寫 textContent 都是一次 DOM 變動，路由的
    // MutationObserver 會看到，沒有必要讓每次輪詢都驚動它。
    const setText = (el, text) => { if (el.textContent !== text) el.textContent = text; };
    const status = card.querySelector("[data-cockpit-status]");
    if (status) setText(status, ctl.statusText(st.live, st.count));
    const lost = card.querySelector("[data-cockpit-lost]");
    if (lost) {
      lost.hidden = !st.lost;
      if (st.lost) setText(lost.querySelector("[data-cockpit-lost-text]"), ServerI18n.t("stageLost", { n: st.lost }));
    }
    // data-i18n 一起換，切換語言時才不會跳回舊字。
    const toggle = card.querySelector('[data-cockpit-action="toggle"]');
    if (toggle) {
      toggle.disabled = st.live == null;
      toggle.dataset.i18n = toggle.disabled ? "uiDisplayRetrying" : ctl.toggleKey(st.live);
      setText(toggle, ServerI18n.t(toggle.dataset.i18n));
      toggle.dataset.next = toggle.disabled ? "" : st.live ? "standby" : "live";
    }
  }

  async function refreshCockpitOverlay() {
    const card = document.querySelector("[data-cockpit-overlay]");
    if (!card || card.offsetParent === null) return;
    await refreshDisplayState();
  }

  // 定時刷新才看這個：顯示層頁（admin-broadcast.js）在控制台也會跑，每次拿到
  // 新狀態都發 admin-overlay-state；最近收過就不必自己再抓。操作後的立即刷新
  // 仍然直接呼叫 refreshCockpitOverlay。
  let _overlayEventAt = 0;
  const OVERLAY_EVENT_FRESH_MS = 35000;
  function pollCockpitOverlay() {
    if (Date.now() - _overlayEventAt < OVERLAY_EVENT_FRESH_MS) return;
    refreshCockpitOverlay();
  }

  let _displayRequest = 0;
  async function refreshDisplayState(allowFallback = true) {
    const rev = _cockpitRev;
    const request = ++_displayRequest;
    let count = null;
    let mode;
    try {
      const r = await fetch("/overlay_status", { credentials: "same-origin" });
      if (r.ok) {
        const data = await r.json();
        if (Number.isInteger(data.overlay_count) && data.overlay_count >= 0) count = data.overlay_count;
        mode = data.mode;
      }
    } catch (_) {}
    // 舊版或不完整的回應仍可單獨查詢播放模式。
    if (allowFallback && mode !== "live" && mode !== "standby") {
      try {
        const r = await fetch("/admin/broadcast/status", { credentials: "same-origin" });
        if (r.ok) mode = (await r.json()).mode;
      } catch (_) {}
    }
    if (rev !== _cockpitRev || request !== _displayRequest) return;
    const known = mode === "live" || mode === "standby";
    _cockpitState = {
      live: known ? mode === "live" : _cockpitState?.live ?? null,
      count: known ? count : count ?? _cockpitState?.count ?? null,
      lost: _cockpitState?.lost ?? 0,
    };
    renderCockpitOverlay();
  }

  document.addEventListener("admin-overlay-state", (e) => {
    _overlayEventAt = Date.now();
    const d = (e && e.detail) || {};
    if (d.session && d.session.id !== _sessionState?.id) {
      _nextSessionTicket();
      _renderSessionBanner(d.session);
      refreshSessionBanner();
    }
    _cockpitRev += 1;
    _cockpitState = {
      live: d.live ?? null,
      count: d.count === undefined ? _cockpitState?.count ?? null : d.count,
      lost: d.lost === undefined || d.lost === null ? _cockpitState?.lost ?? 0 : d.lost,
    };
    renderCockpitOverlay();
  });

  // 路由會在晚到的區塊掛載後重套。只有換頁、換面板或切回前景才重啟輪詢。
  let _lastAppliedRoute = null;
  function syncPolling(route) {
    if (route === _lastAppliedRoute) return;
    _lastAppliedRoute = route;
    stopSessionPolling();
    clearInterval(_cockpitTimer);
    _cockpitTimer = null;
    if (!route) return;
    if (route !== "live") {
      if (route !== "overlay") refreshOverlayPill();
      return;
    }
    bindCockpit();
    refreshDashboardKpi();
    if (document.getElementById("admin-session-banner")) startSessionPolling();
    refreshCockpitOverlay();
    _cockpitTimer = setInterval(pollCockpitOverlay, 5000);
  }

  document.addEventListener("admin-panel-rendered", () => syncPolling(null));
  document.addEventListener("admin-route-applied", (e) => {
    syncPolling(document.hidden ? null : e.detail.route);
    if (e.detail.route === "live") renderCockpitOverlay();
  });
  document.addEventListener("visibilitychange", () => {
    const route = document.querySelector(".admin-dash-grid")?.dataset.activeRoute;
    syncPolling(document.hidden ? null : route);
  });

  function bindCockpit() {
    const card = document.querySelector("[data-cockpit-overlay]");
    if (!card || card.dataset.bound) return;
    card.dataset.bound = "1";

    card.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-cockpit-action]");
      if (!btn) return;
      // 與顯示層頁共用同一份動作（admin-broadcast.js）：同名、同確認、同提示
      const action = btn.dataset.cockpitAction;
      if (action === "clear") {
        window.AdminOverlayControl?.clearScreen();
        return;
      }
      if (action === "toggle") {
        await window.AdminOverlayControl?.setDisplay(btn.dataset.next === "live");
        refreshCockpitOverlay();
      }
    });

    const qr = card.parentElement && card.parentElement.querySelector('[data-cockpit-action="idle-qr"]');
    if (qr) qr.addEventListener("click", showJoinQr);
    const poll = card.parentElement && card.parentElement.querySelector('[data-cockpit-action="poll"]');
    if (poll) poll.addEventListener("click", () => { location.hash = "#/polls"; });
  }

  // 入場 QR 原地放大：與系統頁「公開網址 · QR」同一支 /admin/qr/public，
  // 套同一個 .admin-soh-qr 外框，裝進共用的 HudConfirm。
  async function showJoinQr() {
    let data;
    try {
      const r = await fetch("/admin/qr/public", { credentials: "same-origin" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      data = await r.json();
    } catch (_) {
      window.showToast && window.showToast(ServerI18n.t("sohQrFailed"), false);
      return;
    }
    const body = document.createElement("div");
    const box = document.createElement("div");
    box.className = "admin-soh-qr";
    box.innerHTML = data.svg; // server 自己產生的 SVG，內容只有入場網址
    body.appendChild(box);
    if (data.source === "unavailable") {
      // 仍是 localhost（伺服器找不到區網位址）：這張 QR 觀眾掃了連不到。
      const warn = document.createElement("p");
      warn.className = "admin-soh-urlwarn";
      warn.textContent = data.blocked_host
        ? ServerI18n.t("joinUrlNotTrusted", { host: data.blocked_host })
        : ServerI18n.t("joinUrlLocalOnly");
      // 放在 QR 白框外面：白框在任何主題下都是白底，警示色是照主題挑的，
      // 放進去在深色主題下幾乎看不見。
      body.appendChild(warn);
    }
    const copy = await window.HudConfirm?.open({
      icon: "▦",
      titleText: data.url,
      body: body,
      severity: "info",
      confirmLabel: ServerI18n.t("copyBtn"),
      cancelLabel: ServerI18n.t("close"),
      width: 360,
    });
    if (!copy) return;
    window.AdminUtils.copyText(data.url);
  }

  window.AdminDashboard = {
    refreshSidebarBadges: refreshSidebarBadges,
    refreshSessionBanner,
    startSessionPolling,
    stopSessionPolling,
    refreshCockpitOverlay,
    renderCockpitOverlay,
  };
})();
