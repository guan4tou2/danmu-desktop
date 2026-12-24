/**
 * Admin · Moderation Queue (P0-4, design v4-r3 2026-05-18 admin-modqueue.jsx).
 *
 * 3-column swimlane Kanban (Pending / Approved / Rejected) for messages
 * flagged with a "review" action. Cards show fp-derived avatar + nick +
 * flagged content + matched rule + severity + auto-reject countdown.
 *
 * Backend contract (server-side WIP):
 *   GET  /admin/modqueue/list    → { pending:[…], approved:[…], rejected:[…], stats:{…} }
 *   POST /admin/modqueue/approve { id }
 *   POST /admin/modqueue/reject  { id, reason? }
 *   POST /admin/modqueue/bulk    { action:"approve"|"reject", severity?, ids? }
 *
 * Until the backend ships a `review` action in filter_engine the list is
 * always empty — page shows the AdminEmpty "modqueue" state ("All Clear").
 */
(function () {
  "use strict";

  const SECTION_ID = "sec-modqueue";
  const LIST_URL = "/admin/modqueue/list";
  const REFRESH_MS = 4000;
  const AUTO_REJECT_DEFAULT_SEC = 30;

  const escapeHtml = (window.AdminUtils && window.AdminUtils.escapeHtml) || function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // ── State ──────────────────────────────────────────────────────────

  const resolving = new Set();
  const _state = {
    pending: [],
    approved: [],
    rejected: [],
    stats: { throughput: 0, avg_review_sec: 0, auto_reject_pct: 0 },
    timer: 0,
    countdownTimer: 0,
    lastUpdated: null,
    readFailed: false,
    autoRejectSec: AUTO_REJECT_DEFAULT_SEC,
  };

  // Severity → accent token
  const SEV_COLOR = {
    high:   "var(--color-danger, #ff4d4f)",
    medium: "var(--color-warning, #fbbf24)",
    low:    "var(--color-text-muted, #94a3b8)",
  };

  // 稿 14「不用全大寫」：以前這裡是 sev.toUpperCase()，畫面上就是 LOW/HIGH，
  // 而且四國語系都吃不到。未知嚴重度退回 low 的字樣，不讓 key 名漏到畫面上。
  const SEV_KEY = { high: "modqueueSevHigh", medium: "modqueueSevMedium", low: "modqueueSevLow" };

  function _fpHue(fp) {
    let h = 0;
    const s = String(fp || "");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) & 0xffff;
    return h % 360;
  }

  function _countdown(msg) {
    const createdAt = msg.created_at_ms ?? msg.created_at * 1000;
    if (!Number.isFinite(createdAt)) return null;
    const elapsed = (Date.now() - createdAt) / 1000;
    const left = Math.max(0, _state.autoRejectSec - elapsed);
    return Math.ceil(left);
  }

  // ── Render ─────────────────────────────────────────────────────────

  function _renderCard(msg, col) {
    const sev = (msg.severity || "low").toLowerCase();
    const sevCol = SEV_COLOR[sev] || SEV_COLOR.low;
    const hue = _fpHue(msg.fp);
    const fpShort = String(msg.fp || "—").slice(0, 8);
    const nick = msg.nick || msg.nickname || ServerI18n.t("audienceAnonymous");
    const initial = (nick || "?").slice(0, 2).toUpperCase();
    const left = (col === "pending") ? _countdown(msg) : null;

    const actionBlock = (col === "pending") ? `
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${escapeHtml(msg.id || "")}">${escapeHtml(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${escapeHtml(msg.id || "")}">${escapeHtml(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>` : "";

    const resolvedStamp = (() => {
      if (col === "approved") {
        return `<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${escapeHtml(window.AdminUtils.joinList([ServerI18n.t("modqueueStampApproved"), msg.resolved_by || "admin", msg.resolved_ago]))}
        </div>`;
      }
      if (col === "rejected") {
        const tail = msg.auto_rejected
          ? escapeHtml(window.AdminUtils.joinList([ServerI18n.t("modqueueStampAutoRejected"), ServerI18n.t("modqueueAutoRejectTimeout", { n: _state.autoRejectSec })]))
          : escapeHtml(window.AdminUtils.joinList([ServerI18n.t("modqueueStampRejected"), msg.resolved_by || "admin", msg.resolved_ago]));
        return `<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${tail}
        </div>`;
      }
      return "";
    })();

    const countdownChip = (col === "pending" && left != null) ? `
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${left}s</span>
      </span>` : "";

    return `
      <div class="admin-mq-card" data-mq-id="${escapeHtml(msg.id || "")}" data-mq-sev="${escapeHtml(sev)}" style="--mq-sev:${sevCol}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${hue})">${escapeHtml(initial)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${escapeHtml(nick)}</div>
            ${msg.fp ? `<div class="admin-mq-card__fp">fp:${escapeHtml(fpShort)}</div>` : ""}
          </div>
          <div class="admin-mq-card__time">${escapeHtml(msg.time || "")}</div>
        </div>
        <div class="admin-mq-card__body">${escapeHtml(msg.content || msg.text || "")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${sevCol}">${escapeHtml(ServerI18n.t(SEV_KEY[sev] || SEV_KEY.low))}</span>
          <span class="admin-mq-card__rule">${escapeHtml(ServerI18n.t("modqueueRuleLabel"))}: ${escapeHtml(msg.rule || msg.matched_rule || "?")}</span>
          ${countdownChip}
        </div>
        ${actionBlock}
        ${resolvedStamp}
      </div>`;
  }

  function _renderColumn(host, msgs, col) {
    if (!host) return;
    const key = JSON.stringify([document.documentElement.lang, _state.autoRejectSec, msgs]);
    if (host._snapshot === key) return;
    host._snapshot = key;
    host.innerHTML = msgs.map((m) => _renderCard(m, col)).join("");
  }

  function tickCountdown() {
    const column = document.querySelector("[data-mq-col-pending]");
    if (!column) return;
    _state.pending.forEach((msg, index) => {
      const seconds = column.children[index]?.querySelector("[data-mq-seconds]");
      if (seconds) {
        const value = _countdown(msg) + "s";
        if (seconds.textContent !== value) seconds.textContent = value;
      }
    });
  }

  function _renderEmpty() {
    const root = document.getElementById(SECTION_ID);
    if (!root) return;
    // 佇列全空：泳道藏、批次鈕停用（2026-07-30 場中審查——工具列仍在，
    // 沒東西可批次時 APPROVE/REJECT ALL 不該可點）。
    root.querySelectorAll("[data-mq-bulk]").forEach((b) => { b.disabled = true; });
    // Hide swimlane, show the All-Clear empty state.
    root.querySelector(".admin-mq__body").hidden = true;
    const emptyHost = root.querySelector("[data-mq-empty]");
    if (emptyHost && window.AdminEmpty && (emptyHost.hidden || !emptyHost.childElementCount)) {
      emptyHost.hidden = false;
      emptyHost.innerHTML = "";
      emptyHost.appendChild(window.AdminEmpty.renderCustom({
        icon: "✓",
        title: ServerI18n.t("modqueueEmptyTitle"),
        desc: ServerI18n.t("modqueueEmptyDesc"),
        accent: "var(--color-ink-success)",
        actionLabel: ServerI18n.t("modqueueEmptyAction"),
        action: function () { location.hash = "#/live"; },
        extra: '<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">' + ServerI18n.t("modqueueEmptyAuditLink") + '</a>',
      }));
    }
  }

  function _render() {
    const root = document.getElementById(SECTION_ID);
    if (!root) return;
    const total = _state.pending.length + _state.approved.length + _state.rejected.length;
    const status = root.querySelector("[data-mq-status]");
    const statusText = _state.readFailed
      ? (_state.lastUpdated ? ServerI18n.t("mqReadStale", { time: _state.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.()) }) : ServerI18n.t("mqReadFailed"))
      : ServerI18n.t(_state.lastUpdated ? "mqQueueHealthy" : "loading");
    if (status.textContent !== statusText) status.textContent = statusText;
    status.classList.toggle("is-stale", _state.readFailed);
    if (total === 0 && (_state.readFailed || !_state.lastUpdated)) {
      if (!_state.lastUpdated) {
        root.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(el => {
          if (el.textContent !== "—") el.textContent = "—";
        });
      }
      root.querySelector("[data-mq-empty]").hidden = true;
      root.querySelector(".admin-mq__body").hidden = true;
      root.querySelectorAll("[data-mq-bulk]").forEach(b => { b.disabled = true; });
      return;
    }

    root.querySelector(".admin-mq__body").hidden = false;
    const emptyHost = root.querySelector("[data-mq-empty]");
    if (emptyHost && total) emptyHost.hidden = true;

    _renderColumn(root.querySelector("[data-mq-col-pending]"),  _state.pending,  "pending");
    _renderColumn(root.querySelector("[data-mq-col-approved]"), _state.approved, "approved");
    _renderColumn(root.querySelector("[data-mq-col-rejected]"), _state.rejected, "rejected");

    const setCnt = (sel, n) => {
      // 同一個計數出現在兩處（工具列 chip ＋ 泳道標頭徽章）——
      // querySelector 只會更新第一個，徽章永遠卡 0（場中實測抓到）。
      // 範圍維持在本 section root，避免撞到其他區塊的同名節點。
      root.querySelectorAll(sel).forEach((el) => { el.textContent = String(n); });
    };
    setCnt("[data-mq-cnt-pending]",  _state.pending.length);
    setCnt("[data-mq-cnt-approved]", _state.approved.length);
    setCnt("[data-mq-cnt-rejected]", _state.rejected.length);

    // 佇列空時停用批次動作（2026-07-30 場中審查）——沒東西可批次，
    // 「APPROVE ALL / REJECT ALL」仍可點是誤導。
    const noPending = _state.readFailed || _state.pending.length === 0;
    setCnt("[data-mq-autoreject]", _state.autoRejectSec + "s");
    root.querySelectorAll("[data-mq-action]").forEach(b => { b.disabled = _state.readFailed || resolving.has(b.dataset.mqId); });
    root.querySelectorAll("[data-mq-bulk]").forEach((b) => { b.disabled = noPending; });

    // Throughput stats
    setCnt("[data-mq-throughput]", _state.stats.throughput.toFixed
      ? _state.stats.throughput.toFixed(1) : _state.stats.throughput);
    setCnt("[data-mq-avg-review]", _state.stats.avg_review_sec.toFixed
      ? _state.stats.avg_review_sec.toFixed(1) : _state.stats.avg_review_sec);
    setCnt("[data-mq-auto-rate]",  Math.round((_state.stats.auto_reject_pct || 0)) + "%");
    if (total === 0) _renderEmpty();
  }

  // ── Network ────────────────────────────────────────────────────────

  let requestSequence = 0;
  let appliedSequence = 0;
  async function _fetch() {
    const seq = ++requestSequence;
    try {
      const r = await fetch(LIST_URL, { credentials: "same-origin" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      if (![j.pending, j.approved, j.rejected].every(Array.isArray)) throw new Error("Invalid queue");
      if (seq < appliedSequence) return;
      _state.version = j.control_version;
      _state.pending = j.pending;
      _state.approved = j.approved;
      _state.rejected = j.rejected;
      _state.lastUpdated = new Date();
      _state.readFailed = false;
      Object.assign(_state.stats, j.stats);
      if (typeof j.auto_reject_sec === "number") _state.autoRejectSec = j.auto_reject_sec;
    } catch (_) {
      if (seq < appliedSequence) return;
      _state.readFailed = true;
    }
    appliedSequence = seq;
    if (!_state.readFailed && _state.timer) window.AdminLiveFeed?.updatePending?.(_state.pending.length);
    _render();
  }

  async function _act(id, action, body) {
    if (!window.csrfFetch) return;
    try {
      const r = await window.csrfFetch("/admin/modqueue/" + action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...(body || {}) }),
      });
      if (r.ok) {
        const approved = (body?.action || action) === "approve";
        const msg = action === "bulk"
          ? ServerI18n.t(approved ? "mqBulkApproved" : "mqBulkRejected", { n: (await r.json()).applied })
          : ServerI18n.t(approved ? "modqueueToastApproved" : "modqueueToastRejected");
        window.showToast?.(msg, true);
        return _fetch();
      } else {
        if (r.status === 409) {
          window.showToast?.(ServerI18n.t("stageChanged"), false);
          return _fetch();
        }
        const j = await r.json().catch(() => ({}));
        window.showToast && window.showToast(ServerI18n.t("modqueueToastActionFailed", { msg: j.error || "" }), false);
      }
    } catch (_) {
      window.showToast && window.showToast(ServerI18n.t("modqueueToastNetworkError"), false);
    }
  }

  // ── Template / wiring ──────────────────────────────────────────────

  function _template() {
    return `
      <div id="${SECTION_ID}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
        <!-- Toolbar: stats chips + bulk + auto-reject config -->
        <div class="admin-mq__toolbar">
          <span class="admin-mq__chip admin-mq__chip--pending">
            <span class="admin-mq__dot admin-mq__dot--amber"></span>
            ${escapeHtml(ServerI18n.t("mqStatePending"))} <span data-mq-cnt-pending>0</span>
          </span>
          <span class="admin-mq__counter admin-mq__counter--ok">
            <span data-mq-cnt-approved>0</span> ${escapeHtml(ServerI18n.t("mqStateApproved"))}
          </span>
          <span class="admin-mq__counter admin-mq__counter--rej">
            <span data-mq-cnt-rejected>0</span> ${escapeHtml(ServerI18n.t("mqStateRejected"))}
          </span>
          <span class="admin-mq__spacer"></span>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--ok" data-mq-bulk="approve-low">${escapeHtml(ServerI18n.t("modqueueBulkApproveConfirm"))}</button>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--rej" data-mq-bulk="reject-high">${escapeHtml(ServerI18n.t("modqueueBulkRejectConfirm"))}</button>
          <div class="admin-mq__autoreject">
            <span class="admin-mq__autoreject-label">${ServerI18n.t("mqStateAutoReject")}</span>
            <span class="admin-mq__autoreject-val" data-mq-autoreject>${AUTO_REJECT_DEFAULT_SEC}s</span>
          </div>
        </div>

        <!-- Swimlane body -->
        <div class="admin-mq__body">
          <div class="admin-mq__col">
            <div class="admin-mq__col-head admin-mq__col-head--pending">
              <span class="admin-mq__col-dot" style="background:var(--color-warning, #fbbf24)"></span>
              <span class="admin-mq__col-title">${ServerI18n.t("mqStatePending")}</span>
              <span class="admin-mq__col-count" data-mq-cnt-pending>0</span>

            </div>
            <div class="admin-mq__col-cards" data-mq-col-pending></div>
          </div>
          <div class="admin-mq__col">
            <div class="admin-mq__col-head admin-mq__col-head--approved">
              <span class="admin-mq__col-dot" style="background:var(--color-success, #86efac)"></span>
              <span class="admin-mq__col-title">${ServerI18n.t("mqStateApproved")}</span>
              <span class="admin-mq__col-count" data-mq-cnt-approved>0</span>
            </div>
            <div class="admin-mq__col-cards" data-mq-col-approved></div>
          </div>
          <div class="admin-mq__col">
            <div class="admin-mq__col-head admin-mq__col-head--rejected">
              <span class="admin-mq__col-dot" style="background:var(--color-danger, #ff4d4f)"></span>
              <span class="admin-mq__col-title">${ServerI18n.t("mqStateRejected")}</span>
              <span class="admin-mq__col-count" data-mq-cnt-rejected>0</span>
            </div>
            <div class="admin-mq__col-cards" data-mq-col-rejected></div>
          </div>
        </div>

        <!-- Empty state mount (toggled when total === 0) -->
        <div class="admin-mq__empty" data-mq-empty hidden></div>

        <!-- Footer: throughput stats -->
        <div class="admin-mq__footer">
          <span>${ServerI18n.t("mqStatThroughput")} <span data-mq-throughput>0</span> ${ServerI18n.t("mqPerMinute")}</span>
          <span>${ServerI18n.t("mqStatAvgReview")} <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`;
  }

  function _bind() {
    const root = document.getElementById(SECTION_ID);
    if (!root) return;
    root.addEventListener("click", async (e) => {
      const a = e.target.closest("[data-mq-action]");
      if (a) {
        const id = a.dataset.mqId;
        const action = a.dataset.mqAction;
        if (_state.readFailed || resolving.has(id)) return;
        resolving.add(id);
        a.parentNode.querySelectorAll("button").forEach(btn => { btn.disabled = true; });
        try { await _act(id, action); }
        finally {
          resolving.delete(id);
          root.querySelectorAll("[data-mq-action]").forEach(btn => {
            if (btn.dataset.mqId === id) btn.disabled = _state.readFailed;
          });
        }
        return;
      }
      const b = e.target.closest("[data-mq-bulk]");
      if (b) {
        const expected_version = _state.version ?? null;
        const kind = b.dataset.mqBulk;
        const approving = kind === "approve-low";
        const ok = await window.HudConfirm?.open({
          icon: approving ? "✓" : "⊘",
          title: approving ? ServerI18n.t("modqueueBulkApproveTitle") : ServerI18n.t("modqueueBulkRejectTitle"),
          subtitle: ServerI18n.t("cfmSubBulkModeration"),
          severity: approving ? "warn" : "danger",
          body: approving
            ? ServerI18n.t("modqueueBulkApproveBody")
            : ServerI18n.t("modqueueBulkRejectBody"),
          confirmLabel: approving ? ServerI18n.t("modqueueBulkApproveConfirm") : ServerI18n.t("modqueueBulkRejectConfirm"),
        });
        if (!ok || _state.readFailed) return;
        const action = kind.startsWith("approve") ? "approve" : "reject";
        const severity = kind.endsWith("low") ? "low" : "high";
        _act(null, "bulk", { action, severity, expected_version });
      }
    });
  }

  function _syncVisibility() {
    const shell = document.querySelector(".admin-dash-grid");
    const page = document.getElementById(SECTION_ID);
    if (!page) return;
    // IA v5: admin.js router writes the resolved route to
    // `shell.dataset.activeRoute` and the active tab leaf to
    // `shell.dataset.activeLeaf`. `#/modqueue` aliases to
    // moderation/queue, so prefer those dataset fields. Fall back to
    // parsing the raw hash for early-paint and legacy paths.
    const parts = (location.hash || "").replace("#/", "").split("/");
    const route = shell?.dataset.activeRoute || parts[0] || "";
    const tab = shell?.dataset.activeLeaf || parts[1] || "";
    const visible = route === "modqueue"
      || (route === "moderation" && (tab === "queue" || tab === "" || tab === "moderation"));
    page.style.display = visible ? "" : "none";
    if (visible && !document.hidden) {
      // Fetch only on the invisible→visible transition, never on every call.
      // `_syncVisibility` runs from a MutationObserver watching the whole
      // body, and `_fetch` re-renders the queue — so an unconditional fetch
      // here feeds itself: fetch → render → DOM mutation → observer →
      // fetch. Measured 286 requests to /admin/modqueue/list in 1.2s on
      // #/moderation before this guard (server answered 429s). The polling
      // interval below is what keeps the queue fresh after the first load.
      if (!_state.timer) {
        _fetch();
        _state.timer = setInterval(() => (document.hidden ? undefined : _fetch()), REFRESH_MS);  // 背景分頁跳過
      }
      if (!_state.countdownTimer) _state.countdownTimer = setInterval(tickCountdown, 1000);
    } else {
      if (_state.timer) { clearInterval(_state.timer); _state.timer = 0; }
      if (_state.countdownTimer) { clearInterval(_state.countdownTimer); _state.countdownTimer = 0; }
    }
  }

  function init() {
    // brief 0518-v3 #2 (2026-05-18): modqueue lives under the moderation
    // group as a tab, so the section belongs in moderation-grid, not the
    // legacy settings-grid. Falls back to settings-grid for the bootstrap
    // window where moderation-grid isn't mounted yet.
    const grid = document.getElementById("moderation-grid")
      || document.getElementById("settings-grid");
    if (!grid || document.getElementById(SECTION_ID)) return;
    grid.insertAdjacentHTML("beforeend", _template());
    _bind();
    _render();
    _syncVisibility();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.DANMU_CONFIG?.session?.logged_in) return;
    const observer = new MutationObserver(function () {
      const grid = document.getElementById("moderation-grid")
        || document.getElementById("settings-grid");
      if (grid && !document.getElementById(SECTION_ID)) {
        init();
      }
      _syncVisibility();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("hashchange", _syncVisibility);
    document.addEventListener("visibilitychange", _syncVisibility);
    document.addEventListener("admin-panel-rendered", () => {
      init();
      _syncVisibility();
    });
    init();
  });
})();
