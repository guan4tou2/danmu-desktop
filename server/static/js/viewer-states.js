/**
 * Viewer · special states (Group B P3, 2026-04-27).
 *
 * Mirrors:
 *   - docs/designs/design-v2/components/admin-batch4.jsx ViewerBanned
 *   - docs/designs/design-v2/components/admin-batch9.jsx ViewerPollThankYou
 *
 * Three full-screen viewer states that overlay the normal /fire page:
 *
 *   1. ViewerBanned — IP/fingerprint blocked, replaces the send form
 *      with a HUD-styled BLOCKED panel + identifier + reason.
 *
 *   2. ViewerPollThankYou — submitted a poll vote, shows confirmation
 *      with recap card + live participation count + 「回到聊天」 button.
 *
 *   3. ViewerRateLimited — /fire returns HTTP 429, show cooldown screen.
 *
 * Triggers:
 *   - URL param `?state=banned` or `?state=thankyou` → preview / demo
 *   - 403 from /fire with error containing "block" or "ban" → ViewerBanned
 *   - Successful fire when poll is active AND text matches option key →
 *     ViewerPollThankYou (wired in main.js after fire 200)
 *   - 429 from /fire → ViewerRateLimited
 *
 * Loaded on the viewer page (/fire) only — admin pages skip via guard.
 */
(function () {
  "use strict";

  const ROOT_ID = "viewer-state-overlay";

  function text(key, vars) {
    return _escape(ServerI18n.t(key, vars));
  }

  // ── ViewerBanned ─────────────────────────────────────────────────

  function _renderBanned(opts) {
    const fp = (opts && opts.fp) || "—";
    const fpShort = fp === "—" ? "—" : (fp.startsWith("fp:") ? fp : "fp:" + fp.slice(0, 8).toUpperCase());
    const reason = (opts && opts.reason) || ServerI18n.t("viewerAskHost");
    const duration = (opts && opts.duration) || ServerI18n.t("viewerAskHost");
    return `
      <div class="viewer-state viewer-state--banned" data-vs-key="banned">
        <h2 class="viewer-state-title">${text("viewerBlockedTitle")}</h2>
        <p class="viewer-state-desc">${text("viewerBlockedNote")}</p>

        <div class="viewer-state-info">
          <div class="row"><span class="k">${text("viewerBlockedId")}</span><span class="v">${_escape(fpShort)}</span></div>
          <div class="row"><span class="k">${text("viewerBlockedReason")}</span><span class="v">${_escape(reason)}</span></div>
          <div class="row"><span class="k">${text("viewerBlockedTime")}</span><span class="v">${_escape(duration)}</span></div>
        </div>

        <div class="viewer-state-tip">
          ${text("viewerBlockedHelp")}
        </div>
      </div>`;
  }

  // ── ViewerPollThankYou ───────────────────────────────────────────

  function _renderThankYou(opts) {
    const question = (opts && opts.question) || "—";
    const choice = (opts && opts.choice) || "—";
    const ts = new Date().toLocaleTimeString((window.ServerI18n && ServerI18n.dateLocale && ServerI18n.dateLocale()) || undefined, { hour12: false });
    const fp = (opts && opts.fp) || "";
    const fpShort = fp ? "fp:" + fp.slice(0, 8) : "";
    const voteId = (opts && opts.voteId) || "";
    return `
      <div class="viewer-state viewer-state--thankyou" data-vs-key="thankyou">

        <h2 class="viewer-state-title viewer-state-title--center">${text("viewerVotedTitle")}</h2>
        <p class="viewer-state-desc viewer-state-desc--center">
          ${text("viewerVoteDone")}
        </p>

        <div class="viewer-state-recap">
          <div class="question">${_escape(question)}</div>
          <div class="choice">
            <span class="check">✓</span>
            <span class="lbl">${_escape(choice)}</span>
            <span class="ts">${ts}</span>
          </div>
        </div>

        <button type="button" class="viewer-state-action" data-vs-action="hide">${text("viewerReturnChat")}</button>
        ${voteId ? `<div class="viewer-state-trace">${text("viewerVoteRef")} ${_escape(voteId)}${fpShort ? text("uiListSep") + _escape(fpShort) : ""}</div>` : ""}
      </div>`;
  }

  // ── ViewerRateLimited ───────────────────────────────────────────

  function _renderRateLimited(opts) {
    const retryAfter = Number((opts && opts.retryAfter) || 0);
    const retryText = retryAfter > 0 ? text("viewerRetrySeconds", { n: retryAfter }) : text("viewerRetryLater");
    return `
      <div class="viewer-state viewer-state--ratelimit" data-vs-key="ratelimit">

        <h2 class="viewer-state-title viewer-state-title--center">${text("viewerTooFast")}</h2>
        <p class="viewer-state-desc viewer-state-desc--center">
          ${retryText}
        </p>

        <button type="button" class="viewer-state-action viewer-state-action--warn" data-vs-action="hide">${text("ok")}</button>
      </div>`;
  }

  function _escape(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ── public API ───────────────────────────────────────────────────

  function _ensureRoot() {
    let root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = ROOT_ID;
      root.className = "viewer-state-root";
      document.body.appendChild(root);
      root.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-vs-action]");
        if (!btn) return;
        if (btn.dataset.vsAction === "hide") _hide();
      });
    }
    return root;
  }

  let previousFocus;
  function _show(state, markup) {
    const root = _ensureRoot();
    if (!document.body.dataset.viewerState) previousFocus = document.activeElement;
    root.innerHTML = markup;
    document.body.dataset.viewerState = state;
    root.scrollTop = 0;
    const title = root.querySelector(".viewer-state-title");
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }

  function _showBanned(opts) { _show("banned", _renderBanned(opts)); }
  function _showThankYou(opts) { _show("thankyou", _renderThankYou(opts)); }
  function _showRateLimited(opts) { _show("ratelimit", _renderRateLimited(opts)); }

  function _hide() {
    const root = document.getElementById(ROOT_ID);
    if (root) root.innerHTML = "";
    // Remove the attribute rather than blanking it. The stylesheet keys off
    // `body[data-viewer-state]` — attribute *presence*, not its value — so
    // setting "" left `.viewer-page-shell { display: none }` in force and the
    // viewer never came back from a thank-you / banned / rate-limit card.
    delete document.body.dataset.viewerState;
    if (previousFocus?.isConnected && previousFocus !== document.body) previousFocus.focus();
    previousFocus = null;
  }

  window.ViewerStates = {
    showBanned: _showBanned,
    showThankYou: _showThankYou,
    showRateLimited: _showRateLimited,
    hide: _hide,
  };

  // ── auto-trigger from URL params (preview / demo) ────────────────

  document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(location.search);
    const state = params.get("state");
    if (state === "banned") {
      _showBanned({
        fp: params.get("fp") || undefined,
        reason: params.get("reason") || undefined,
        duration: params.get("duration") || undefined,
      });
    } else if (state === "thankyou") {
      _showThankYou({
        question: params.get("q") || ServerI18n.t("pollQuestionNo", { n: 1 }),
        choice: params.get("choice") || ServerI18n.t("pollBuilderOptionPlaceholder", { letter: "A" }),
        fp: params.get("fp") || "",
      });
    } else if (state === "ratelimit") {
      _showRateLimited({
        retryAfter: Number(params.get("retry_after") || 0),
      });
    }
  });
})();
