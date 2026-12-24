/**
 * Admin · 顯示層頁 (#/overlay) 的上半部：暫停／繼續顯示、清空畫面、所屬場次。
 *
 * 模組檔名沿用 `admin-broadcast.js`（歷史名稱）。後端是真相來源
 * （services/broadcast.py · routes/admin/broadcast.py）：只有 live／standby
 * 兩態，standby 期間 /fire 一律排隊、回到 live 時排空——有沒有場次都一樣，
 * 所以前端也只有一顆「暫停顯示 ↔ 繼續顯示」。
 *
 * 「顯示開／暫停」與「有幾個顯示端連著」是兩件事：前者看 broadcast mode，
 * 後者看 overlay_count。兩者一起寫在同一行狀態裡（statusText），控制台的
 * 顯示層卡用同一個函式，兩頁永遠說同一句話。
 *
 * 場中動作 `setDisplay` / `toggleDisplay` / `clearScreen` 也掛在
 * window.AdminOverlayControl。控制台、⌘K、快速鍵都走這一份：同一個動作
 * 全站一個名字、一種確認行為、一種可用條件。狀態變化以 `admin-overlay-state`
 * 事件廣播。
 *
 * 場次數字（已進行／訊息／觀眾裝置）只在控制台出現——這裡不重複。
 *
 * 頁面 id 刻意不用 `sec-` 前綴，可見性由本模組依 activeLeaf 自己管。
 * 彈幕外觀（admin-display.js）排在本頁之後，預設收合。
 */
(function () {
  "use strict";

  const PAGE_ID = "admin-broadcast-v2-page";
  const STATUS_URL = "/admin/broadcast/status";
  const TOGGLE_URL = "/admin/broadcast/toggle";

  // Local cache of last server state — updated via poll every 5 s.
  let _serverState = { mode: null };
  let _modeRevision = 0;
  // Session state (broadcast/status embeds the session field)
  let _sessionState = null;
  let updateStage, events;
  let _overlayCount; // undefined 還沒查過，null 代表查不到

  // 新版一次取得播放模式、場次與連線數。舊版缺連線數時另查，不阻塞快速鍵。
  async function fetchStatus() {
    const rev = ++_modeRevision;
    try {
      const r = await fetch(STATUS_URL, { credentials: "same-origin" });
      if (!r.ok) return false;
      const data = await r.json();
      if (rev !== _modeRevision || !["live", "standby"].includes(data.mode)) return false;
      _sessionState = data.session || null;
      _serverState = data;
      updateStage?.(data);
      if (Number.isInteger(data.overlay_count) && data.overlay_count >= 0) {
        _overlayCount = data.overlay_count;
      } else {
        fetchLegacyCount(rev);
      }
      publish();
      renderTick();
      return true;
    } catch (_) { return false; }
  }

  async function fetchLegacyCount(rev) {
    let count = null;
    try {
      const r = await fetch("/overlay_status", { credentials: "same-origin" });
      if (r.ok) {
        const n = (await r.json()).overlay_count;
        if (Number.isInteger(n) && n >= 0) count = n;
      }
    } catch (_) {}
    if (rev !== _modeRevision) return;
    _overlayCount = count;
    publish();
    renderTick();
  }

  // 顯示狀態只有這一個來源：每次得知新狀態就廣播出去，控制台的顯示層卡
  // 不論當下看不看得見都照著更新，切回 #/live 時不必等輪詢。
  function publish() {
    document.dispatchEvent(new CustomEvent("admin-overlay-state", {
      detail: {
        session:_sessionState, live: _serverState.mode == null ? null : _serverState.mode === "live", count: _overlayCount,
        // 最近一分鐘因畫面太滿沒上螢幕的則數；控制台的顯示層卡也要提醒主持人。
        lost: _serverState.stage?.pending?.lost ?? null,
      },
    }));
  }

  async function postToggle(nextMode, extra) {
    try {
      const r = await window.csrfFetch(TOGGLE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: nextMode, ...extra }),
      });
      if (!r.ok) {
        if (r.status === 409) { window.showToast?.(ServerI18n.t("stageChanged"), false); return false; }
        const body = await r.json().catch(() => ({}));
        throw new Error(body && body.error ? body.error : `HTTP ${r.status}`);
      }
      _serverState = { ..._serverState, ...await r.json(), stopped:false };
      updateStage?.(_serverState);
      _modeRevision += 1;
      publish();
      return true;
    } catch (e) {
      console.warn("[admin-broadcast] toggle failed:", e);
      window.showToast && window.showToast(ServerI18n.t("broadcastToastToggleFailed", { msg: (e && e.message) || "" }), false);
      return false;
    }
  }

  // ---- 本頁與控制台共用 -------------------------------------------------

  // 開關開啟不代表已經有螢幕連線。連線數未知時也不能說是零台。
  function statusText(live, count) {
    const mode = live == null ? "uiDisplayUnknown" : !live ? "uiDisplayOff"
      : count > 0 ? "uiDisplayOn" : "uiDisplayEnabled";
    const devices = count == null ? ServerI18n.t("uiDisplayCountUnknown")
      : count === 0 ? ServerI18n.t("uiDisplayNoClients")
      : ServerI18n.t("setupWizardReadyDisplayOk", { n: count });
    return window.AdminUtils.joinList([ServerI18n.t(mode), devices]);
  }

  // 主動作的字樣只有這一處決定。
  function toggleKey(live) {
    return live ? "broadcastBigPause" : "broadcastBigResume";
  }

  // 暫停是可逆的（訊息排隊、繼續時播出），所以不彈確認。
  async function setDisplay(live) {
    const expected = live ? "standby" : "live";
    if (!await fetchStatus() || _serverState.mode !== expected || _serverState.stage?.rehearsing) {
      window.showToast?.(ServerI18n.t("stageFailed"), false);
      return false;
    }
    const extra = { expected, expected_version: _serverState.control_version };
    const wasStopped = !!_serverState.stopped;
    const waiting = _serverState.queue_size + (_serverState.stage?.pending?.count || 0);
    if (live && (waiting || _serverState.stopped)) {
      const choice = document.createElement("select");
      choice.className = "admin-ui-select";
      choice.setAttribute("aria-label",ServerI18n.t("stageWaiting"));
      choice.add(new Option(window.AdminUtils.joinList([ServerI18n.t("stageKeep"), waiting]),"play"));
      choice.add(new Option(ServerI18n.t("stageDiscard"),"discard"));
      if (!await window.HudConfirm?.open({
        titleText:ServerI18n.t("stageResume"), body:waiting ? choice : ServerI18n.t("stageStopped"),
        confirmLabel:ServerI18n.t("stageResume"),
      })) return false;
      extra.discard = choice.value === "discard";
      // A regular pause confirmation must never release an emergency stop.
      extra.resume = wasStopped;
    }
    const ok = await postToggle(live ? "live" : "standby",extra);
    if (!ok) await fetchStatus();
    if (ok && window.showToast) {
      window.showToast(ServerI18n.t(live ? "broadcastToastResumed" : "broadcastToastPaused"), true);
    }
    renderTick();
    return ok;
  }

  // 不知道目前狀態的入口（快速鍵）：先問一次後端，再走同一條路。
  async function toggleDisplay() {
    if (!await fetchStatus()) {
      window.showToast?.(ServerI18n.t("uiDisplayUnknown"), false);
      return false;
    }
    return setDisplay(_serverState.mode !== "live");
  }

  // 清空不可復原：danger 確認框，預設焦點在「取消」。永遠可按——
  // 「先暫停再清空」是緊急流程，停用只會讓主持人不知道為什麼按不下去。
  async function clearScreen() {
    if (!_serverState.control_version && !await fetchStatus()) {
      window.showToast?.(ServerI18n.t("stageFailed"), false);
      return;
    }
    const expected_version = _serverState.control_version ?? null;
    const ok = await window.HudConfirm?.open({
      icon: "⌫",
      title: ServerI18n.t("broadcastClearModalTitle"),
      subtitle: ServerI18n.t("cfmSubClearScreen"),
      severity: "danger",
      body: ServerI18n.t("broadcastClearModalBody"),
      confirmLabel: ServerI18n.t("broadcastClearScreenBtn"),
    });
    if (!ok) return;
    try {
      const r = await window.csrfFetch("/admin/overlay/clear", {
        method: "POST", headers: {"Content-Type":"application/json"},
        body: JSON.stringify({expected_version}),
      });
      if (r.status === 409) {
        window.showToast?.(ServerI18n.t("stageChanged"), false);
        await fetchStatus();
        return;
      }
      if (r.ok) window.showToast && showToast(ServerI18n.t("broadcastToastCleared"), true);
      else window.showToast && showToast(ServerI18n.t("broadcastToastClearFailedHttp", { status: r.status }), false);
    } catch (_) {
      window.showToast && showToast(ServerI18n.t("broadcastToastClearFailed"), false);
    }
  }

  window.AdminOverlayControl = { setDisplay, toggleDisplay, clearScreen, statusText, toggleKey };

  // ---- page --------------------------------------------------------------

  function pageTemplate() {
    const t = (k) => ServerI18n.t(k);
    return `
      <div id="${PAGE_ID}" class="admin-broadcast-page hud-page-stack lg:col-span-2" data-bc-state="unknown">
        <div class="admin-bc-v4__body">
          <div class="stage-console">
            <div class="stage-readout">
              <div class="admin-bc-v5__status-row" role="status" aria-live="polite">
                <span class="admin-bc-v4__statedot" data-bc-statedot></span>
                <span class="admin-bc-v5__status-label" data-bc-statelabel>—</span>
              </div>
              <span data-pressure></span>
            </div>
            <button type="button" class="admin-ui-action is-primary admin-bc-v4__big" data-bc-big
                    disabled data-i18n="loading">${t("loading")}</button>
          </div>
          <p class="admin-bc-v5__lost" data-bc-lost role="status" hidden>
            <span data-bc-lost-text></span>
            <a class="admin-bc-v5__session-link" href="#/moderation/ratelimit"
               data-i18n="stageLostAdjust">${t("stageLostAdjust")}</a>
          </p>
          ${window.AdminStage?.template() || ""}
          <div class="admin-bc-v5__session-ctx" data-bc-session-ctx hidden>
            <div class="admin-bc-v5__session-row">
              <span class="admin-bc-v5__session-id" data-bc-session-id>—</span>
              <span class="admin-bc-v5__spacer"></span>
              <a class="admin-bc-v5__session-link" href="#/history/sessions"
                 data-i18n="broadcastManageSessionsLink">${t("broadcastManageSessionsLink")}</a>
            </div>
          </div>
        </div>
      </div>`;
  }

  let _statusTimer = 0;
  let _polling = false;
  let _lastStatusAt = 0;
  // SSE 連著時狀態一變就會推 refresh，5 秒輪詢只剩保底：30 秒內抓過就跳過。
  const SSE_FALLBACK_MS = 30000;
  function pollTick() {
    const sseOpen = events && window.EventSource && events.readyState === window.EventSource.OPEN;
    if (sseOpen && Date.now() - _lastStatusAt < SSE_FALLBACK_MS) return;
    pollStatus();
  }
  async function pollStatus() {
    if (_polling) return;
    _polling = true;
    _lastStatusAt = Date.now();
    try {
      if (!await fetchStatus() && _serverState.mode == null) {
        _overlayCount = null;
        renderTick();
      }
    } finally {
      _polling = false;
    }
  }

  // 語言切換會重新套用路由，由 syncVisibility 同步更新動態文字。
  function renderTick() {
    const page = document.getElementById(PAGE_ID);
    if (!page) return;
    const isLive = _serverState.mode == null ? null : _serverState.mode === "live";
    const state = isLive && _overlayCount > 0 ? "live" : isLive === false ? "standby" : "unavailable";
    const setText = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };

    page.dataset.bcState = state;
    const stateDot = page.querySelector("[data-bc-statedot]");
    if (stateDot) stateDot.dataset.state = state;
    const stateLabel = page.querySelector("[data-bc-statelabel]");
    if (stateLabel) {
      setText(stateLabel, statusText(isLive, _overlayCount));
      stateLabel.dataset.state = state;
    }

    const big = page.querySelector("[data-bc-big]");
    if (big) {
      big.disabled = isLive == null || !!_serverState.stage?.rehearsing;
      big.dataset.i18n = big.disabled ? (_overlayCount === undefined ? "loading" : "uiDisplayRetrying") : toggleKey(isLive);
      if (_serverState.stage?.rehearsing) big.dataset.i18n = "stageRehearsal";
      if (_serverState.stopped) big.dataset.i18n = "stageResume";
      setText(big, ServerI18n.t(big.dataset.i18n));
    }

    // Session the display belongs to — hidden when no session exists.
    const sess = _sessionState || {};
    const hasSession = !!(sess.id || sess.name);
    const sessCtx = page.querySelector("[data-bc-session-ctx]");
    if (sessCtx) sessCtx.hidden = !hasSession;
    if (hasSession) setText(page.querySelector("[data-bc-session-id]"), String(sess.name || sess.id));
  }

  function bind() {
    const page = document.getElementById(PAGE_ID);
    if (!page) return;
    updateStage = window.AdminStage?.bind(page.querySelector("#stage-tools"),fetchStatus);
    page.querySelector("[data-bc-big]")?.addEventListener("click", () => setDisplay(_serverState.mode !== "live"));
    page.querySelector("[data-bc-clear]")?.addEventListener("click", clearScreen);
  }

  function syncVisibility() {
    const page = document.getElementById(PAGE_ID);
    const route = document.querySelector(".admin-dash-grid")?.dataset.activeLeaf;
    const visible = route === "overlay" || route === "broadcast";
    if (!document.hidden && page && (visible || route === "live")) {
      if (!events && window.EventSource) {
        events = new EventSource("/admin/broadcast/events");
        events.onmessage = pollStatus;
      }
    } else if (events) { events.close(); events = null; }
    if (page) page.style.display = visible ? "" : "none";
    if ((!visible && route !== "live") || !page || document.hidden) {
      clearInterval(_statusTimer);
      _statusTimer = 0;
      return;
    }
    renderTick();
    if (_statusTimer) return;
    pollStatus();
    _statusTimer = setInterval(pollTick, 5000);
  }

  function inject() {
    const grid = document.getElementById("settings-grid");
    if (!grid || document.getElementById(PAGE_ID)) return;
    // afterbegin：主動作要在首屏頂端，排在同一條路由的彈幕外觀之前。
    grid.insertAdjacentHTML("afterbegin", pageTemplate());
    bind();
    syncVisibility();
  }

  function boot() {
    if (!window.DANMU_CONFIG?.session?.logged_in) return;
    document.addEventListener("admin-panel-rendered", inject);
    document.addEventListener("admin-route-applied", syncVisibility);
    document.addEventListener("visibilitychange", syncVisibility);
    inject();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
