/**
 * Admin · 插件設定表單（2026-12-24 owner 同意做）
 *
 * 插件在程式裡宣告 `settings_schema`（格式見 services/plugin_settings.py），
 * 這裡把它畫成表單：插件列上按「設定」，列下方展開，儲存或恢復預設。
 * 欄位型別：text、textarea、number、bool、select、color。label／help 可以是
 * 一個字串，或四語各一份（{zh, en, ja, ko}）——照介面語言挑，沒有就用 en，
 * 再沒有就用第一個。
 *
 *   GET  /admin/plugins/<name>/settings → { schema, values, defaults }
 *   POST /admin/plugins/<name>/settings   { values } | { reset: true }
 *        400 → { code: "invalid_setting", field, reason }
 *
 * 儲存走 csrfFetch，所以全域復原（admin-undo.js 的 plugin-settings 區）
 * 會記下改前的值。
 */
(function () {
  "use strict";

  const esc = (s) => window.AdminUtils.escapeHtml(String(s == null ? "" : s));
  const t = (k, vars) => ServerI18n.t(k, vars);

  // 純函式（jest 直接測）：照介面語言挑 label／help。
  function pickText(raw, lang) {
    if (raw == null) return "";
    if (typeof raw === "string") return raw;
    if (typeof raw !== "object") return "";
    if (raw[lang]) return raw[lang];
    if (raw.en) return raw.en;
    const first = Object.keys(raw).find((k) => typeof raw[k] === "string" && raw[k]);
    return first ? raw[first] : "";
  }

  function _lang() {
    return (window.ServerI18n && ServerI18n.currentLang) || "en";
  }

  function settingsUrl(name) {
    return "/admin/plugins/" + encodeURIComponent(name) + "/settings";
  }

  // 伺服器存顏色是 6 碼大寫、不帶 #（跟彈幕的 color 一樣）；<input type=color> 要 #。
  function toColorInput(v) {
    const m = /^#?([0-9a-fA-F]{6})$/.exec(String(v || ""));
    return m ? "#" + m[1].toLowerCase() : "#ffffff";
  }

  function _fieldId(formId, key) {
    return formId + "-f-" + key;
  }

  function _control(field, value, id, describedBy) {
    const common = `id="${esc(id)}" name="${esc(field.key)}" data-ps-key="${esc(field.key)}" aria-describedby="${esc(describedBy)}"`;
    switch (field.type) {
      case "textarea":
        return `<textarea ${common} class="admin-ui-input admin-ps-textarea" rows="3" maxlength="${field.max_length}">${esc(value)}</textarea>`;
      case "number": {
        const attrs = [
          field.min != null ? `min="${field.min}"` : "",
          field.max != null ? `max="${field.max}"` : "",
          `step="${field.step != null ? field.step : (field.integer ? 1 : "any")}"`,
        ].join(" ");
        return `<input ${common} type="number" class="admin-ui-input admin-ps-number" value="${esc(value)}" ${attrs} />`;
      }
      case "bool":
        return `<input ${common} type="checkbox" class="admin-ui-checkbox admin-ps-check" ${value ? "checked" : ""} />`;
      case "select":
        return `<select ${common} class="admin-ui-select">${field.options.map((o) =>
          `<option value="${esc(o.value)}" ${o.value === value ? "selected" : ""}>${esc(pickText(o.label, _lang()))}</option>`).join("")}</select>`;
      case "color":
        return `<input ${common} type="color" class="admin-ps-color" value="${toColorInput(value)}" />`;
      default:
        return `<input ${common} type="text" class="admin-ui-input" maxlength="${field.max_length}" value="${esc(value)}" />`;
    }
  }

  // 一個欄位：標籤、控制項、說明、錯誤列。錯誤列一直在（空的），出錯時不跳版。
  function renderField(field, value, formId) {
    const id = _fieldId(formId, field.key);
    const errId = id + "-err";
    const helpId = id + "-help";
    const label = esc(pickText(field.label, _lang()) || field.key);
    const help = pickText(field.help, _lang());
    const isBool = field.type === "bool";
    return `
      <div class="admin-ps-field${isBool ? " is-bool" : ""}" data-ps-field="${esc(field.key)}">
        <label class="admin-ps-label" for="${esc(id)}">${label}</label>
        <div class="admin-ps-control">${_control(field, value, id, help ? helpId + " " + errId : errId)}</div>
        ${help ? `<p class="admin-ps-help" id="${esc(helpId)}">${esc(help)}</p>` : ""}
        <p class="admin-ps-err" id="${esc(errId)}" aria-live="polite"></p>
      </div>`;
  }

  function renderForm(name, data, formId) {
    const fields = (data.schema || []).map((f) => renderField(f, (data.values || {})[f.key], formId)).join("");
    return `
      <form class="admin-ps-form" data-ps-plugin="${esc(name)}" novalidate>
        ${fields}
        <div class="admin-ps-actions">
          <button type="submit" class="admin-ui-action is-primary">${esc(t("pluginsSettingsSave"))}</button>
          <button type="button" class="admin-ui-action" data-ps-reset>${esc(t("pluginsSettingsReset"))}</button>
          <span class="admin-ps-status" data-ps-status role="status"></span>
        </div>
      </form>`;
  }

  // 純函式（jest 直接測）：從表單讀值。數字欄空白送 null，讓伺服器回「格式不對」。
  function readForm(form, schema) {
    const out = {};
    schema.forEach((f) => {
      const el = _byKey(form, f.key);
      if (!el) return;
      if (f.type === "bool") out[f.key] = !!el.checked;
      else if (f.type === "number") out[f.key] = el.value.trim() === "" ? null : Number(el.value);
      else if (f.type === "color") out[f.key] = String(el.value || "").replace(/^#/, "").toUpperCase();
      else out[f.key] = el.value;
    });
    return out;
  }

  // 伺服器的 reason → 給人看的一句話。
  function errorText(field, reason) {
    switch (reason) {
      case "too_long": return t("pluginsSettingErrTooLong", { n: field ? field.max_length : "" });
      case "min": return t("pluginsSettingErrMin", { n: field ? field.min : "" });
      case "max": return t("pluginsSettingErrMax", { n: field ? field.max : "" });
      case "integer": return t("pluginsSettingErrInteger");
      case "option": return t("pluginsSettingErrOption");
      case "color": return t("pluginsSettingErrColor");
      case "control_chars": return t("pluginsSettingErrControl");
      default: return t("pluginsSettingErrType");
    }
  }

  // 照欄位名稱找元素（不用組選擇器，名稱不必跳脫）。
  function _byKey(form, key) {
    return [...form.querySelectorAll("[data-ps-key]")].find((el) => el.dataset.psKey === key) || null;
  }
  function _errFor(form, key) {
    const wrap = [...form.querySelectorAll("[data-ps-field]")].find((el) => el.dataset.psField === key);
    return wrap ? wrap.querySelector(".admin-ps-err") : null;
  }

  function _clearErrors(form) {
    form.querySelectorAll(".admin-ps-err").forEach((p) => { p.textContent = ""; });
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  }

  function _status(form, text, ok) {
    const el = form.querySelector("[data-ps-status]");
    if (!el) return;
    el.textContent = text;
    el.classList.toggle("is-error", ok === false);
  }

  async function _send(name, body) {
    const res = await window.csrfFetch(settingsUrl(name), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }

  function _bind(panel, name, data) {
    const form = panel.querySelector("form");
    const schema = data.schema || [];
    const busy = (on) => form.querySelectorAll("button").forEach((b) => { b.disabled = on; });

    async function submit(body) {
      _clearErrors(form);
      _status(form, "", null);
      busy(true);
      try {
        const r = await _send(name, body);
        if (r.ok) {
          // 表單重畫後焦點回到剛按的那顆按鈕，不會掉到頁面最上面。
          await load(panel, name, body.reset ? t("pluginsSettingsResetDone") : t("pluginsSettingsSaved"),
            body.reset ? "[data-ps-reset]" : 'button[type="submit"]');
          return;
        }
        if (r.data && r.data.code === "invalid_setting" && r.data.field) {
          const field = schema.find((f) => f.key === r.data.field);
          const el = _byKey(form, r.data.field);
          const err = _errFor(form, r.data.field);
          if (err) err.textContent = errorText(field, r.data.reason);
          if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); }
          _status(form, t("pluginsSettingsFixField"), false);
        } else if (r.status === 404) {
          _status(form, t("pluginsSettingsGone"), false);
        } else {
          _status(form, t("pluginsSettingsSaveFailed"), false);
        }
      } catch (_) {
        _status(form, t("pluginsSettingsSaveFailed"), false);
      } finally {
        busy(false);
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submit({ values: readForm(form, schema) });
    });
    form.querySelector("[data-ps-reset]").addEventListener("click", () => submit({ reset: true }));
  }

  // 讀設定、畫表單。statusText：畫好後顯示在按鈕旁（例如「已儲存」）；
  // focusSel：畫好後把焦點放回哪個元素。
  async function load(panel, name, statusText, focusSel) {
    const formId = panel.id || "ps";
    try {
      const res = await fetch(settingsUrl(name), { credentials: "same-origin" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      panel.innerHTML = renderForm(name, data, formId);
      _bind(panel, name, data);
      const form = panel.querySelector("form");
      if (focusSel) { const el = form.querySelector(focusSel); if (el) el.focus(); }
      // 狀態列是跟表單一起新插入的；晚一拍再填字，螢幕閱讀器才會念出來。
      if (statusText) setTimeout(() => _status(form, statusText, true), 50);
    } catch (_) {
      panel.innerHTML = `<p class="admin-ps-loadfail" role="alert">${esc(t("pluginsSettingsLoadFailed"))}</p>`;
    }
  }

  // 插件列上的「設定」按鈕：開／關列下方的面板。
  function toggle(btn) {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", open ? "false" : "true");
    panel.hidden = open;
    if (!open) {
      panel.innerHTML = `<p class="admin-ps-loading">${esc(t("pluginsSettingsLoading"))}</p>`;
      load(panel, btn.dataset.pluginName);
    }
  }

  // 全域復原寫回了某個插件的設定：開著的那個面板重讀一次。
  document.addEventListener("admin-undo-applied", (e) => {
    if (!e.detail || e.detail.area !== "plugin-settings") return;
    document.querySelectorAll(".admin-plugins-settings:not([hidden])").forEach((panel) => {
      const name = panel.dataset.pluginName;
      if (name) load(panel, name);
    });
  });

  // 面板 id：插件名稱逐字元轉成十六進位，不同名稱不會撞到同一個 id。
  function panelId(name) {
    return "plugin-settings-" + Array.from(String(name))
      .map((c) => c.codePointAt(0).toString(16)).join("-");
  }

  // 插件列表整個重畫（重新載入、解除安裝、重新展開）時，把原本開著的面板再打開。
  function openPanels(container) {
    return [...container.querySelectorAll(".admin-plugins-settings:not([hidden])")]
      .map((p) => p.dataset.pluginName);
  }
  function reopen(container, names) {
    (names || []).forEach((name) => {
      const btn = [...container.querySelectorAll(".admin-plugins-settings-btn")]
        .find((b) => b.dataset.pluginName === name);
      if (btn && btn.getAttribute("aria-expanded") !== "true") toggle(btn);
    });
  }

  window.AdminPluginSettings = {
    pickText, readForm, errorText, renderField, settingsUrl, toggle, toColorInput,
    panelId, openPanels, reopen,
  };
})();
