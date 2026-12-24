(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    if (!window.DANMU_CONFIG?.session?.logged_in) return;
    var escapeHtml = window.AdminUtils.escapeHtml;

    document.addEventListener("admin-route-mount", ({ detail }) => {
      if (detail.route !== "system" || detail.leaf !== "integrations") return;
      const grid = document.getElementById("settings-grid");
      if (grid && !document.getElementById("sec-plugins")) injectPluginsSection(grid);
    });

    function injectPluginsSection(settingsGrid) {
      // v5 batch10-plugins.jsx retrofit (2026-05-19) \u2014 full v4 chrome
      // rewrite from legacy Tailwind/hud-table. KPI panel grid,
      // admin-ui-page-head, kpi-strip is-4col, plugin-row table with v4
      // pills, console with 4-level filter chips.
      // 2026-11-14：「系統 › 擴充」裡給 IT 人員的區塊之一，預設收合
      // （summary 就是標題，樣式同顯示層頁的 .admin-dsp2-fold）。
      const html = `
        <details id="sec-plugins" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
          <summary class="admin-ui-page-title" data-i18n="tabExtPlugins">${ServerI18n.t("tabExtPlugins")}</summary>
          <div class="hud-page-stack">
          <div class="admin-ui-page-head">
          <p class="admin-ui-page-note">${ServerI18n.t("pluginsPageNote2")}</p>
          </div>

          <div class="admin-ui-toolbar admin-plugins-toolbar">
            <span class="admin-ui-monolabel">${ServerI18n.t("pluginsSectionLabel")} <span data-plugins-count>0</span> ${ServerI18n.t("pluginsCountUnit")}</span>
            <span class="admin-ui-spacer"></span>
            <button id="pluginsUploadBtn" class="admin-ui-action is-primary admin-plugins-toolbar-btn" type="button">${ServerI18n.t("pluginsUploadBtnLabel")}</button>
            <button id="pluginsReloadBtn" class="admin-ui-action admin-plugins-toolbar-btn" type="button">${ServerI18n.t("reloadBtn")}</button>
          </div>

          <section class="admin-kpi-strip is-4col">
            <div class="admin-kpi-tile is-text" data-plugins-kpi="loaded">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatLoaded")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="loaded">\u2014</div>
              <div class="admin-kpi-tile-delta is-muted">\u00a0</div>
            </div>
            <div class="admin-kpi-tile is-lime" data-plugins-kpi="running">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatRunning")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="running">\u2014</div>
              <div class="admin-kpi-tile-delta is-success">${ServerI18n.t("pluginsDeltaLive")}</div>
            </div>
            <div class="admin-kpi-tile is-amber" data-plugins-kpi="paused">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatPaused")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="paused">\u2014</div>
              <div class="admin-kpi-tile-delta is-warn">${ServerI18n.t("pluginsDeltaWaiting")}</div>
            </div>
            <div class="admin-kpi-tile is-cyan" data-plugins-kpi="priority">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatAvgPriority")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="priority">\u2014</div>
              <div class="admin-kpi-tile-delta is-info">${ServerI18n.t("pluginsDeltaPriorityHint")}</div>
            </div>
          </section>

          <div class="admin-plugins-card">
            <div class="admin-plugins-table">
              <div class="admin-plugins-row admin-plugins-row--head">
                <span>\u25cf</span>
                <span>${ServerI18n.t("pluginsSecDesc")}</span>
                <span>${ServerI18n.t("uiColVersion")}</span>
                <span>${ServerI18n.t("uiColPriority")}</span>
                <span>${ServerI18n.t("uiColLang")}</span>
                <span style="text-align:right">${ServerI18n.t("ulStatus")}</span>
              </div>
              <div id="pluginsList">
                <div class="admin-plugins-row admin-plugins-empty">
                  <span></span>
                  <span class="admin-plugins-loading">${ServerI18n.t("loadingPlugins")}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="admin-plugins-card admin-plugins-console-card">
            <div class="admin-plugins-console-head">
              <span class="admin-plugins-console-dot"></span>
              <span class="admin-plugins-console-title">${ServerI18n.t("pluginsConsoleTitle")}</span>
              <span class="admin-ui-monolabel" style="margin:0">stdout + stderr</span>
              <span class="admin-ui-spacer"></span>
              <span class="admin-ui-chip-group admin-plugins-console-filters" data-console-filters>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip is-active" data-console-filter="all">${ServerI18n.t("uiLevelAll")}</button>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip" data-console-filter="INFO">${ServerI18n.t("uiLevelInfo")}</button>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip" data-console-filter="WARN">${ServerI18n.t("uiLevelWarn")}</button>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip" data-console-filter="ERROR">${ServerI18n.t("uiLevelError")}</button>
              </span>
              <span class="admin-ui-monolabel" style="margin-left:8px">${ServerI18n.t("uiLiveTail")}</span>
            </div>
            <div class="admin-plugins-console-body" id="pluginsConsoleBody">
              <div class="admin-plugins-console-line">
                <span class="ts">\u2014</span>
                <span class="lv is-info">INFO</span>
                <span class="plg">plugin-manager</span>
                <span class="msg">Console stream becomes live when plugins emit stdout/stderr.</span>
              </div>
            </div>
          </div>
          </div>
        </details>
      `;
      settingsGrid.insertAdjacentHTML("beforeend", html);

      // Wire console filter chips
      const filtersHost = document.querySelector("[data-console-filters]");
      if (filtersHost) {
        filtersHost.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-console-filter]");
          if (!btn) return;
          filtersHost.querySelectorAll("[data-console-filter]").forEach((b) =>
            b.classList.toggle("is-active", b === btn)
          );
          _consoleFilter = btn.dataset.consoleFilter;
          renderConsole();
        });
      }

      // Wire up reload button
      document
        .getElementById("pluginsReloadBtn")
        .addEventListener("click", reloadPlugins);

      const fold = document.getElementById("sec-plugins");
      fold.addEventListener("toggle", () => { if (fold.open) fetchPlugins(); });
      // Live console tail
      startConsoleTail();
    }

    // ---- Live console tail (LIVE CONSOLE panel) ----

    let _consoleSeq = 0;
    let _consoleTimer = 0;
    let _consoleFilter = "all";  // all / INFO / WARN / ERROR
    const _consoleLines = [];
    const CONSOLE_MAX_LINES = 80;

    function lvClass(level) {
      const lv = (level || "INFO").toUpperCase();
      if (lv === "ERROR") return "is-error";
      if (lv === "WARN") return "is-warn";
      if (lv === "DEBUG") return "is-debug";
      return "is-info";
    }

    function fmtConsoleTime(ts) {
      const d = new Date(ts * 1000);
      const pad = (n) => String(n).padStart(2, "0");
      return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }

    function renderConsole() {
      const body = document.getElementById("pluginsConsoleBody");
      if (!body) return;
      const filtered = _consoleFilter === "all"
        ? _consoleLines
        : _consoleLines.filter((e) => (e.level || "INFO").toUpperCase() === _consoleFilter);
      if (filtered.length === 0) {
        const hint = _consoleFilter === "all"
          ? ServerI18n.t("pluginsConsoleEmptyAll")
          : ServerI18n.t("pluginsConsoleEmptyLevel", { level: _consoleFilter });
        body.innerHTML = `
          <div class="admin-plugins-console-line">
            <span class="ts">—</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${hint}</span>
          </div>`;
        return;
      }
      body.innerHTML = filtered.map((e) => {
        const ts = fmtConsoleTime(e.ts);
        const msg = (e.msg || "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
        const plugin = (e.plugin || "—").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
        const lv = (e.level || "INFO").toUpperCase();
        return `<div class="admin-plugins-console-line">
          <span class="ts">${ts}</span>
          <span class="lv ${lvClass(e.level)}">${lv}</span>
          <span class="plg">${plugin}</span>
          <span class="msg">${msg}</span>
        </div>`;
      }).join("");
    }

    async function pollConsole() {
      try {
        const r = await fetch(`/admin/plugins/console?since=${_consoleSeq}`, { credentials: "same-origin" });
        if (!r.ok) return;
        const data = await r.json();
        if (!Array.isArray(data.events) || data.events.length === 0) return;
        // Server returns newest-first; prepend so the panel shows newest first.
        _consoleLines.unshift(...data.events);
        while (_consoleLines.length > CONSOLE_MAX_LINES) _consoleLines.pop();
        _consoleSeq = data.latest_seq || _consoleSeq;
        renderConsole();
      } catch (_) { /* silent */ }
    }

    function startConsoleTail() {
      if (_consoleTimer) return;
      // 2026-09-08：主控台只在擴充頁看得見時才 tail。
      _consoleTimer = window.AdminUtils.pollWhileVisible({
        el: function () { return document.getElementById("sec-plugins"); },
        intervalMs: 5000,
        tick: pollConsole,
      });
    }

    // ---- API helpers ----

    async function fetchPlugins() {
      const listEl = document.getElementById("pluginsList");
      if (!listEl) return;

      try {
        const res = await csrfFetch("/admin/plugins/list");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        const plugins = data.plugins || [];
        applyUploadState(data.upload_allowed !== false);

        if (plugins.length === 0) {
          listEl.innerHTML =
            '<div class="admin-plugins-row admin-plugins-empty">' +
            '<span></span><span class="admin-plugins-loading">' +
            ServerI18n.t("noPluginsFound") +
            "</span></div>";
          renderPluginsStats([]);
          return;
        }

        const reopenNames = window.AdminPluginSettings.openPanels(listEl);
        listEl.innerHTML = plugins.map(renderPlugin).join("");
        bindToggleListeners(listEl);
        window.AdminPluginSettings.reopen(listEl, reopenNames);
        renderPluginsStats(plugins);
      } catch (err) {
        console.error("Failed to load plugins:", err);
        listEl.innerHTML =
          '<div class="admin-plugins-row admin-plugins-empty is-error">' +
          '<span></span><span class="admin-plugins-loading">' +
          ServerI18n.t("loadPluginsFailed") +
          "</span></div>";
      }
    }

    // 2026-11-14：部署設定 ALLOW_PLUGIN_UPLOAD 關掉時，伺服器拒絕上傳
    // （/admin/plugins/list 回 upload_allowed:false）。按鈕停用並換成說明它
    // 為什麼不能按的字；已安裝的外掛照常列出、可以開關與重新載入。
    function applyUploadState(allowed) {
      const btn = document.getElementById("pluginsUploadBtn");
      if (!btn) return;
      btn.disabled = !allowed;
      btn.toggleAttribute("data-upload-disabled", !allowed);
      btn.textContent = ServerI18n.t(allowed ? "pluginsUploadBtnLabel" : "pluginsUploadDisabled");
      if (allowed) btn.removeAttribute("title");
      else btn.title = "ALLOW_PLUGIN_UPLOAD";
    }

    function renderPluginsStats(plugins) {
      const loaded = plugins.length;
      const running = plugins.filter((p) => p.enabled).length;
      const paused = loaded - running;
      const priorityList = plugins
        .map((p) => p.priority)
        .filter((p) => typeof p === "number");
      const avgPriority = priorityList.length
        ? Math.round(
            priorityList.reduce((sum, v) => sum + v, 0) / priorityList.length,
          )
        : null;

      const set = (key, value) => {
        document
          .querySelectorAll(`[data-plugins-stat="${key}"]`)
          .forEach((el) => {
            el.textContent = value;
          });
      };
      set("loaded", loaded);
      set("running", running);
      set("paused", paused);
      set("priority", avgPriority != null ? avgPriority : "—");
      // 工具列左側計數（2026-07-30：補空工具列）
      document.querySelectorAll("[data-plugins-count]").forEach((el) => { el.textContent = loaded; });
    }

    function renderPlugin(plugin) {
      const { name, version, description, priority, enabled, is_user: isUser, file: filename, has_settings: hasSettings } = plugin;
      // 插件宣告了 settings_schema 才有「設定」按鈕；面板在列的下方展開
      // （admin-plugin-settings.js）。
      const panelId = window.AdminPluginSettings.panelId(name);
      const settingsBtn = hasSettings
        ? `<button type="button" class="admin-ui-action admin-plugins-settings-btn"
            data-plugin-name="${escapeHtml(name)}" aria-expanded="false" aria-controls="${escapeHtml(panelId)}">${ServerI18n.t("pluginsSettingsBtn")}</button>`
        : "";
      const settingsPanel = hasSettings
        ? `<div class="admin-plugins-settings" id="${escapeHtml(panelId)}" data-plugin-name="${escapeHtml(name)}" hidden></div>`
        : "";
      const toggleId = `plugin-toggle-${name}`;
      const priorityCls = priorityPillClass(priority);
      const priorityLabel = priorityLabelFor(priority);
      const lang = detectLang(plugin);

      // v5 batch10-plugins.jsx row spec: dot / name+desc / version mono /
      // PRI · LABEL pill (3-color) / LANG pill / sliding toggle switch.
      // User-uploaded plugins get an extra ⊘ uninstall icon — bundled
      // examples stay read-only (no removal button).
      const uninstallBtn = isUser && filename
        ? `<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${escapeHtml(filename)}"
            data-plugin-name="${escapeHtml(name)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${escapeHtml(name)}">⊘</button>`
        : "";

      return `
        <div class="admin-plugins-row" data-plugin="${escapeHtml(name)}">
          <span class="admin-plugins-dot ${enabled ? "is-running" : "is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${escapeHtml(name)}</div>
            ${description ? `<div class="desc">${escapeHtml(description)}</div>` : ""}
            ${settingsBtn}
          </div>
          <span class="admin-plugins-ver">${version ? "v" + escapeHtml(version) : "—"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${priorityCls}">${window.AdminUtils.joinList([priority != null ? String(priority) : "—", priorityLabel])}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${langPillClass(lang)}">${lang}</span>
          <div class="admin-plugins-toggle-cell">
            ${uninstallBtn}
            <label class="admin-plugins-switch" for="${toggleId}">
              <input type="checkbox" id="${toggleId}" role="switch"
                aria-checked="${!!enabled}" aria-label="Toggle plugin ${escapeHtml(name)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${escapeHtml(name)}"
                ${enabled ? "checked" : ""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
        ${settingsPanel}
      `;
    }

    async function uninstallPlugin(name, filename) {
      const ok = await window.HudConfirm?.open({
        icon: "⊘",
        titleText: ServerI18n.t("pluginsRemoveModalTitle", { name: name }),
        subtitle: ServerI18n.t("cfmSubUninstallPlugin"),
        severity: "danger",
        bodyText: ServerI18n.t("pluginsRemoveBody", { filename: filename }),
        confirmLabel: ServerI18n.t("pluginsRemoveConfirm"),
      });
      if (!ok) return;
      try {
        const res = await csrfFetch("/admin/plugins/uninstall", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.error || ServerI18n.t("pluginsToastRemoveFailed", { status: res.status }), false);
          return;
        }
        showToast(ServerI18n.t("pluginsToastRemoved", { name: name }), true);
        await fetchPlugins();
      } catch (e) {
        showToast(ServerI18n.t("pluginsToastNetError", { msg: e.message || "" }), false);
      }
    }

    function detectLang(plugin) {
      const file = plugin.file || plugin.path || plugin.source || "";
      if (typeof file === "string") {
        if (file.endsWith(".py")) return "PY";
        if (file.endsWith(".js")) return "JS";
      }
      return (plugin.language || "PY").toUpperCase();
    }

    function priorityPillClass(priority) {
      if (priority == null) return "is-muted";
      if (priority <= 10) return "is-danger";
      if (priority <= 50) return "is-warn";
      return "is-cyan";
    }

    function langPillClass(lang) {
      if (lang === "JS") return "is-cyan";
      if (lang === "PY") return "is-warn";
      return "is-muted";
    }

    function priorityLabelFor(priority) {
      if (priority == null) return "";
      if (priority <= 10) return "CRITICAL";
      if (priority <= 50) return "HIGH";
      return "NORMAL";
    }

    function bindToggleListeners(container) {
      container.querySelectorAll(".plugin-toggle").forEach((toggle) => {
        toggle.addEventListener("change", async function () {
          const pluginName = this.dataset.pluginName;
          const enable = this.checked;
          await togglePlugin(pluginName, enable, this);
        });
      });
      container.querySelectorAll(".admin-plugins-settings-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
          window.AdminPluginSettings.toggle(this);
        });
      });
      // v5 Batch 11 follow-up — uninstall button on user-uploaded rows.
      container.querySelectorAll(".plugin-uninstall").forEach((btn) => {
        btn.addEventListener("click", function () {
          uninstallPlugin(this.dataset.pluginName, this.dataset.pluginFilename);
        });
      });
    }

    async function togglePlugin(name, enable, toggleEl) {
      const endpoint = enable
        ? "/admin/plugins/enable"
        : "/admin/plugins/disable";

      try {
        const res = await csrfFetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || `HTTP ${res.status}`);
        }

        showToast(
          enable ? ServerI18n.t("pluginEnabled").replace("{name}", name) : ServerI18n.t("pluginDisabled").replace("{name}", name),
          true
        );
      } catch (err) {
        console.error(`Failed to ${enable ? "enable" : "disable"} plugin:`, err);
        showToast(err.message || ServerI18n.t("operationFailed"), false);
        // Revert toggle state
        if (toggleEl) toggleEl.checked = !enable;
      }
    }

    async function reloadPlugins() {
      const btn = document.getElementById("pluginsReloadBtn");
      if (btn) btn.disabled = true;

      try {
        const res = await csrfFetch("/admin/plugins/reload", {
          method: "POST",
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || `HTTP ${res.status}`);
        }

        showToast(ServerI18n.t("pluginsReloaded"), true);
        await fetchPlugins();
      } catch (err) {
        console.error("Failed to reload plugins:", err);
        showToast(err.message || ServerI18n.t("reloadFailed"), false);
      } finally {
        if (btn) btn.disabled = false;
      }
    }

  });
})();
