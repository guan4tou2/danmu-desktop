/**
 * Admin · 全域復原（D24，2026-12-24 owner 決定要做）
 *
 * 包住 window.csrfFetch，遇到「改設定」的請求先讀一份該區的現況，請求成功
 * 才記下來。復原 = 把那份現況寫回去，再發 `admin-undo-applied`
 * （detail.area = 下面 DOMAINS 的 id），畫這一區的模組聽到就重抓。
 *
 *   涵蓋：彈幕樣式（/admin/Set、/admin/update、選項允許清單）、觀眾圖片、
 *         顯示層、使用中的主題、插件設定。
 *   不涵蓋：已經發生的事（播出的彈幕、投出的票、送出的訊息）、刪檔、
 *         token 重新產生、場次開關——這些不是「設定」，寫回舊值也回不去。
 *
 * 同一區兩秒內的連續修改（拖滑桿、一次還原多個欄位）併成一筆。紀錄只在
 * 這個分頁的記憶體裡，最多 20 筆；重新整理就清空。快捷鍵 ⌘Z／Ctrl+Z
 * （焦點在輸入框時讓給瀏覽器自己的復原）。
 */
(function () {
  "use strict";

  const MAX_ENTRIES = 20;
  const COALESCE_MS = 2000;
  const BAR_MS = 6000;

  const json = (r) => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)));
  const get = (url) => fetch(url, { credentials: "same-origin" }).then(json);

  // 每一區：哪些請求算「改這一區」、怎麼讀現況、怎麼寫回去。
  const DOMAINS = [
    {
      id: "style",
      labelKey: "undoAreaStyle",
      match: (method, path) => method === "POST" &&
        (path === "/admin/Set" || path === "/admin/update" ||
         /^\/admin\/options\/[^/]+\/allowlist$/.test(path)),
      snapshot: () => get("/get_settings"),
      // 只記這次真的改到的鍵：改完再讀一次、跟改前比。復原只寫回這些鍵，
      // 不會連帶蓋掉別的分頁或別頁（發送上限、觀眾頁主題…）同時改的設定。
      changedKeys: (before, after) => Object.keys(before).filter(
        (k) => JSON.stringify(before[k]) !== JSON.stringify(after[k])),
      // 與「備份與還原 › 套用設定」同一支；只送部分鍵時只換那幾個。
      restore: (snap, send, keys) => {
        const only = {};
        (keys || Object.keys(snap)).forEach((k) => { if (k in snap) only[k] = snap[k]; });
        return send("/admin/settings/restore", "POST", only);
      },
      // 觀眾頁主題、字型、發送上限等頁也寫這組設定；讓目前的頁整個重掛一次。
      remount: true,
    },
    {
      id: "viewer-images",
      labelKey: "undoAreaViewerImages",
      match: (method, path) => method === "PATCH" && path === "/admin/viewer-images",
      snapshot: () => get("/admin/viewer-images").then((s) => ({
        enabled: s.enabled, hosts: s.hosts, extensions: s.extensions,
      })),
      restore: (snap, send) => send("/admin/viewer-images", "PATCH", snap),
    },
    {
      id: "display-layer",
      labelKey: "undoAreaDisplayLayer",
      match: (method, path) => method === "PATCH" && path === "/admin/display-layer",
      snapshot: () => get("/admin/display-layer"),
      restore: (snap, send) => send("/admin/display-layer", "PATCH", snap),
    },
    {
      id: "theme",
      labelKey: "undoAreaTheme",
      match: (method, path) => method === "POST" && path === "/admin/themes/active",
      snapshot: () => get("/admin/themes").then((s) => ({ name: s.active })),
      restore: (snap, send) => send("/admin/themes/active", "POST", snap),
      // 主題模組自己記著使用中的主題，要它重抓；重抓完它會發 admin-themes-changed。
      after: () => window.AdminThemes?.refresh?.(),
    },
    {
      // 每個插件一份；網址裡帶插件名稱，snapshot 拿網址去讀改前的值。
      id: "plugin-settings",
      labelKey: "undoAreaPluginSettings",
      match: (method, path) => method === "POST" && /^\/admin\/plugins\/[^/]+\/settings$/.test(path),
      snapshot: (url) => get(url).then((s) => ({ url, values: s.values })),
      // 不同插件的修改不要併成一筆。
      scope: (snap) => snap.url,
      // 存了但值沒變就不記。寫回時整份送回（伺服器只收表單裡有的鍵）。
      changedKeys: (before, after) => Object.keys(before.values || {}).filter(
        (k) => JSON.stringify(before.values[k]) !== JSON.stringify((after.values || {})[k])),
      restore: (snap, send) => send(snap.url, "POST", { values: snap.values }),
    },
  ];

  const _stack = [];   // [{ domain, snapshot, keys, scope, at }]
  let _busy = false;   // 一次只跑一個復原：連按兩次不能並行寫回
  // 被記錄的修改依序送出。多讀一次現況會讓請求晚出門；不排隊的話，連按
  // 方向鍵的兩次修改可能後發先至，伺服器留下較舊的值。
  let _chain = Promise.resolve();
  let _inner = null;   // 被包住的 csrfFetch
  let _bar = null;
  let _barTimer = 0;

  function _path(url) {
    try { return new URL(url, window.location.origin).pathname; } catch (_) { return ""; }
  }

  function domainFor(method, url) {
    const m = String(method || "GET").toUpperCase();
    const p = _path(url);
    return DOMAINS.find((d) => d.match(m, p)) || null;
  }

  // 純函式，jest 直接測：要不要併進最上面那筆。
  // scope：同一區裡再分開記的單位（例如哪個插件），不同的不併。
  function shouldCoalesce(top, domainId, now, scope) {
    return !!top && top.domain.id === domainId && (top.scope || "") === (scope || "") &&
      now - top.at < COALESCE_MS;
  }

  function _record(domain, snapshot, keys) {
    const now = Date.now();
    const top = _stack[_stack.length - 1];
    const scope = domain.scope ? domain.scope(snapshot) : "";
    if (shouldCoalesce(top, domain.id, now, scope)) {
      top.at = now; // 保留較早的那份現況：復原要回到這一串修改之前
      if (top.keys && keys) keys.forEach((k) => { if (!top.keys.includes(k)) top.keys.push(k); });
      else top.keys = null;
    } else {
      _stack.push({ domain, snapshot, keys, scope, at: now });
      if (_stack.length > MAX_ENTRIES) _stack.shift();
    }
    _showBar(ServerI18n.t("undoChanged", { area: ServerI18n.t(domain.labelKey) }));
  }

  function _send(url, method, body) {
    return _inner(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => {
      if (!r.ok) { const e = new Error("HTTP " + r.status); e.status = r.status; throw e; }
      return r;
    });
  }

  function _refreshPage(domain) {
    document.dispatchEvent(new CustomEvent("admin-undo-applied", { detail: { area: domain.id } }));
    if (domain.remount) {
      const shell = document.querySelector(".admin-dash-grid");
      const route = shell?.dataset.activeRoute;
      if (route) {
        document.dispatchEvent(new CustomEvent("admin-route-mount", {
          detail: { route, leaf: shell.dataset.activeLeaf || null },
        }));
      }
    }
    domain.after?.();
  }

  async function undo() {
    if (_busy) return false;
    const entry = _stack.pop();
    if (!entry) {
      window.showToast?.(ServerI18n.t("undoNothing"), true);
      return false;
    }
    const area = ServerI18n.t(entry.domain.labelKey);
    _busy = true;
    // 等排隊中的修改送完再寫回，寫回本身也排進同一條隊伍。
    const run = _chain.then(() => entry.domain.restore(entry.snapshot, _send, entry.keys));
    _chain = run.catch(() => {});
    try {
      await run;
      _refreshPage(entry.domain);
      _hideBar();
      window.showToast?.(ServerI18n.t("undoDone", { area }), true);
      return true;
    } catch (e) {
      // 網路或伺服器暫時出錯：留著再試。4xx（例如那個主題已被刪掉）重試也
      // 不會成功，丟掉這一筆，免得之後每次復原都卡在它。
      if (!(e && e.status >= 400 && e.status < 500)) _stack.push(entry);
      window.showToast?.(ServerI18n.t("undoFailed", { area }), false);
      return false;
    } finally {
      _busy = false;
    }
  }

  // ── 底部提示列：固定定位，不推動版面 ─────────────────────────────

  function _showBar(text) {
    if (!_bar) {
      _bar = document.createElement("div");
      _bar.className = "admin-undo-bar";
      _bar.setAttribute("role", "status");
      _bar.setAttribute("aria-live", "polite");
      _bar.innerHTML = '<span class="admin-undo-bar-text"></span>' +
        '<button type="button" class="admin-undo-bar-btn"></button>';
      _bar.querySelector("button").addEventListener("click", () => undo());
      // 游標或鍵盤焦點在提示列上時不要自己收起來（焦點會掉回 body）。
      const hold = () => clearTimeout(_barTimer);
      const release = () => { clearTimeout(_barTimer); _barTimer = setTimeout(_hideBar, BAR_MS); };
      _bar.addEventListener("mouseenter", hold);
      _bar.addEventListener("focusin", hold);
      _bar.addEventListener("mouseleave", release);
      _bar.addEventListener("focusout", release);
      document.body.appendChild(_bar);
    }
    _bar.querySelector(".admin-undo-bar-text").textContent = text;
    const btn = _bar.querySelector("button");
    btn.textContent = ServerI18n.t("undoAction");
    btn.setAttribute("aria-keyshortcuts", "Meta+Z Control+Z");
    _bar.hidden = false;
    clearTimeout(_barTimer);
    _barTimer = setTimeout(_hideBar, BAR_MS);
  }

  function _hideBar() {
    clearTimeout(_barTimer);
    if (_bar) _bar.hidden = true;
  }

  function _isTextTarget(el) {
    if (!el) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName;
    if (tag === "TEXTAREA" || tag === "SELECT") return true;
    if (tag !== "INPUT") return false;
    return !["checkbox", "radio", "button", "submit", "range", "color"].includes(el.type);
  }

  // 只看真的顯示中的對話框：有些對話框（例如效果編輯）一直留在 DOM 裡，
  // 只是用 class 藏起來。
  function _dialogOpen() {
    return [...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')]
      .some((el) => el.getClientRects().length > 0);
  }

  function _onKey(e) {
    if (e.key !== "z" && e.key !== "Z") return;
    if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
    if (_isTextTarget(e.target)) return; // 打字中：讓瀏覽器復原文字
    if (_dialogOpen()) return; // 對話框開著時，⌘Z 不該改到背後的設定
    e.preventDefault();
    undo();
  }

  function install() {
    if (_inner || typeof window.csrfFetch !== "function") return;
    _inner = window.csrfFetch;
    window.csrfFetch = function (url, options) {
      // 復原自己的寫回直接走 _inner，不會經過這裡，所以復原進行中主持人
      // 做的修改照樣記錄。
      const domain = domainFor(options && options.method, url);
      if (!domain) return _inner.apply(this, arguments);
      const self = this;
      const args = arguments;
      const run = _chain.then(async () => {
        let snapshot = null;
        try { snapshot = await domain.snapshot(url); } catch (_) { /* 讀不到就不記，修改照送 */ }
        const res = await _inner.apply(self, args);
        if (res && res.ok && snapshot) {
          let keys = null;
          if (domain.changedKeys) {
            try { keys = domain.changedKeys(snapshot, await domain.snapshot(url)); } catch (_) { keys = null; }
          }
          // 寫了但值沒變（例如設成原本的值）：沒有東西可以復原。
          if (!keys || keys.length) _record(domain, snapshot, keys);
        }
        return res;
      });
      _chain = run.catch(() => {});
      return run;
    };
    document.addEventListener("keydown", _onKey);
  }

  window.AdminUndo = { undo, domainFor, shouldCoalesce, size: () => _stack.length };

  // admin.js 在 DOMContentLoaded 才定義 csrfFetch；本檔在 bundle 裡排在它後面，
  // 監聽器也就排在它後面。bundle 是 defer 腳本，執行時 readyState 已經是
  // "interactive"（不是 "loading"），所以只有整頁載完才直接裝；load 是保險。
  if (document.readyState === "complete") {
    install();
  } else {
    document.addEventListener("DOMContentLoaded", install);
    window.addEventListener("load", install);
  }
})();
