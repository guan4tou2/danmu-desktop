/**
 * Admin · Extensions Catalog (整合)
 *
 * v5.2 Sprint 1. Single page replacing the previous .env-only Slido setup.
 * Fire Token row (shared) and one card per integration:
 *   - Slido   — browser extension (token display + copy + regen + revoke)
 *   - OBS     — downloadable OBS Python script: hotkeys send preset messages
 *   - Discord — downloadable bridge: moderator-approved channel messages
 *   - Link    — viewer link that fills in a nickname and colour
 * The two scripts live in static/extensions/ (tests/test_extension_scripts.py).
 *
 * Status light per card driven by GET /admin/integrations/sources/recent —
 * lights up when the matching source label has fired in the last 5 minutes.
 *
 * Per Design Reply 2026-04-27: Fire Token (single shared bearer for /fire)
 * stays separate from the API Tokens lane (per-integration ACL, deferred).
 */
(function () {
  "use strict";

  const PAGE_ID = "sec-extensions-overview";
  const escapeHtml = window.AdminUtils.escapeHtml;
  const SOURCE_REFRESH_MS = 15000;

  const EXTENSIONS = [
    {
      id: "slido",
      nameKey: "extSlidoName",
      // Filled from /admin/integrations/slido/status (read from the zip the
      // server actually serves), so label and download can never disagree.
      version: "—",
      // D-4：頂層常數，模組 parse 時 ServerI18n 尚未 init——存 key，
      // 渲染時（_cardHtml）才 t()。
      descKey: "extSlidoDesc",
      sourceMatch: "slido",
      install: {
        steps: [
          { kind: "download", labelKey: "extSlidoStepDownload" },
          { kind: "config",   labelKey: "extSlidoStepConfig", showOrigin: true },
        ],
      },
      hasLiveStatus: true,
    },
    {
      id: "obs",
      nameKey: "extObsName",
      descKey: "extObsDesc",
      sourceMatch: "obs",
      install: {
        steps: [
          { kind: "download", labelKey: "extObsStepDownload", href: "/static/extensions/danmu_obs_hotkeys.py" },
          { kind: "text",     labelKey: "extObsStepAdd" },
          { kind: "config",   labelKey: "extObsStepConfig", showOrigin: true },
          { kind: "text",     labelKey: "extObsStepHotkeys" },
        ],
      },
    },
    {
      id: "discord",
      nameKey: "extDiscordName",
      descKey: "extDiscordDesc",
      sourceMatch: "discord",
      install: {
        steps: [
          { kind: "download", labelKey: "extDiscordStepDownload", href: "/static/extensions/danmu_discord_bridge.py" },
          { kind: "text",     labelKey: "extDiscordStepBot" },
          { kind: "command",  labelKey: "extDiscordStepRun", command: _discordCommand },
          { kind: "text",     labelKey: "extDiscordStepApprove" },
        ],
      },
    },
    {
      id: "link",
      nameKey: "extLinkName",
      descKey: "extLinkDesc",
      hasLinkBuilder: true,
    },
  ];

  function _discordCommand(origin) {
    return 'pip install "discord.py>=2.3"\n' +
      "DISCORD_BOT_TOKEN=… DANMU_FIRE_TOKEN=… python danmu_discord_bridge.py --server " +
      origin + " --channel CHANNEL_ID";
  }

  let _state = {
    fireToken: null,        // {enabled, prefix, has_token, rotated_at}
    plainToken: null,       // raw token, only set right after regenerate
    sources: [],            // [{source, last_seen, count}]
    sourcesTimer: 0,
    slidoStatus: null,      // {report, stale, token_rejected, extension} from /admin/integrations/slido/status
    joinUrl: null,          // viewer join URL from /admin/qr/public (link card)
  };

  const SLIDO_ERRORS = [
    "rate_limited", "screen_full", "no_overlay", "rejected", "captcha_required",
    "token_invalid", "feed_unrecognized", "tracking_full", "server_unreachable",
  ];

  // One line, three looks: waiting (muted), receiving (green), error (red).
  // Pure so the jest suite can pin every state without a server.
  function slidoStatusView(status) {
    const report = status && !status.stale ? status.report : null;
    // A heartbeat with a revoked / wrong token can't report itself; the
    // server remembers the rejection so the card does not just say
    // "waiting". Anyone can trigger that, so a fresh valid report wins.
    if (!report && status && status.token_rejected) {
      return { tone: "is-error", text: ServerI18n.t("extSlidoErr_token_invalid") };
    }
    if (!report) return { tone: "", text: ServerI18n.t("extSlidoStatusNone") };
    if (report.state === "error") {
      const code = SLIDO_ERRORS.includes(report.error) ? report.error : "rejected";
      return { tone: "is-error", text: ServerI18n.t("extSlidoErr_" + code) };
    }
    return {
      tone: "is-live",
      text: ServerI18n.t("extSlidoStatusWatching", {
        sent: report.sent || 0,
        queued: report.queued || 0,
        held: report.held || 0,
        blocked: report.blocked || 0,
        skipped: report.late_skipped || 0,
      }),
    };
  }

  function buildSection() {
    return `
      <div id="${PAGE_ID}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${_tokenCardHtml()}
          ${EXTENSIONS.map(_cardHtml).join("")}
        </div>
      </div>`;
  }

  function _stepHtml(s) {
    const label = escapeHtml(ServerI18n.t(s.labelKey));
    if (s.kind === "download" && s.href) {
      return `<li><a class="admin-ext-step-link" href="${escapeHtml(s.href)}" download>${label}</a></li>`;
    }
    if (s.kind === "download") {
      // Hidden until the server says which zip it has: never show a link
      // that would 404.
      return `<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${label}</a></li>`;
    }
    if (s.kind === "command") {
      return `<li>${label}<pre class="admin-ext-step-code admin-ext-step-cmd">${escapeHtml(s.command(window.location.origin))}</pre></li>`;
    }
    const origin = s.showOrigin
      ? ` <code class="admin-ext-step-code">${escapeHtml(window.location.origin)}</code>`
      : "";
    return `<li>${label}${origin}</li>`;
  }

  function _linkBuilderHtml() {
    return `
        <div class="admin-ext-install admin-ext-link" data-ext-link>
          <div class="admin-ext-link-fields">
            <label class="admin-ext-link-field">
              <span>${escapeHtml(ServerI18n.t("extLinkNick"))}</span>
              <input type="text" class="admin-ui-input" data-ext-link-nick maxlength="12"
                autocomplete="off" spellcheck="false" />
            </label>
            <label class="admin-ext-link-field">
              <input type="checkbox" class="admin-ui-checkbox" data-ext-link-use-color />
              <span>${escapeHtml(ServerI18n.t("extLinkColor"))}</span>
              <input type="color" class="admin-ext-link-color" data-ext-link-color value="#ffd700"
                aria-label="${escapeHtml(ServerI18n.t("extLinkColor"))}" disabled />
            </label>
          </div>
          <code class="admin-ext-step-code" data-ext-link-url></code>
          <p class="admin-ext-link-warn" data-ext-link-warn hidden></p>
          <div class="admin-ext-token-row">
            <button type="button" class="admin-ui-action admin-ext-token-action" data-ext-link-copy>${escapeHtml(ServerI18n.t("extLinkCopy"))}</button>
          </div>
        </div>`;
  }

  // Shared by Slido, OBS and Discord, so it is its own row above the cards.
  function _tokenCardHtml() {
    return `
      <article class="admin-ext-card is-ready admin-ext-token-card" data-ext="firetoken">
        <div class="admin-ext-head">
          <div class="admin-ext-title">
            <div class="name">Fire Token</div>
          </div>
          <a href="#/system/firetoken" class="admin-ext-token-deeplink">${ServerI18n.t("extTokenDeepLink")}</a>
        </div>
        <p class="admin-ext-desc">${escapeHtml(ServerI18n.t("extTokenCardDesc"))}</p>
        <div class="admin-ext-token" data-ext-token>
          <div class="admin-ext-token-row">
            <code class="admin-ext-token-code" data-fire-token-display>${ServerI18n.t("firetokenTokenUnsetPlaceholder")}</code>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="copy" disabled>${ServerI18n.t("extTokenCopyBtn")}</button>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="regen">${ServerI18n.t("firetokenGenerateBtn")}</button>
            <button type="button" class="admin-ui-action is-danger admin-ext-token-action" data-fire-token-action="revoke" disabled>${ServerI18n.t("firetokenRevokeBtn")}</button>
          </div>
        </div>
      </article>`;
  }

  function _cardHtml(ext) {
    const installSection = ext.install
      ? `<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${ext.install.steps.map(_stepHtml).join("")}
          </ol>
        </div>`
      : "";
    // Status dot only for integrations that send through /fire with the token.
    const dot = ext.sourceMatch
      ? `<span class="admin-ext-status-dot is-cold" data-ext-dot></span>`
      : "";
    return `
      <article class="admin-ext-card is-ready" data-ext="${ext.id}">
        <div class="admin-ext-head">
          ${dot}
          <div class="admin-ext-title">
            <div class="name">${escapeHtml(ServerI18n.t(ext.nameKey))}</div>
            ${ext.version ? `<span class="meta" data-ext-version>${escapeHtml(ext.version)}</span>` : ""}
          </div>
        </div>
        <p class="admin-ext-desc">${escapeHtml(ServerI18n.t(ext.descKey))}</p>
        ${ext.hasLiveStatus
          ? `<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${escapeHtml(ServerI18n.t("extSlidoStatusNone"))}</p>`
          : ""}
        ${installSection}
        ${ext.hasLinkBuilder ? _linkBuilderHtml() : ""}
      </article>`;
  }

  // ── prefilled viewer link ──────────────────────────────────────────

  // Pure so jest can pin it. base: the viewer join URL ("https://host/").
  function buildViewerLink(base, nick, color) {
    const url = new URL(base || window.location.origin + "/");
    const name = String(nick || "").trim().slice(0, 12);
    if (name) url.searchParams.set("nick", name);
    const hex = String(color || "").replace(/^#/, "");
    if (/^[0-9a-fA-F]{6}$/.test(hex)) url.searchParams.set("color", hex.toLowerCase());
    return url.toString();
  }

  function _renderLink() {
    const box = document.querySelector("[data-ext-link]");
    if (!box) return;
    const useColor = box.querySelector("[data-ext-link-use-color]");
    const colorEl = box.querySelector("[data-ext-link-color]");
    colorEl.disabled = !useColor.checked;
    const join = _state.joinUrl;
    const link = buildViewerLink(
      join && join.url,
      box.querySelector("[data-ext-link-nick]").value,
      useColor.checked ? colorEl.value : "",
    );
    box.querySelector("[data-ext-link-url]").textContent = link;
    const warn = box.querySelector("[data-ext-link-warn]");
    const local = join && join.source === "unavailable";
    warn.hidden = !local;
    if (local) {
      warn.textContent = join.blocked_host
        ? ServerI18n.t("joinUrlNotTrusted", { host: join.blocked_host })
        : ServerI18n.t("joinUrlLocalOnly");
    }
  }

  async function _fetchJoinUrl() {
    try {
      const r = await fetch("/admin/qr/public", { credentials: "same-origin" });
      if (!r.ok) return;
      const data = await r.json();
      _state.joinUrl = { url: data.url, source: data.source, blocked_host: data.blocked_host };
    } catch (_) { /* keep this page's own origin */ }
    _renderLink();
  }

  // ── data fetch ─────────────────────────────────────────────────────

  async function _fetchTokenState() {
    try {
      const r = await fetch("/admin/integrations/fire-token", { credentials: "same-origin" });
      if (!r.ok) return;
      _state.fireToken = await r.json();
      _renderToken();
    } catch (_) { /* silent */ }
  }

  async function _fetchSources() {
    try {
      const r = await fetch("/admin/integrations/sources/recent", { credentials: "same-origin" });
      if (!r.ok) return;
      const data = await r.json();
      _state.sources = Array.isArray(data.sources) ? data.sources : [];
      _renderSourceLights();
    } catch (_) { /* silent */ }
  }

  async function _fetchSlidoStatus() {
    try {
      const r = await fetch("/admin/integrations/slido/status", { credentials: "same-origin" });
      if (!r.ok) return;
      _state.slidoStatus = await r.json();
      _renderSlidoStatus();
    } catch (_) { /* silent — the line keeps its last known value */ }
  }

  function _refresh() {
    _fetchSources();
    _fetchSlidoStatus();
  }

  async function _regenerateToken() {
    const ok = await window.HudConfirm?.open({
      icon: "⟳",
      title: ServerI18n.t("firetokenRegenModalTitle"),
      subtitle: ServerI18n.t("cfmSubRotateToken"),
      severity: "warn",
      defaultFocus: "cancel",
      body: ServerI18n.t("firetokenRegenModalBody"),
      confirmLabel: ServerI18n.t("firetokenRegenModalConfirm"),
    });
    if (!ok) return;
    try {
      const r = await window.csrfFetch("/admin/integrations/fire-token/regenerate", { method: "POST" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const data = await r.json();
      _state.fireToken = {
        enabled: data.enabled,
        prefix: data.prefix,
        has_token: true,
        rotated_at: data.rotated_at,
      };
      _state.plainToken = data.token;
      _renderToken();
      window.AdminUtils.copyText(data.token, ServerI18n.t("extToastTokenGenerated"));
    } catch (e) {
      console.warn("[ext] regen failed:", e);
      window.showToast && window.showToast(ServerI18n.t("firetokenToastGenerateFailed"), false);
    }
  }

  async function _revokeToken() {
    const ok = await window.HudConfirm?.open({
      icon: "⊘",
      title: ServerI18n.t("firetokenRevokeModalTitle"),
      subtitle: ServerI18n.t("cfmSubRevokeToken"),
      severity: "danger",
      body: ServerI18n.t("firetokenRevokeModalBody"),
      confirmLabel: ServerI18n.t("firetokenRevokeBtn"),
    });
    if (!ok) return;
    try {
      const r = await window.csrfFetch("/admin/integrations/fire-token/revoke", { method: "POST" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      _state.fireToken = await r.json();
      _state.plainToken = null;
      _renderToken();
      window.showToast && window.showToast(ServerI18n.t("extToastTokenRevoked"), true);
    } catch (e) {
      console.warn("[ext] revoke failed:", e);
      window.showToast && window.showToast(ServerI18n.t("firetokenToastRevokeFailed"), false);
    }
  }


  // ── render ─────────────────────────────────────────────────────────

  function _renderToken() {
    const display = document.querySelector("[data-fire-token-display]");
    const copyBtn = document.querySelector('[data-fire-token-action="copy"]');
    const regenBtn = document.querySelector('[data-fire-token-action="regen"]');
    const revokeBtn = document.querySelector('[data-fire-token-action="revoke"]');
    if (!display) return;
    const t = _state.fireToken;
    if (_state.plainToken) {
      display.textContent = _state.plainToken;
      display.classList.add("is-plain");
    } else if (t && t.has_token) {
      display.textContent = ServerI18n.t("extTokenPrefixHint", { prefix: t.prefix || "" });
      display.classList.remove("is-plain");
    } else {
      display.textContent = ServerI18n.t("extTokenNotSetHint");
      display.classList.remove("is-plain");
    }
    if (copyBtn) copyBtn.disabled = !_state.plainToken;
    if (regenBtn) regenBtn.textContent = (t && t.has_token) ? ServerI18n.t("extTokenRegenerateLabel") : ServerI18n.t("firetokenGenerateBtn");
    if (revokeBtn) revokeBtn.disabled = !(t && t.has_token);
  }

  function _renderSourceLights() {
    const seen = new Set(_state.sources.map((s) => s.source));
    document.querySelectorAll(".admin-ext-card").forEach((card) => {
      const ext = EXTENSIONS.find((e) => e.id === card.dataset.ext);
      if (!ext) return;
      const dot = card.querySelector("[data-ext-dot]");
      if (!dot) return;
      const live = ext.sourceMatch && seen.has(ext.sourceMatch);
      dot.classList.toggle("is-live", !!live);
      dot.classList.toggle("is-cold", !live);
    });
  }

  function _renderSlidoStatus() {
    const el = document.querySelector("[data-slido-status]");
    if (!el) return;
    const view = slidoStatusView(_state.slidoStatus);
    if (el.textContent !== view.text) el.textContent = view.text;
    el.classList.toggle("is-live", view.tone === "is-live");
    el.classList.toggle("is-error", view.tone === "is-error");

    const info = _state.slidoStatus && _state.slidoStatus.extension;
    const card = el.closest(".admin-ext-card");
    const step = card && card.querySelector("[data-ext-download-step]");
    const link = card && card.querySelector("[data-ext-download]");
    const ver = card && card.querySelector("[data-ext-version]");
    if (info && info.download_url && info.version) {
      if (link && link.getAttribute("href") !== info.download_url) link.setAttribute("href", info.download_url);
      if (step && step.hidden) step.hidden = false;
      if (ver && ver.textContent !== "v" + info.version) ver.textContent = "v" + info.version;
    } else if (step && !step.hidden) {
      step.hidden = true;
    }
  }

  // ── init ───────────────────────────────────────────────────────────

  function init() {
    const grid = document.getElementById("settings-grid");
    if (!grid || document.getElementById(PAGE_ID)) return;
    grid.insertAdjacentHTML("beforeend", buildSection());

    // Token actions (the shared Fire Token row; delegated click)
    const page = document.getElementById(PAGE_ID);
    if (page) {
      page.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-fire-token-action]");
        if (!btn) return;
        const action = btn.dataset.fireTokenAction;
        if (action === "regen") _regenerateToken();
        else if (action === "revoke") _revokeToken();
        else if (action === "copy") {
          if (_state.plainToken) {
            window.AdminUtils.copyText(_state.plainToken, ServerI18n.t("firetokenToastCopied"));
          }
        }
      });
    }

    const linkBox = page && page.querySelector("[data-ext-link]");
    if (linkBox) {
      linkBox.addEventListener("input", _renderLink);
      linkBox.addEventListener("change", _renderLink);
      linkBox.querySelector("[data-ext-link-copy]").addEventListener("click", () => {
        const text = linkBox.querySelector("[data-ext-link-url]").textContent;
        window.AdminUtils.copyText(text, ServerI18n.t("extLinkCopied"));
      });
      _renderLink();
      _fetchJoinUrl();
    }

    _fetchTokenState();
    // 2026-09-08：改成只在自己那一區看得見時才輪詢。以前是無條件跑，
    // 而 admin 的模組是全部一起載入的 —— 停在別的頁也照打。
    if (!_state.stopPoll) {
      _state.stopPoll = window.AdminUtils.pollWhileVisible({
        el: function () { return document.getElementById(PAGE_ID); },
        intervalMs: SOURCE_REFRESH_MS,
        tick: _refresh,
      });
    }
  }

  window.AdminExtensions = { slidoStatusView, buildViewerLink };

  document.addEventListener("admin-route-mount", ({ detail }) => {
    if (detail.route === "system" && detail.leaf === "integrations") init();
  });
})();
