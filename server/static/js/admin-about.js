/**
 * Admin · About page (Phase 2 P0-1, 2026-04-27).
 *
 * v5 batch10-yellow alignment:
 *
 *   ┌─ full width version card ────────────────────────────────┐
 *   │ Danmu Fire / version / build + compact action buttons    │
 *   ├─ system info ─────────────────┬─ changelog ─────────────┤
 *   │ 6-row technical summary       │ recent versions          │
 *   └─ full width license row ────────────────────────────────┘
 *
 * Sidebar nav slug: `about` (added under "設定" group bottom).
 *
 * Loaded as <script defer> in admin.html. Globals: csrfFetch, ServerI18n.
 */
(function () {
  "use strict";

  const PAGE_ID = "sec-about-overview";
  const escapeHtml = (window.AdminUtils && window.AdminUtils.escapeHtml) || function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  const APP_NAME = "Danmu Fire";
  const REPO_URL = "https://github.com/guan4tou2/danmu-desktop";

  // 2026-12-24：寫死的版本史拿掉——停在 5.3.1 還標成「目前版本」，跟實際版本
  // 對不上，內容又是開發用的中英混雜筆記。完整版本史看下面的連結（GitHub Releases）。

  const OSS_DEPS = [
    { n: "Flask",          v: "3.x",      l: "BSD-3" },
    { n: "Electron",       v: "32.x",     l: "MIT" },
    { n: "Tailwind CSS",   v: "3.x",      l: "MIT" },
    { n: "Playwright",     v: "1.x",      l: "Apache-2.0" },
    { n: "Werkzeug",       v: "3.x",      l: "BSD-3" },
    { n: "websockets",     v: "12.x",     l: "BSD-3" },
    { n: "marshmallow",    v: "3.x",      l: "MIT" },
  ];

  const UPDATE_CHECK_KEY = "danmu.about.lastUpdateCheck";

  let _state = {
    serverStartedAt: 0,
    serverTime: 0,
    appVersion: "—",
    latestVersion: null,
    lastCheckedAt: 0,
    isLatest: null,
  };

  function buildSection() {
    return `
      <div id="${PAGE_ID}" style="display:none" class="admin-about-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("aboutPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("aboutPageNote")}</p>
        </div>

        <div class="admin-about-grid">
          <article class="admin-about-version-card" data-about-version style="grid-column:1 / -1">
            <div class="admin-about-version-head">
              <div class="admin-about-version-icon">▲</div>
              <div class="admin-about-version-meta">
                <div class="admin-about-version-name">${APP_NAME}</div>
                <div class="admin-about-version-tag" data-about-tag>v—</div>
                <div class="admin-about-version-build" data-about-build>—</div>
              </div>
            </div>
            <div class="admin-about-actions">
              <button type="button" class="admin-ui-action is-primary admin-about-btn" data-about-action="check-update">${ServerI18n.t("aboutBtnCheckUpdate")}</button>
              <button type="button" class="admin-ui-action admin-about-btn" data-about-action="copy">${ServerI18n.t("aboutBtnCopy")}</button>
              <button type="button" class="admin-ui-action admin-about-btn" data-about-action="setup-wizard">${ServerI18n.t("aboutBtnWizard")}</button>
              <button type="button" class="admin-ui-action admin-about-btn" data-about-action="onboarding">${ServerI18n.t("aboutBtnOnboarding")}</button>
            </div>
          </article>

          <article class="admin-about-oss" data-about-system>
            <div class="admin-ui-monolabel">${ServerI18n.t("uiSectionServerInfo")}</div>
            <div class="admin-about-oss-list" style="margin-top:12px">
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiVersionStatus")}</span>
                <span class="v" style="grid-column: span 2" data-about-update>—</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiLastCheck")}</span>
                <span class="v" style="grid-column: span 2" data-about-checked>${ServerI18n.t("aboutNeverChecked")}</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiServerUptime")}</span>
                <span class="v" style="grid-column: span 2" data-about-uptime>—</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiEnvironment")}</span>
                <span class="v" style="grid-column: span 2" data-about-env>production</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiWsPath")}</span>
                <span class="v" style="grid-column: span 2" data-about-ws-path>—</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiAdminUrl")}</span>
                <span class="v" style="grid-column: span 2" data-about-admin-url>${escapeHtml(location.origin + "/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${REPO_URL}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            <p class="admin-ui-page-note">${ServerI18n.t("aboutChangelogNote")}</p>
          </article>

          <article class="admin-about-oss" data-about-license style="grid-column:1 / -1">
            <div class="admin-ui-monolabel">${ServerI18n.t("uiSectionLicense")}</div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px">
              <span style="font-size:13px;color:var(--color-text-strong)">MIT License · © 2026 Danmu Fire Contributors</span>
              <span style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color: var(--color-ink-accent)">GitHub</span>
            </div>
            <div class="admin-about-oss-list" style="margin-top:12px">
              ${OSS_DEPS.slice(0, 6).map((d) => `
                <div class="admin-about-oss-row">
                  <span class="n">${escapeHtml(d.n)}</span>
                  <span class="v">${escapeHtml(d.v)}</span>
                  <span class="l">${escapeHtml(d.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`;
  }

  function _formatUptime(seconds) {
    if (!seconds || seconds < 0) return "—";
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  }

  function _renderState() {
    const tagEl = document.querySelector("[data-about-tag]");
    const buildEl = document.querySelector("[data-about-build]");
    const upEl = document.querySelector("[data-about-uptime]");
    const updEl = document.querySelector("[data-about-update]");
    const checkedEl = document.querySelector("[data-about-checked]");
    const envEl = document.querySelector("[data-about-env]");
    const wsPathEl = document.querySelector("[data-about-ws-path]");
    if (tagEl) tagEl.textContent = `v${_state.appVersion}`;
    if (buildEl) {
      const channel = (window.DANMU_CONFIG && window.DANMU_CONFIG.session && window.DANMU_CONFIG.session.environment) || "production";
      const envKey = "aboutEnv_" + channel;
      const envText = ServerI18n.t(envKey);
      buildEl.textContent = ServerI18n.t("aboutBuildLine", { env: envText !== envKey ? envText : channel });
      if (envEl) envEl.textContent = envText !== envKey ? envText : channel;
    }
    if (upEl) {
      const upSec = _state.serverStartedAt ? (_state.serverTime - _state.serverStartedAt) : 0;
      upEl.textContent = _formatUptime(upSec);
    }
    if (updEl) {
      if (_state.isLatest === true) updEl.textContent = ServerI18n.t("aboutIsLatestYes");
      else if (_state.isLatest === false) updEl.textContent = ServerI18n.t("aboutHasNewVersion", { v: _state.latestVersion || "" });
      else updEl.textContent = "—";
      updEl.style.color = _state.isLatest === true ? "var(--hud-lime)"
        : _state.isLatest === false ? "var(--hud-amber)"
        : "";
    }
    if (checkedEl) {
      checkedEl.textContent = _state.lastCheckedAt
        ? ServerI18n.t("aboutCheckedAgo", { t: _humanDelta(_state.lastCheckedAt) })
        : ServerI18n.t("aboutNeverChecked");
    }
    if (wsPathEl) {
      const cfg = window.DANMU_CONFIG || {};
      wsPathEl.textContent = cfg.wsPath || "/ws";
    }
  }

  function _humanDelta(unix) {
    const t = Number(unix) || 0;
    if (!t) return "—";
    const ms = String(t).length > 12 ? t : t * 1000;
    const diffSec = (Date.now() - ms) / 1000;
    if (diffSec < 60) return ServerI18n.t("aboutDeltaSec", { n: Math.floor(diffSec) });
    if (diffSec < 3600) return ServerI18n.t("aboutDeltaMin", { n: Math.floor(diffSec / 60) });
    if (diffSec < 86400) return ServerI18n.t("aboutDeltaHour", { n: Math.floor(diffSec / 3600) });
    return ServerI18n.t("aboutDeltaDay", { n: Math.floor(diffSec / 86400) });
  }

  function _versionGreaterThan(a, b) {
    // Compare semver-like strings (e.g. "5.1.0" > "5.0.0"). Returns true
    // when a > b. Strips leading "v" and ignores -prerelease tags.
    const parse = (s) => String(s || "").replace(/^v/i, "").split("-")[0]
      .split(".").map(function (n) { return parseInt(n, 10) || 0; });
    const aa = parse(a), bb = parse(b);
    const len = Math.max(aa.length, bb.length);
    for (let i = 0; i < len; i++) {
      const ai = aa[i] || 0, bi = bb[i] || 0;
      if (ai > bi) return true;
      if (ai < bi) return false;
    }
    return false;
  }

  async function _checkUpdate({ silent } = {}) {
    if (!silent) window.showToast && window.showToast(ServerI18n.t("aboutToastChecking"), true);
    try {
      const r = await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest", {
        headers: { "Accept": "application/vnd.github+json" },
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const data = await r.json();
      const tag = (data.tag_name || "").replace(/^v/i, "");
      _state.latestVersion = tag;
      _state.lastCheckedAt = Date.now();
      _state.isLatest = !_versionGreaterThan(tag, _state.appVersion);
      try { localStorage.setItem(UPDATE_CHECK_KEY, JSON.stringify({
        ts: _state.lastCheckedAt, latest: tag, isLatest: _state.isLatest,
      })); } catch (_) {}
      _renderState();
      if (!silent) {
        window.showToast && window.showToast(
          _state.isLatest ? ServerI18n.t("aboutToastLatest", { v: _state.appVersion })
            : ServerI18n.t("aboutToastNewVersion", { tag: tag }),
          true
        );
      }
    } catch (e) {
      if (!silent) window.showToast && window.showToast(ServerI18n.t("aboutToastCheckFailed", { msg: e.message || "" }), false);
    }
  }

  function _loadCachedUpdateCheck() {
    try {
      const raw = localStorage.getItem(UPDATE_CHECK_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      _state.latestVersion = data.latest;
      _state.lastCheckedAt = Number(data.ts) || 0;
      _state.isLatest = !!data.isLatest;
    } catch (_) {}
  }

  async function _fetchMetrics() {
    try {
      const r = await fetch("/admin/metrics", { credentials: "same-origin" });
      if (!r.ok) return;
      const data = await r.json();
      _state.serverStartedAt = Number(data.server_started_at) || 0;
      _state.serverTime = Number(data.server_time) || (Date.now() / 1000);
      _renderState();
    } catch (_) { /* silent */ }
  }

  function _copyVersionInfo() {
    const channel = (window.DANMU_CONFIG && window.DANMU_CONFIG.session && window.DANMU_CONFIG.session.environment) || "production";
    const upSec = _state.serverStartedAt ? (_state.serverTime - _state.serverStartedAt) : 0;
    const ua = (navigator.userAgent || "").slice(0, 200);
    const text = [
      `${APP_NAME} v${_state.appVersion}`,
      `Channel: ${channel}`,
      `Uptime: ${_formatUptime(upSec)}`,
      `User-Agent: ${ua}`,
      `URL: ${location.origin}`,
    ].join("\n");
    window.AdminUtils.copyText(text, ServerI18n.t("aboutToastCopied"));
  }

  function init() {
    const grid = document.getElementById("settings-grid");
    if (!grid || document.getElementById(PAGE_ID)) return;
    grid.insertAdjacentHTML("beforeend", buildSection());
    _state.appVersion = (window.DANMU_CONFIG && (window.DANMU_CONFIG.appVersion || window.DANMU_CONFIG.app_version)) || "—";
    _loadCachedUpdateCheck();
    _renderState();

    const page = document.getElementById(PAGE_ID);
    if (page) {
      page.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-about-action]");
        if (!btn) return;
        const action = btn.dataset.aboutAction;
        if (action === "copy") _copyVersionInfo();
        else if (action === "check-update") _checkUpdate({ silent: false });
        else if (action === "setup-wizard") {
          if (window.AdminSetupWizard && typeof window.AdminSetupWizard.open === "function") {
            window.AdminSetupWizard.open();
          }
        } else if (action === "onboarding") {
          if (window.AdminOnboarding && typeof window.AdminOnboarding.start === "function") {
            window.AdminOnboarding.reset();
            window.AdminOnboarding.start();
          }
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.DANMU_CONFIG?.session?.logged_in) return;
    document.addEventListener("admin-panel-rendered", init);
    init();
    window.AdminUtils.pollWhileVisible({
      el: () => document.getElementById(PAGE_ID),
      intervalMs: 30000,
      tick: _fetchMetrics,
    });
  });
})();
