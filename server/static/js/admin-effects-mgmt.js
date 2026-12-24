/**
 * Admin Effects Management Section
 *
 * Extracted from admin.js to reduce file size.
 * Globals: csrfFetch (window.csrfFetch), showToast (window.showToast),
 *          ServerI18n (window.ServerI18n)
 */
(function () {
  "use strict";

  // Resolved lazily — these globals are set by admin.js which loads after this file
  function csrfFetch(url, opts) { return window.csrfFetch(url, opts); }
  function showToast(msg, ok) { return window.showToast(msg, ok); }
  var ServerI18n = window.ServerI18n;

  // Both style tags this module injects must carry the CSP nonce, or
  // `style-src-elem` drops them. Resolved per call because the nonce lives in
  // the served document, not in this file. admin-utils.js is loaded first
  // (admin.html:85), same as for every other module that uses AdminUtils.
  function styleTag(id, css) {
    return window.AdminUtils.styleTag(id, css);
  }

  let _effectModalRestoreFocusEl = null;

  function getEffectModalFocusableElements() {
    const modal = document.getElementById("effectEditModal");
    if (!modal) return [];
    return Array.from(
      modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (el) =>
        !el.hasAttribute("disabled") &&
        el.getAttribute("aria-hidden") !== "true"
    );
  }

  function handleEffectModalKeydown(event) {
    const modal = document.getElementById("effectEditModal");
    if (!modal || modal.classList.contains("hidden")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      hideEffectModal();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = getEffectModalFocusableElements();
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function hideEffectModal() {
    const modal = document.getElementById("effectEditModal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    modal.removeEventListener("keydown", handleEffectModalKeydown);
    if (_effectModalRestoreFocusEl) {
      _effectModalRestoreFocusEl.focus();
      _effectModalRestoreFocusEl = null;
    }
  }

  // ── Built-in effect animations (live card preview fallback) ─────────────────
  // These mirror the 8 bundled .dme files in server/effects/ with their default
  // params resolved. Used to render live animations on effect cards without an
  // HTTP round-trip per card. User .dme uploads use the lazy-fetch path below
  // to render via POST /admin/effects/preview, with results memoized.
  const _BUILTIN_EFFECT_ANIMATIONS = {
    blink: "dme-blink 0.6s step-start infinite",
    bounce: "dme-bounce 0.6s ease-in-out infinite",
    glow: "dme-glow-medium 1.2s ease-in-out infinite",
    rainbow: "dme-rainbow 2s linear infinite",
    shake: "dme-shake 0.25s ease-in-out infinite",
    spin: "dme-spin 1.5s linear infinite normal",
    wave: "dme-wave 0.5s ease-in-out infinite",
    zoom: "dme-zoom 0.8s ease-in-out infinite",
  };

  // F-104（design audit 2026-08-02）：「哪些效果是內建」的判定只活在
  // 這份名單。素材庫總覽借用這個 helper——它先前對 API 不存在的
  // e.builtin 欄位瞎猜，把八個內建效果全標成 USER，跟本頁的
  // built-in 標籤自相矛盾。
  window.AdminEffectsMeta = {
    isBuiltin: function (name) { return !!_BUILTIN_EFFECT_ANIMATIONS[name]; },
  };

  // ── User .dme card preview cache (P3-2 follow-up) ───────────────────────────
  // name -> { keyframes, animation, animationComposition, styleId } | "failed".
  const _userEffectCache = new Map();
  // Map of effect name -> Promise to dedupe in-flight fetches.
  const _userEffectFetches = new Map();

  function _injectUserEffectStyle(rendered) {
    if (!rendered || !rendered.styleId || !rendered.keyframes) return;
    const id = "dme-user-" + rendered.styleId;
    if (document.getElementById(id)) return;
    const styleEl = document.createElement("style");
    styleEl.id = id;
    styleEl.textContent = rendered.keyframes;
    document.head.appendChild(styleEl);
  }

  async function _loadUserEffectAnimation(name) {
    if (_userEffectCache.has(name)) return _userEffectCache.get(name);
    if (_userEffectFetches.has(name)) return _userEffectFetches.get(name);

    const promise = (async () => {
      try {
        const contentRes = await csrfFetch(`/admin/effects/${encodeURIComponent(name)}/content`);
        if (!contentRes.ok) throw new Error("content fetch failed");
        const contentData = await contentRes.json();
        const content = (contentData && contentData.content) || "";
        if (!content) throw new Error("empty content");

        const previewRes = await csrfFetch("/admin/effects/preview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content, params: {} }),
        });
        if (!previewRes.ok) throw new Error("preview failed");
        const rendered = await previewRes.json();
        if (!rendered || !rendered.animation) throw new Error("no animation");

        _injectUserEffectStyle(rendered);
        _userEffectCache.set(name, rendered);
        return rendered;
      } catch (_err) {
        _userEffectCache.set(name, "failed");
        return null;
      } finally {
        _userEffectFetches.delete(name);
      }
    })();

    _userEffectFetches.set(name, promise);
    return promise;
  }

  function _applyUserEffectToCard(card, rendered) {
    const demo = card.querySelector(".effect-demo-text");
    if (!demo) return;
    demo.style.animation = rendered.animation || "";
    if (rendered.animationComposition) {
      demo.style.animationComposition = rendered.animationComposition;
    }
    demo.style.animationPlayState = "paused";
    const observer = _getCardVisibilityObserver();
    if (observer) observer.observe(card);
  }

  // IntersectionObserver for pausing off-screen card animations.
  // Lazy-init so headless tests that never scroll still work.
  let _cardVisibilityObserver = null;
  function _getCardVisibilityObserver() {
    if (_cardVisibilityObserver) return _cardVisibilityObserver;
    if (typeof IntersectionObserver === "undefined") return null;
    _cardVisibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target.querySelector(".effect-demo-text");
          if (!el) return;
          // >=50% visible → running, else paused (backlog engineering note).
          el.style.animationPlayState =
            entry.intersectionRatio >= 0.5 ? "running" : "paused";
        });
      },
      { threshold: [0, 0.5, 1] }
    );
    return _cardVisibilityObserver;
  }

  // ── Preview helpers (IIFE scope so renderEffectsList can call them) ──────────
  let _previewDebounceTimer = null;

  function _buildPreviewParams(yamlContent) {
    const paramsContainer = document.getElementById("effectPreviewParams");
    if (!paramsContainer) return {};
    let parsed;
    try {
      const lines = yamlContent.split("\n");
      let inParams = false;
      let paramIndent = 0;
      let currentParam = null;
      let currentParamIndent = 0;
      const params = {};

      for (const line of lines) {
        const trimmed = line.trimStart();
        const indent = line.length - trimmed.length;

        if (trimmed.startsWith("params:")) {
          inParams = true;
          paramIndent = indent;
          continue;
        }
        if (!inParams) continue;
        if (trimmed === "" || trimmed.startsWith("#")) continue;
        if (indent <= paramIndent && !trimmed.startsWith("params:")) {
          inParams = false;
          continue;
        }

        const paramKeyMatch = trimmed.match(/^([a-zA-Z0-9_]+):\s*$/);
        if (paramKeyMatch && indent === paramIndent + 2) {
          currentParam = paramKeyMatch[1];
          currentParamIndent = indent;
          params[currentParam] = {};
          continue;
        }

        if (currentParam && indent > currentParamIndent) {
          const propMatch = trimmed.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);
          if (propMatch) {
            const key = propMatch[1];
            let val = propMatch[2].trim();
            if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
              val = val.slice(1, -1);
            }
            if (key !== "options") {
              const num = Number(val);
              params[currentParam][key] = isNaN(num) ? val : num;
            }
          }
          if (trimmed.startsWith("- value:")) {
            if (!params[currentParam].options) params[currentParam].options = [];
            const valMatch = trimmed.match(/^- value:\s*(.+)$/);
            if (valMatch) {
              let v = valMatch[1].trim();
              if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
                v = v.slice(1, -1);
              }
              params[currentParam].options.push({ value: v, label: v });
            }
          }
          if (trimmed.startsWith("label:") && params[currentParam].options && params[currentParam].options.length > 0) {
            const lMatch = trimmed.match(/^label:\s*(.+)$/);
            if (lMatch) {
              let lv = lMatch[1].trim();
              if ((lv.startsWith('"') && lv.endsWith('"')) || (lv.startsWith("'") && lv.endsWith("'"))) {
                lv = lv.slice(1, -1);
              }
              params[currentParam].options[params[currentParam].options.length - 1].label = lv;
            }
          }
        }
      }

      parsed = params;
    } catch (_) {
      parsed = {};
    }

    paramsContainer.innerHTML = "";
    const values = {};

    for (const [key, def] of Object.entries(parsed || {})) {
      const type = def.type || "float";
      const wrapper = document.createElement("div");
      wrapper.className = "flex flex-col gap-0.5";

      const label = document.createElement("label");
      label.className = "font-mono";
      label.style.cssText = "font-size:0.65rem;color:var(--color-text-muted)";
      label.textContent = `${key} (${type})`;
      wrapper.appendChild(label);

      if (type === "select" && Array.isArray(def.options)) {
        const sel = document.createElement("select");
        sel.className = "admin-ui-select";
        sel.style.cssText = "font-size:13px;padding:4px 8px";
        sel.dataset.paramKey = key;
        for (const opt of def.options) {
          const o = document.createElement("option");
          o.value = opt.value;
          o.textContent = opt.label || opt.value;
          if (opt.value === String(def.default)) o.selected = true;
          sel.appendChild(o);
        }
        values[key] = String(def.default || (def.options[0] && def.options[0].value) || "");
        sel.addEventListener("change", () => {
          _triggerPreviewDebounced();
        });
        wrapper.appendChild(sel);
      } else {
        const min = def.min != null ? def.min : 0;
        const max = def.max != null ? def.max : 10;
        const step = def.step != null ? def.step : (type === "int" ? 1 : 0.1);
        const defaultVal = def.default != null ? def.default : min;

        const row = document.createElement("div");
        row.className = "flex items-center gap-2";

        const input = document.createElement("input");
        input.type = "range";
        input.min = min;
        input.max = max;
        input.step = step;
        input.value = defaultVal;
        input.dataset.paramKey = key;
        input.className = "flex-1";
        input.style.accentColor = "var(--color-primary)";

        const valDisplay = document.createElement("span");
        valDisplay.className = "font-mono";
        valDisplay.style.cssText = "font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right";
        valDisplay.textContent = String(defaultVal);

        input.addEventListener("input", () => {
          valDisplay.textContent = input.value;
          _triggerPreviewDebounced();
        });

        row.appendChild(input);
        row.appendChild(valDisplay);
        wrapper.appendChild(row);
        values[key] = defaultVal;
      }

      paramsContainer.appendChild(wrapper);
    }

    return values;
  }

  function _getPreviewParams() {
    const paramsContainer = document.getElementById("effectPreviewParams");
    if (!paramsContainer) return {};
    const params = {};
    paramsContainer.querySelectorAll("[data-param-key]").forEach((el) => {
      params[el.dataset.paramKey] = el.type === "range" ? Number(el.value) : el.value;
    });
    return params;
  }

  async function _previewEffect() {
    const textarea = document.getElementById("effectEditModalTextarea");
    const previewText = document.getElementById("effectPreviewText");
    const previewStyle = document.getElementById("effectPreviewStyle");
    const previewError = document.getElementById("effectPreviewError");
    if (!textarea || !previewText || !previewStyle) return;

    const content = textarea.value;
    if (!content || content === ServerI18n.t("effectLoadContent") || content === ServerI18n.t("effectsNetworkError")) return;

    const params = _getPreviewParams();
    previewError?.classList.add("hidden");

    try {
      const res = await csrfFetch("/admin/effects/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, params }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        previewStyle.textContent = data.keyframes || "";
        previewText.style.animation = data.animation || "none";
        previewText.style.animationComposition = data.animationComposition || "";
      } else {
        previewText.style.animation = "none";
        previewStyle.textContent = "";
        if (previewError) {
          previewError.textContent = data.error || ServerI18n.t("previewFailed");
          previewError.classList.remove("hidden");
        }
      }
    } catch (_) {
      previewText.style.animation = "none";
      previewStyle.textContent = "";
      if (previewError) {
        previewError.textContent = ServerI18n.t("effectsNetworkError");
        previewError.classList.remove("hidden");
      }
    }
  }

  function _triggerPreviewDebounced() {
    clearTimeout(_previewDebounceTimer);
    _previewDebounceTimer = setTimeout(() => _previewEffect(), 500);
  }

  async function initEffectsManagement() {
    // ── Inject Effect Edit Modal (fixed overlay) ──────────────────────────────
    if (!document.getElementById("effectEditModal")) {
      document.body.insertAdjacentHTML("beforeend", `
        <div id="effectEditModal" role="dialog" aria-modal="true" aria-labelledby="effectEditModalTitle" aria-describedby="effectEditModalFile" class="hidden fixed inset-0 z-[9999] items-center justify-content-center" style="background:rgba(0,0,0,0.72);">
          <div class="rounded-2xl w-full max-w-[1100px] mx-4 shadow-2xl flex flex-col max-h-[88vh] overflow-hidden" style="background:var(--color-bg-deep);border:1px solid var(--admin-line)">
            <div class="flex items-center justify-between px-5 py-4 shrink-0" style="border-bottom:1px solid var(--admin-line)">
              <div>
                <p id="effectEditModalTitle" class="font-bold text-sm m-0" style="color:var(--color-text-strong)"></p>
                <p id="effectEditModalFile" class="font-mono mt-0.5 m-0" style="font-size:0.7rem;color:var(--color-text-muted)"></p>
              </div>
              <button id="effectEditModalClose" title="Close" aria-label="Close" class="bg-transparent border-none cursor-pointer p-1 rounded flex items-center leading-none transition-colors" style="color:var(--color-text-muted)">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div class="flex-1 overflow-hidden flex min-h-0">
              <div class="flex-1 overflow-hidden px-5 py-4 min-h-0 flex flex-col">
                <textarea id="effectEditModalTextarea"
                  class="w-full flex-1 min-h-[300px] text-xs font-mono rounded-lg p-3 resize-none outline-none block"
                  style="background:var(--color-bg-elevated);color:var(--color-text-secondary);border:1px solid var(--admin-line)"
                  spellcheck="false"></textarea>
              </div>
              <div id="effectPreviewPane" class="w-[360px] shrink-0 px-4 py-4 flex flex-col gap-3 overflow-y-auto" style="border-left:1px solid var(--admin-line)">
                <div class="flex items-center justify-between">
                  <p class="text-xs font-semibold m-0" style="color:var(--color-text-muted)">${ServerI18n.t("livePreviewLabel")}</p>
                  <button id="effectPreviewRefreshBtn" class="admin-ui-action admin-fx-preview-refresh">${ServerI18n.t("refresh")}</button>
                </div>
                <div id="effectPreviewBox" style="background:var(--color-bg-elevated);padding:20px;border-radius:8px;display:flex;align-items:center;justify-content:center;min-height:80px;">
                  <span id="effectPreviewText" style="font-size:34px;color:var(--color-text-strong);display:inline-block;">${ServerI18n.t("previewText")}</span>
                </div>
                ${styleTag("effectPreviewStyle", "")}
                <div id="effectPreviewParams" class="flex flex-col gap-2"></div>
                <p id="effectPreviewError" class="text-xs m-0 hidden" style="color: var(--color-ink-error)"></p>
              </div>
            </div>
            <div class="flex justify-end gap-2 px-5 py-3 shrink-0" style="border-top:1px solid var(--admin-line)">
              <button id="effectEditModalCancel" class="admin-ui-action admin-fx-modal-action">${ServerI18n.t("cancel")}</button>
              <button id="effectEditModalSave" class="admin-ui-action is-primary admin-fx-modal-action">${ServerI18n.t("saveChanges")}</button>
            </div>
          </div>
        </div>
      `);

      // ── Modal close handlers ───────────────────────────────────────────
      document.getElementById("effectEditModalClose").addEventListener("click", hideEffectModal);
      document.getElementById("effectEditModalCancel").addEventListener("click", hideEffectModal);
      document.getElementById("effectEditModal").addEventListener("click", (e) => {
        if (e.target === e.currentTarget) hideEffectModal();
      });

      // Textarea input -> rebuild params + debounced preview
      document.getElementById("effectEditModalTextarea").addEventListener("input", () => {
        const textarea = document.getElementById("effectEditModalTextarea");
        if (textarea) {
          _buildPreviewParams(textarea.value);
          _triggerPreviewDebounced();
        }
      });

      // Refresh button
      document.getElementById("effectPreviewRefreshBtn").addEventListener("click", () => {
        _previewEffect();
      });

      // ── Modal save handler ─────────────────────────────────────────────
      document.getElementById("effectEditModalSave").addEventListener("click", async () => {
        const modal = document.getElementById("effectEditModal");
        const textarea = document.getElementById("effectEditModalTextarea");
        const saveBtn = document.getElementById("effectEditModalSave");
        const name = modal?.dataset.effectName;
        if (!name || !textarea) return;
        saveBtn.disabled = true;
        try {
          const res = await csrfFetch("/admin/effects/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, content: textarea.value }),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok) {
            showToast(data.message || ServerI18n.t("effectSaveFallback"), true);
            hideEffectModal();
            await fetchEffectsAdmin();
          } else {
            showToast(data.error || ServerI18n.t("saveFailed"), false);
          }
        } catch (_) {
          showToast(ServerI18n.t("effectsNetworkError"), false);
        } finally {
          saveBtn.disabled = false;
        }
      });
    }

    await fetchEffectsAdmin();

    document.getElementById("effectReloadBtn")?.addEventListener("click", async () => {
      const btn = document.getElementById("effectReloadBtn");
      if (btn) btn.disabled = true;
      try {
        const res = await csrfFetch("/admin/effects/reload", { method: "POST" });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          showToast(data.message || ServerI18n.t("effectsReloadFallback"));
          await fetchEffectsAdmin();
        } else {
          showToast(data.error || ServerI18n.t("reloadFailed"), false);
        }
      } catch (_) {
        showToast(ServerI18n.t("effectsNetworkError"), false);
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    async function _uploadEffectFile(file) {
      if (!file) return;
      const formData = new FormData();
      formData.append("effectfile", file);
      try {
        const res = await csrfFetch("/admin/effects/upload", { method: "POST", body: formData });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          showToast(data.message || ServerI18n.t("effectUploadFallback"));
          await fetchEffectsAdmin();
        } else {
          showToast(data.error || ServerI18n.t("uploadFailed"), false);
        }
      } catch (_) {
        showToast(ServerI18n.t("effectsNetworkError"), false);
      }
    }

    // 防重綁：route 重套會重跑 init，重複的 change 監聽會讓一次選檔
    // 打出兩發 POST（實測抓到）。dataset 旗標保證只綁一次。
    const _upInput = document.getElementById("effectUploadInput");
    const _upFresh = _upInput && !_upInput.dataset.uploadWired;
    if (_upFresh) _upInput.dataset.uploadWired = "1";
    (_upFresh ? _upInput : null)?.addEventListener("change", async (e) => {
      await _uploadEffectFile(e.target.files?.[0]);
      e.target.value = "";
    });

    // 2026-07-30 流程重排：大 dropzone 退役（低頻動作不佔圖書館上方），
    // 拖放目標升級為整個效果庫區塊——拖檔進來任何位置都收，
    // is-drag 高亮打在整區上。點擊上傳走工具列的 label（同一個 input）。
    const dropTarget = document.getElementById("sec-effects-mgmt");
    if (dropTarget) {
      let depth = 0;
      const onEnter = (e) => { e.preventDefault(); depth++; dropTarget.classList.add("is-drag"); };
      const onOver = (e) => { e.preventDefault(); };
      const onLeave = (e) => {
        e.preventDefault(); depth = Math.max(0, depth - 1);
        if (depth === 0) dropTarget.classList.remove("is-drag");
      };
      const onDrop = async (e) => {
        e.preventDefault(); depth = 0;
        dropTarget.classList.remove("is-drag");
        const file = e.dataTransfer?.files?.[0];
        if (!file) return;
        if (!/\.(dme|dme\.zip)$/i.test(file.name)) {
          showToast(ServerI18n.t("fxToastBadExt"), false);
          return;
        }
        await _uploadEffectFile(file);
      };
      dropTarget.addEventListener("dragenter", onEnter);
      dropTarget.addEventListener("dragover", onOver);
      dropTarget.addEventListener("dragleave", onLeave);
      dropTarget.addEventListener("drop", onDrop);
    }
  }

  // ── Category detection + filter state ───────────────────────────────────────
  function detectCategory(name) {
    const n = (name || "").toLowerCase();
    if (n.startsWith("glow") || n.includes("neon")) return "GLOW";
    if (n.startsWith("shake")) return "SHAKE";
    if (n.startsWith("wave") || n.startsWith("spin") || n.startsWith("bounce") || n.startsWith("zoom") || n.startsWith("fire") || n.includes("motion")) return "MOTION";
    if (n.startsWith("rainbow") || n.startsWith("blink") || n.includes("color")) return "COLOR";
    if (n.startsWith("type") || n.includes("text")) return "TEXT";
    return "MISC";
  }

  const _effectsState = {
    all: [],
    filter: "ALL",
    selected: null,
  };

  async function fetchEffectsAdmin() {
    const container = document.getElementById("effectsList");
    if (!container) return;
    try {
      const res = await csrfFetch("/admin/effects");
      if (!res.ok) {
        container.innerHTML = '<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">' + ServerI18n.t("effectsLoadFailed") + '</span>';
        return;
      }
      const data = await res.json();
      _effectsState.all = data.effects || [];
      renderFilterRow();
      renderEffectsList();
    } catch (_) {
      container.innerHTML = '<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">' + ServerI18n.t("effectsNetworkError") + '</span>';
    }
  }

  function renderFilterRow() {
    const row = document.getElementById("effectsFilterRow");
    if (!row) return;
    const counts = { GLOW: 0, MOTION: 0, COLOR: 0, SHAKE: 0, TEXT: 0, MISC: 0 };
    _effectsState.all.forEach((e) => { counts[detectCategory(e.name)] += 1; });
    const total = _effectsState.all.length;
    // v8（2026-08-19 設計稿 07）：分類 chip 的標籤改吃 i18n。GLOW/MOTION/
    // SHAKE 這些是效果分類的內部 key，不該直接當標籤給主持人看。
    const chips = [
      ["ALL", ServerI18n.t("fxChipAll"), total],
      ["GLOW", ServerI18n.t("fxCatGlow"), counts.GLOW],
      ["MOTION", ServerI18n.t("fxCatMotion"), counts.MOTION],
      ["COLOR", ServerI18n.t("fxCatColor"), counts.COLOR],
      ["SHAKE", ServerI18n.t("fxCatShake"), counts.SHAKE],
      ["TEXT", ServerI18n.t("fxCatText"), counts.TEXT],
    ];
    if (counts.MISC > 0) chips.push(["MISC", ServerI18n.t("fxCatMisc"), counts.MISC]);
    // TPL-B 工具列：chips 與 Reload 同列。重繪只換 chips，
    // spacer 與 Reload（含其事件監聽）原地保留。
    const chipsHtml = chips.map(([key, label, n]) => {
      const active = _effectsState.filter === key ? "is-active" : "";
      return `<span class="hud-filter-chip ${active}" data-effect-filter="${key}">${label} ${n}</span>`;
    }).join("");
    const keep = row.querySelector("[data-toolbar-spacer]");
    if (keep) {
      row.querySelectorAll("[data-effect-filter]").forEach((c) => c.remove());
      keep.insertAdjacentHTML("beforebegin", chipsHtml);
    } else {
      row.innerHTML = chipsHtml;
    }
    row.querySelectorAll("[data-effect-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        _effectsState.filter = chip.dataset.effectFilter;
        renderFilterRow();
        renderEffectsList();
      });
    });
  }

  // v5 Batch 12-5: hydrate the "LIBRARY STATS" card per
  // batch12-effects.jsx. Called from renderEffectsList every refresh
  // so the numbers stay in sync with the list above.
  function _updateLibraryStats(all) {
    const set = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val == null ? "—" : String(val);
    };
    const total = all.length;
    const active = all.filter((e) => e.enabled !== false).length;
    const cats = new Set(all.map((e) => detectCategory(e.name)));
    const user = all.filter((e) => !_BUILTIN_EFFECT_ANIMATIONS[e.name]).length;
    set("[data-eflib-total]", total);
    set("[data-eflib-active]", active);
    set("[data-eflib-cats]", cats.size);
    set("[data-eflib-user]", user);
  }

  function renderEffectsList() {
    const container = document.getElementById("effectsList");
    if (!container) return;
    const all = _effectsState.all;
    _updateLibraryStats(all);
    const filtered = _effectsState.filter === "ALL"
      ? all
      : all.filter((e) => detectCategory(e.name) === _effectsState.filter);

    if (!filtered.length) {
      container.innerHTML =
        '<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">' +
        (all.length ? ServerI18n.t("fxNoFilterMatch") : ServerI18n.t("noEffectsLoaded")) +
        '</span>';
      return;
    }
    // Disconnect previous observer before re-rendering — cards get rebuilt.
    if (_cardVisibilityObserver) {
      _cardVisibilityObserver.disconnect();
    }

    container.innerHTML = "";
    filtered.forEach((eff) => {
      const cat = detectCategory(eff.name);
      const previewClass = cat === "GLOW" ? "is-glow" : cat === "COLOR" ? "is-color" : cat === "TEXT" ? "is-text" : "";
      const builtinAnim = _BUILTIN_EFFECT_ANIMATIONS[eff.name] || "";
      const isBuiltin = !!builtinAnim;

      const card = document.createElement("div");
      card.className = "hud-effect-card" + (_effectsState.selected === eff.name ? " is-selected" : "");
      card.dataset.effectName = eff.name;
      card.title = [eff.description, ServerI18n.t("fxFileTitle", { name: eff.filename })].filter(Boolean).join("\n");

      var _ek = "effect_" + eff.name;
      const label = ServerI18n.t(_ek) !== _ek ? ServerI18n.t(_ek) : (eff.label || eff.name);
      const author = ServerI18n.t(isBuiltin ? "fxAuthorBuiltin" : "fxAuthorUser");

      // Live-animated demo text. Paused by default; IntersectionObserver flips
      // to running when card is ≥50% visible. Built-ins use the precomputed
      // shorthand; user .dme effects start static and have their animation
      // injected after the preview API responds.
      const demoStyle = builtinAnim
        ? `animation:${builtinAnim};animation-play-state:paused;`
        : "";

      card.innerHTML = `
        <div class="hud-effect-card-preview effect-card-preview ${previewClass}"><span class="effect-demo-text" style="${demoStyle}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${escapeHtml(label)}</div>
          <div class="hud-effect-card-meta">${escapeHtml(ServerI18n.t("fxCardMeta", { cat: ServerI18n.t("fxCat" + cat.charAt(0) + cat.slice(1).toLowerCase()) || cat, author: author }))}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">${ServerI18n.t("enabled")}</span>
          <button type="button" class="admin-ui-action" data-role="fire">${ServerI18n.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${ServerI18n.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${ServerI18n.t("lbDelete")}</button>
        </div>
      `;
      container.appendChild(card);

      if (builtinAnim) {
        // Built-in effects: observe visibility immediately.
        const observer = _getCardVisibilityObserver();
        if (observer) observer.observe(card);
      } else {
        // User .dme: lazy-fetch keyframes + animation, then apply + observe.
        const cached = _userEffectCache.get(eff.name);
        if (cached && cached !== "failed") {
          _injectUserEffectStyle(cached);
          _applyUserEffectToCard(card, cached);
        } else if (cached !== "failed") {
          _loadUserEffectAnimation(eff.name).then((rendered) => {
            if (!rendered) return;
            const fresh = container.querySelector(
              `.hud-effect-card[data-effect-name="${CSS.escape(eff.name)}"]`
            );
            if (fresh) _applyUserEffectToCard(fresh, rendered);
          });
        }
      }

      // Card click: select + load inspector
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-role]")) return;
        selectEffect(eff);
      });
      const fireBtn = card.querySelector('[data-role="fire"]');
      fireBtn.addEventListener("click", async () => {
        if (fireBtn.disabled) return;
        fireBtn.disabled = true;
        try {
          const res = await csrfFetch("/admin/effects/" + encodeURIComponent(eff.name) + "/fire", { method: "POST" });
          const result = await res.json();
          if (!res.ok || !result.fired) throw new Error(result.error || ServerI18n.t("updateFailed"));
          showToast(ServerI18n.t("effectBroadcastSent"), true);
        } catch (err) {
          showToast(err.message || ServerI18n.t("effectsNetworkError"), false);
        } finally {
          fireBtn.disabled = false;
        }
      });
      const editBtn = card.querySelector('[data-role="edit"]');
      const delBtn = card.querySelector('[data-role="delete"]');

      // ── Edit -> open modal
      editBtn.addEventListener("click", async () => {
        const modal = document.getElementById("effectEditModal");
        const titleEl = document.getElementById("effectEditModalTitle");
        const fileEl = document.getElementById("effectEditModalFile");
        const textarea = document.getElementById("effectEditModalTextarea");
        const saveBtn = document.getElementById("effectEditModalSave");
        if (!modal) return;
        _effectModalRestoreFocusEl =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        titleEl.textContent = eff.label || eff.name;
        fileEl.textContent = eff.filename;
        textarea.value = ServerI18n.t("effectLoadContent");
        textarea.disabled = true;
        saveBtn.disabled = true;
        modal.dataset.effectName = eff.name;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        modal.addEventListener("keydown", handleEffectModalKeydown);
        textarea.focus();
        // Reset preview pane
        const previewText = document.getElementById("effectPreviewText");
        const previewStyle = document.getElementById("effectPreviewStyle");
        const previewError = document.getElementById("effectPreviewError");
        const previewParams = document.getElementById("effectPreviewParams");
        if (previewText) previewText.style.animation = "none";
        if (previewStyle) previewStyle.textContent = "";
        if (previewError) previewError.classList.add("hidden");
        if (previewParams) previewParams.innerHTML = "";

        try {
          const res = await csrfFetch(`/admin/effects/${encodeURIComponent(eff.name)}/content`);
          const data = await res.json().catch(() => ({}));
          if (res.ok) {
            textarea.value = data.content || "";
            textarea.disabled = false;
            saveBtn.disabled = false;
            textarea.focus();
            _buildPreviewParams(textarea.value);
            _previewEffect();
          } else {
            textarea.value = data.error || ServerI18n.t("effectLoadContentFailed");
            showToast(data.error || ServerI18n.t("effectLoadContentFailed"), false);
          }
        } catch (_) {
          textarea.value = ServerI18n.t("effectsNetworkError");
          showToast(ServerI18n.t("effectsNetworkError"), false);
        }
      });

      // ── Delete handler
      delBtn.addEventListener("click", async () => {
        // 2026-05-18 design v4-r2 DeleteConfirm: use HudConfirm modal if
        const effName = eff.label || eff.name;
        const ok = await window.HudConfirm?.open({
              icon: "⊗",
              title: ServerI18n.t("fxDeleteTitle"),
              subtitle: ServerI18n.t("cfmSubDeleteUndone"),
              severity: "danger",
              body: `
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${ServerI18n.t("fxDeleteBody", { name: `<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${effName}.dme</span>` })}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${ServerI18n.t("fxDeleteWarn")}
                </div>`,
              confirmLabel: ServerI18n.t("fxDeleteConfirm"),
              cancelLabel: ServerI18n.t("cancel"),
              width: 400,
            });
        if (!ok) return;
        try {
          const res = await csrfFetch("/admin/effects/delete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: eff.name }),
          });
          const d = await res.json().catch(() => ({}));
          if (res.ok) {
            showToast(d.message || ServerI18n.t("effectDeleteFallback"), true);
            await fetchEffectsAdmin();
          } else {
            showToast(d.error || ServerI18n.t("deleteFailed"), false);
          }
        } catch (_) {
          showToast(ServerI18n.t("effectsNetworkError"), false);
        }
      });
    });
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ── DS-004 · Effect Parameter Panel helpers ──────────────────────────────

  function _parseEffectYaml(content) {
    const result = { name: "", label: "", description: "", params: [] };
    if (!content) return result;
    const lines = content.split("\n");
    let mode = "top";
    let currentParam = null;

    for (const rawLine of lines) {
      const stripped = rawLine.replace(/\r$/, "");
      const trimmed = stripped.trimStart();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const indent = stripped.length - trimmed.length;

      if (indent === 0) {
        mode = "top";
        if (currentParam) { result.params.push(currentParam); currentParam = null; }
        if (trimmed === "params:") { mode = "params"; continue; }
        const m = trimmed.match(/^([a-z_]+):\s*(.+)$/);
        if (m) {
          if (m[1] === "name") result.name = m[2].trim();
          else if (m[1] === "label") result.label = m[2].trim();
          else if (m[1] === "description") result.description = m[2].trim();
        }
        continue;
      }

      if (mode !== "params" && mode !== "param-fields" && mode !== "options") continue;

      if (indent === 2 && (mode === "params" || mode === "param-fields" || mode === "options")) {
        if (currentParam) { result.params.push(currentParam); currentParam = null; }
        const m = trimmed.match(/^(\w+):$/);
        if (m) { currentParam = { key: m[1] }; mode = "param-fields"; }
        continue;
      }

      if (indent === 4 && mode === "param-fields" && currentParam) {
        const m = trimmed.match(/^(\w+):\s*(.*)$/);
        if (m) {
          const k = m[1], v = m[2].trim();
          if (k === "label") currentParam.label = v;
          else if (k === "type") currentParam.type = v;
          else if (k === "default") currentParam.default = v;
          else if (k === "min") currentParam.min = parseFloat(v);
          else if (k === "max") currentParam.max = parseFloat(v);
          else if (k === "step") currentParam.step = parseFloat(v);
          else if (k === "options") { currentParam.options = []; mode = "options"; }
        }
        continue;
      }

      if (mode === "options" && currentParam && indent >= 6) {
        const mv = trimmed.match(/^-\s*value:\s*(.+)$/);
        if (mv) { if (!currentParam.options) currentParam.options = []; currentParam.options.push({ value: mv[1].trim(), label: mv[1].trim() }); }
        const ml = trimmed.match(/^label:\s*(.+)$/);
        if (ml && currentParam.options && currentParam.options.length > 0) {
          currentParam.options[currentParam.options.length - 1].label = ml[1].trim();
        }
      }
    }

    if (currentParam) result.params.push(currentParam);
    return result;
  }

  function _extractEffectAnimation(yamlContent, parsedYaml) {
    const kfMatch = yamlContent.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms);
    let keyframes = kfMatch ? kfMatch[1] : "";
    const animMatch = yamlContent.match(/^animation:\s*["']?(.+?)["']?\s*$/m);
    let animTemplate = animMatch ? animMatch[1].trim() : "";
    for (const p of parsedYaml.params) {
      const val = p.default !== undefined ? p.default : "";
      const re = new RegExp(`\\{${p.key}\\}`, "g");
      keyframes = keyframes.replace(re, val);
      animTemplate = animTemplate.replace(re, val);
    }
    return { keyframes, animation: animTemplate };
  }

  function _computeWarnTone(category, params) {
    if (category === "COLOR") {
      const dur = params.find((p) => p.key === "duration");
      if (dur && dur.default) {
        const d = parseFloat(dur.default);
        if (d < 0.25) return "crimson";
        if (d < 0.33) return "amber";
      }
    }
    if (category === "MOTION") {
      const h = params.find((p) => p.key === "height");
      if (h && h.default) {
        const v = parseFloat(h.default);
        if (v > 30) return "crimson";
        if (v > 24) return "amber";
      }
    }
    return "lime";
  }

  function _getWarnText(category, tone) {
    if (category === "COLOR") {
      if (tone === "crimson") return ServerI18n.t("fxHintFlashBlock");
      if (tone === "amber")   return ServerI18n.t("fxHintFlashWarn");
      return ServerI18n.t("fxHintFlashOk");
    }
    if (tone === "crimson") return ServerI18n.t("fxHintAmpBlock");
    if (tone === "amber")   return ServerI18n.t("fxHintAmpWarn");
    return ServerI18n.t("fxHintAmpOk");
  }

  function _renderEffectParamPanel(eff, yamlContent) {
    const parsed = _parseEffectYaml(yamlContent);
    const { keyframes, animation } = _extractEffectAnimation(yamlContent, parsed);
    const category = detectCategory(eff.name);
    const numericParams = parsed.params.filter((p) => p.type !== "select");
    const selectParams  = parsed.params.filter((p) => p.type === "select");
    const tone = _computeWarnTone(category, parsed.params);
    const warnLabel = tone === "crimson" ? "BLOCK" : tone === "amber" ? "WARN" : "OK";
    const warnText  = _getWarnText(category, tone);

    // Inline animation CSS for preview cells
    const animId  = "fx-anim-" + eff.name.replace(/[^a-z0-9]/gi, "-");
    const previewCSS = (keyframes && animation)
      ? styleTag(animId, keyframes)
      : "";
    const animAttr = animation ? `animation:${animation};animation-play-state:running;` : "";

    // §1 sliders
    let slidersHTML = numericParams.map((p) => {
      const val = parseFloat(p.default) || 0;
      const mn  = p.min ?? 0;
      const mx  = p.max ?? 100;
      const pct = Math.max(0, Math.min(100, ((val - mn) / (mx - mn)) * 100));
      const unitMatch = (p.label || "").match(/\(([^)]+)\)$/);
      const unit = unitMatch ? unitMatch[1] : "";
      const labelText = p.label || p.key;
      return `<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${escapeHtml(labelText)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${val}<span style="color:var(--color-text-muted);margin-left:2px">${escapeHtml(unit)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${pct}%"></div>
          <div class="fx-slider-knob" style="left:${pct}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${mn}${escapeHtml(unit)}</span><span>${mx}${escapeHtml(unit)}</span>
        </div>
      </div>`;
    }).join("") || `<span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("fxNoNumericParams")}</span>`;

    // §2 select/radio
    let selectHTML = selectParams.map((p) => {
      const options = p.options || [];
      const def = String(p.default || "");
      const btns = options.map((o) =>
        `<span class="fx-radio-btn${(o.value === def || o.label === def) ? " is-active" : ""}">${escapeHtml(o.label)}</span>`
      ).join("");
      return `<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${escapeHtml(p.label || p.key)}</div>
        <div class="fx-radio-group">${btns || "<span>—</span>"}</div>
      </div>`;
    }).join("");

    // Preview cells
    const previewCells = ["dark", "light", "photo"].map((bg) => {
      const textColor = bg === "light" ? "#0F172A" : "#ffffff";
      return `<div class="fx-preview-cell is-${bg}">
        <span class="fx-preview-bg-label">${bg.toUpperCase()}</span>
        <span class="fx-preview-text" style="${animAttr}color:${textColor}">ABC</span>
      </div>`;
    }).join("");

    let html = `${previewCSS}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${ServerI18n.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${slidersHTML}</div>
      </div>`;

    if (selectHTML) {
      html += `<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${ServerI18n.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${selectHTML}</div>
      </div>`;
    }

    html += `<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${ServerI18n.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${previewCells}</div>
      </div>
      <div class="fx-warn-box${tone !== "lime" ? " is-" + tone : ""}">
        <span class="fx-warn-chip${tone !== "lime" ? " is-" + tone : ""}">${warnLabel}</span>
        <span class="fx-warn-text">${escapeHtml(warnText)}</span>
      </div>
    </div>`;

    return html;
  }

  async function selectEffect(eff) {
    _effectsState.selected = eff.name;
    const inspector = document.getElementById("effectsInspector");
    const titleEl = document.getElementById("effectsInspectorTitle");
    const kicker = document.getElementById("effectsInspectorKicker");
    const body = document.getElementById("effectsInspectorBody");
    if (!inspector) return;
    // F-108（design audit 磨光項）：RELOAD/EDIT 初始 disabled，首次選取解鎖
    document.getElementById("effectsInspectorReload")?.removeAttribute("disabled");
    document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled");
    if (titleEl) titleEl.textContent = eff.label || eff.name;
    if (kicker) kicker.textContent = "LOADING";
    if (body) {
      body.className = "hud-inspector-body";
      body.textContent = "# " + ServerI18n.t("fxYamlLoading");
    }

    // mark selected card
    document.querySelectorAll(".hud-effect-card").forEach((c) => {
      c.classList.toggle("is-selected", c.dataset.effectName === eff.name);
    });

    try {
      const res = await csrfFetch(`/admin/effects/${encodeURIComponent(eff.name)}/content`);
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const yamlContent = data.content || "";
        if (body) {
          body.className = "hud-inspector-body has-param-panel";
          body.innerHTML = _renderEffectParamPanel(eff, yamlContent);
        }
        if (kicker) kicker.textContent = detectCategory(eff.name);
      } else {
        if (body) {
          body.className = "hud-inspector-body";
          body.textContent = "# " + (data.error || ServerI18n.t("effectLoadContentFailed"));
        }
        if (kicker) kicker.textContent = "ERROR";
      }
    } catch (_) {
      if (body) {
        body.className = "hud-inspector-body";
        body.textContent = "# " + ServerI18n.t("effectsNetworkError");
      }
      if (kicker) kicker.textContent = "NETWORK";
    }
  }

  function wireInspectorButtons() {
    const reloadBtn = document.getElementById("effectsInspectorReload");
    const editBtn = document.getElementById("effectsInspectorEdit");
    reloadBtn?.addEventListener("click", async () => {
      if (!_effectsState.selected) {
        showToast(ServerI18n.t("fxSelectFirst"), false);
        return;
      }
      const eff = _effectsState.all.find((e) => e.name === _effectsState.selected);
      if (eff) await selectEffect(eff);
    });
    editBtn?.addEventListener("click", () => {
      if (!_effectsState.selected) {
        showToast(ServerI18n.t("fxSelectFirst"), false);
        return;
      }
      const card = document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(_effectsState.selected)}"]`);
      card?.querySelector('[data-role="edit"]')?.click();
    });
  }

  // Wire inspector once after initial DOM injection
  const _inspectorObserver = new MutationObserver(() => {
    if (document.getElementById("effectsInspector") && !document.getElementById("effectsInspector").dataset.wired) {
      document.getElementById("effectsInspector").dataset.wired = "1";
      wireInspectorButtons();
    }
  });
  _inspectorObserver.observe(document.body, { childList: true, subtree: true });

  // ── 特效頁外殼與總開關 ─────────────────────────────────────────────
  // 2026-12-22 從 admin.js 搬來：markup 與行為放同一處。admin.js 每次重建
  // 控制台外殼時呼叫 renderPage，接著在閒置時呼叫 init 載入效果庫。

  function _masterToggleHtml(enabled) {
    const t = (k) => ServerI18n.t(k);
    // Effects master switch — TPL-B 細開關列（2026-07-30 版型樣板頁 1）。
    // 總開關是頁面第一列的全寬細列，開關狀態文字就地顯示。
    return `
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${t("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${enabled}">${enabled ? t("effectsEnabledMsg") : t("effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${enabled}" aria-label="${t("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${enabled ? "checked" : ""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`;
  }

  function _libraryHtml() {
    const t = (k) => ServerI18n.t(k);
    // Effects Management — AdminEffectsPage layout (1fr + 340px YAML inspector)
    // v8（設計稿 07 · R5）：頁首只用一句「N / M 開放給觀眾」；data-eflib-*
    // 契約保留在那一句裡。上傳是工具列動作（label 觸發 #effectUploadInput），
    // 拖放目標是整個 main 區。
    return `
      <div id="sec-effects-mgmt" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${t("adminRouteTitle_effects")}</h2>
          <p class="admin-ui-page-note">${t("fxPageNote")}</p>
          <div class="admin-ui-page-actions">
            <span class="admin-ui-summary"><span data-eflib-active>—</span> / <span data-eflib-total>—</span> ${t("fxOpenToAudience")}</span>
            <span hidden data-eflib-cats>—</span><span hidden data-eflib-user>—</span>
          </div>
        </div>
        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:16px">
            <div class="hud-filter-row admin-effects-toolbar" id="effectsFilterRow">
              <span class="hud-filter-chip is-active" data-effect-filter="ALL">${t("fxChipAll")} —</span>
              <span class="admin-effects-toolbar__spacer" data-toolbar-spacer></span>
              <label for="effectUploadInput" class="admin-ui-action is-primary admin-effects-action admin-effects-upload-btn" title="${t("fxUploadTitle")}">${t("fxUploadBtn")}</label>
              <input type="file" id="effectUploadInput" accept=".dme" class="hidden">
              <button id="effectReloadBtn" class="admin-ui-action admin-effects-action" type="button">${t("reload")}</button>
            </div>
            <div id="effectsList" class="hud-effects-grid">
              <span class="text-xs" style="color:var(--admin-text-dim);grid-column:1 / -1">${t("loadingEffectsAdmin")}</span>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:14px;position:sticky;top:0">
            <div class="hud-inspector" id="effectsInspector">
              <div class="hud-inspector-head">
                <span id="effectsInspectorTitle" style="font-size:13px;font-weight:600;color:var(--color-text-strong)">—</span>
              </div>
              <pre class="hud-inspector-body" id="effectsInspectorBody"># ${t("fxYamlIdle")}</pre>
              <div class="hud-inspector-foot">
                <button type="button" class="admin-ui-action admin-effects-inspector-action" id="effectsInspectorReload" style="flex:1" disabled>${t("uiReload")}</button>
                <button type="button" class="admin-ui-action is-primary admin-effects-inspector-action" id="effectsInspectorEdit" style="flex:1" disabled>${t("lbEdit")}</button>
              </div>
            </div>

            <div class="admin-ui-group admin-eflib-card">
              <div class="admin-eflib-label">${t("fxStackingRulesLabel")}</div>
              <ul class="admin-eflib-rules">
                <li>· ${t("fxStackSameType")}</li>
                <li>· ${t("fxStackCrossType")}</li>
                <li>· ${t("fxStackViewerPick")}</li>
                <li>· ${t("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function _setMasterState(input, enabled) {
    input.checked = enabled;
    input.setAttribute("aria-checked", String(enabled));
    const state = document.querySelector("#sec-effects .admin-master-toggle__state");
    if (state) {
      state.dataset.on = String(enabled);
      state.textContent = ServerI18n.t(enabled ? "effectsEnabledMsg" : "effectsDisabledMsg");
    }
  }

  // 成功時就地更新狀態文字。之前會重建整個控制台外殼（所有模組重新注入），
  // 只為了換這一行字。
  // 全域復原把樣式設定寫回舊值後，效果總開關跟著伺服器。
  document.addEventListener("admin-undo-applied", async ({ detail }) => {
    const input = document.getElementById("toggle-Effects");
    if (!input || !detail || detail.area !== "style") return;
    try {
      const settings = await (await fetch("/get_settings", { credentials: "same-origin" })).json();
      if (Array.isArray(settings.Effects)) _setMasterState(input, settings.Effects[0] !== false);
    } catch (_) { /* 下一次進頁面會重抓 */ }
  });

  function _wireMasterToggle(settings) {
    const input = document.getElementById("toggle-Effects");
    if (!input) return;
    input.addEventListener("change", async () => {
      const enabled = input.checked;
      // 狀態文字就在開關旁邊，提示只說「設定已更新」。
      const done = ServerI18n.t("settingsUpdated");
      try {
        const response = await window.csrfFetch("/admin/Set", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: "Effects", enabled }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          _setMasterState(input, !enabled);
          window.showToast(result.error || ServerI18n.t("updateFailed"), false);
          return;
        }
        if (settings) {
          if (!Array.isArray(settings.Effects)) settings.Effects = [false, "", "", ""];
          settings.Effects[0] = enabled;
        }
        _setMasterState(input, enabled);
        window.showToast(done, true);
      } catch (error) {
        console.error("Effects toggle failed:", error);
        _setMasterState(input, !enabled);
        window.showToast(ServerI18n.t("updateFailed"), false);
      }
    });
  }

  function renderPage(grid, settings) {
    if (!grid) return;
    const enabled = settings && settings.Effects ? settings.Effects[0] !== false : true;
    grid.insertAdjacentHTML("beforeend", _masterToggleHtml(enabled));
    grid.insertAdjacentHTML("beforeend", _libraryHtml());
    _wireMasterToggle(settings);
  }

  window.AdminEffects = { init: initEffectsManagement, renderPage };
})();
