document.addEventListener("DOMContentLoaded", () => {
  // 每次取用都重讀 meta，不要快取成 const。設計稿 15 · EX1 的「登入過期
  // 對話框」會就地重新登入，而 /login 成功時 server 會 session.clear() 並
  // 發一顆新的 CSRF token；舊寫法把 token 凍在 DOMContentLoaded，重新登入
  // 之後每個 csrfFetch 都會 403。
  function csrfToken() {
    const meta = document.querySelector('meta[name="csrf-token"]');
    return (meta && meta.content) || "";
  }

  // Access configuration injected from HTML
  const config = window.DANMU_CONFIG || {};
  let session = config.session || { logged_in: false };

  function csrfFetch(url, options = {}) {
    const opts = { credentials: "same-origin", ...options };
    const headers = new Headers(options.headers || {});
    headers.set("X-CSRF-Token", csrfToken());
    opts.headers = headers;
    return fetch(url, opts);
  }
  window.csrfFetch = csrfFetch;

  // ── Bulk bootstrap cache ──────────────────────────────────────────────
  // Single GET /admin/bootstrap feeds first-paint data for ~16 sections so
  // the admin page does not fan-out 16 concurrent requests on load (which
  // previously tripped nginx's public `limit_req` burst window — now mitigated
  // with a per-path bypass in commit b65abc5, but this endpoint is the real
  // fix). Cache is considered fresh for 5 s; after that sections refetch.
  // Mutations (POSTs) bypass the cache, as do explicit refresh buttons.
  const BOOTSTRAP_TTL_MS = 5000;
  const _bootstrapCache = { at: 0, data: null, promise: null };
  function _bootstrapIsFresh() {
    return _bootstrapCache.data && (Date.now() - _bootstrapCache.at) < BOOTSTRAP_TTL_MS;
  }
  function primeBootstrap() {
    if (_bootstrapIsFresh()) return Promise.resolve(_bootstrapCache.data);
    if (_bootstrapCache.promise) return _bootstrapCache.promise;
    _bootstrapCache.promise = fetch("/admin/bootstrap", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) { _bootstrapCache.data = data; _bootstrapCache.at = Date.now(); }
        _bootstrapCache.promise = null;
        return data;
      })
      .catch(() => { _bootstrapCache.promise = null; return null; });
    return _bootstrapCache.promise;
  }
  // Read a section. Returns the cached value if fresh, else null. Sync.
  function bootstrapSection(name) {
    if (!_bootstrapIsFresh()) return null;
    const v = _bootstrapCache.data[name];
    // Sections that errored on the server come back as {_error: "..."} —
    // treat those as cache-miss so we still hit the real endpoint.
    if (v && typeof v === "object" && "_error" in v) return null;
    return v;
  }
  window.__danmuAdminBootstrap = { prime: primeBootstrap, get: bootstrapSection };
  // Kick off as early as possible — parallel with HTML parse.
  primeBootstrap();

  let currentSettings = {};
  var escapeHtml = window.AdminUtils.escapeHtml;

  // Expose bootstrap-cache helpers for extracted admin-* modules so they can
  // re-use the /admin/bootstrap fan-out cache.
  window.AdminBootstrap = { primeBootstrap, bootstrapSection };

  // Get latest settings from backend
  async function fetchLatestSettings() {
    try {
      const response = await fetch("/get_settings", {
        method: "GET",
        credentials: "same-origin",
      });
      if (!response.ok) throw new Error("get_settings " + response.status);
      currentSettings = await response.json();
    } catch (error) {
      console.error("Get settings failed:", error);
      showToast(ServerI18n.t("getSettingsFailed"), false);
    }
  }

  const appContainer = document.getElementById("app-container");
  const scheduleIdleTask = (cb, timeout = 500) => {
    if ("requestIdleCallback" in window) {
      return window.requestIdleCallback(cb, { timeout });
    }
    return setTimeout(cb, timeout);
  };

  // Render Login Screen — extracted to admin-login.js (P6-2).
  // Shared closures (appContainer, currentSettings) bridged via window.__adminCtx.
  // Keeps a tiny in-file fallback so the admin page still loads if the
  // admin-login.js module fails to fetch.
  window.__adminCtx = window.__adminCtx || {};
  window.__adminCtx.appContainer = appContainer;
  window.__adminCtx.getSettings = () => currentSettings;

  function _legacyRenderLogin() {
    // Minimal fallback if admin-login.js is missing — login still works.
    if (!appContainer) return;
    appContainer.innerHTML = `
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${escapeHtml(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`;
  }

  function renderLogin() {
    if (window.AdminLogin && typeof window.AdminLogin.render === "function") {
      window.AdminLogin.render();
    } else {
      _legacyRenderLogin();
    }
  }

  // 控制台外殼（admin-shell.js）→ 特效頁（admin-effects-mgmt.js 的總開關與
  // 效果庫）→ 通知各模組注入自己的區塊 → 套用路由（admin-router.js）。
  // 其他頁面的內容都由各自的 admin-*.js 在 admin-panel-rendered 時注入。
  function renderControlPanel() {
    appContainer.innerHTML = window.AdminShell.html();
    window.AdminEffects?.renderPage(document.getElementById("settings-grid"), currentSettings);

    addEventListeners();
    scheduleIdleTask(() => window.AdminEffects?.init());

    // Notify add-on scripts (admin-sounds.js, admin-webhooks.js, etc.)
    // that the control panel has been (re)built, so they can re-inject.
    document.dispatchEvent(new CustomEvent("admin-panel-rendered"));

    window.AdminRouter.syncSectionLayout();
    window.AdminRouter.init();

    // 側欄全站共用。控制台統計由 admin-dashboard.js 在首次開啟時載入。
    setTimeout(() => { window.AdminDashboard?.refreshSidebarBadges?.(); }, 3000);
  }

  function addEventListeners() {
    if (window.ServerI18n && typeof window.ServerI18n.bindLanguageSelector === "function") {
      window.ServerI18n.bindLanguageSelector();
    }

    const helpBtn = document.querySelector("[data-open-help]");
    if (helpBtn) {
      helpBtn.addEventListener("click", () => {
        if (window.AdminHelp) window.AdminHelp.toggle();
      });
    }

    // Topbar search chip opens the ⌘K palette — it must behave like the
    // shortcut it advertises, or it reads as a dead control.
    const searchChip = document.querySelector("[data-open-palette]");
    if (searchChip) {
      const openPalette = () => {
        if (window.AdminCommandPalette) window.AdminCommandPalette.open();
      };
      searchChip.addEventListener("click", openPalette);
      searchChip.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPalette();
        }
      });
    }

    const logoutBtn = document.getElementById("logoutButton");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        try {
          const response = await csrfFetch("/logout", { method: "POST" });
          if (response.redirected) {
            window.location.href = response.url;
          }
          showToast(ServerI18n.t("logoutSuccess"));
        } catch (error) {
          console.error("Logout Failed:", error);
          showToast(ServerI18n.t("logoutFailed"), false);
        }
      });
    }
  }

  async function init() {
    if (session.logged_in) {
      try { sessionStorage.removeItem("admin_login_attempts"); } catch (_) {}
      await fetchLatestSettings();
      renderControlPanel();
    } else {
      renderLogin();
    }
    // D-4：i18n 的 data-i18n 掃描在本 shell 注入前就跑完了——側欄的
    // adminNav* 節點是之後才生出來的，永遠停在 zh fallback。shell 就緒後
    // 補掃一次（updateUI 冪等，掃全文件的 [data-i18n]/[data-i18n-*]）。
    if (window.ServerI18n && typeof ServerI18n.updateUI === "function") {
      ServerI18n.updateUI();
    }
  }

  init();
}, { once: true });
