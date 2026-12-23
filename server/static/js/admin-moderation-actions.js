/**
 * Admin · Moderation Actions — 共用的業務操作層 (2026-10-29)
 *
 * 為什麼要有這一層：同一個業務操作（封鎖關鍵字／封鎖指紋／撤下單則）過去
 * 在訊息流、訊息詳情抽屜、（已刪除的）Dashboard 快速操作裡**各自實作**，
 * 各自決定打哪支 API、用哪份確認文案。下場就是外部審查抓到的那顆地雷：
 * Dashboard 把 `fp:<fingerprint>` 餵給**文字關鍵字**黑名單 API，收到 200、
 * 顯示成功，實際上沒有封鎖任何人。
 *
 * 這層的契約：
 *   · 低階 `call*` — 只負責呼叫正確的 API、回傳 {ok, error}，不確認、不提示。
 *     給已經確認過的呼叫端（chooseFingerprintBan 的期限對話框）。
 *   · 高階 `block*` — 確認（HudConfirm）＋呼叫＋toast，一個操作一份文案。
 *     給「按下去就該走完」的入口（訊息流 hover／鍵盤／手機滑動）。
 *   · 所有成功提示走本層的 i18n 文案——後端 /admin/live/block 回傳的
 *     message 是硬編英文，不採用。
 *
 * UI 只負責顯示與自己的本地狀態（例如訊息流把列標成 muted）。
 *
 * Globals: window.csrfFetch, window.HudConfirm, window.showToast, window.ServerI18n
 */
(function () {
  "use strict";

  var FP_DISPLAY_LEN = 8;
  var KEYWORD_DISPLAY_LEN = 30;

  function t(key, params) {
    return window.ServerI18n ? window.ServerI18n.t(key, params) : key;
  }

  function truncate(s, len) {
    if (!s) return "";
    return s.length > len ? s.slice(0, len) + "\u2026" : s;
  }

  function _label(type) {
    return t(type === "keyword" ? "blockLabelKeyword" : "blockLabelFingerprint");
  }

  function _display(type, value) {
    return type === "keyword" ? truncate(value, KEYWORD_DISPLAY_LEN) : value.slice(0, FP_DISPLAY_LEN);
  }

  // ── 低階：API 呼叫，不確認、不提示 ─────────────────────────────────────

  /**
   * POST /admin/live/block — 永久規則（keyword 或 fingerprint）。
   * @returns {Promise<{ok: boolean, error?: string}>}
   */
  async function callBlock(type, value, reason) {
    if (!value) return { ok: false, error: "empty-value" };
    try {
      var body = { type: type === "keyword" ? "keyword" : "fingerprint", value: value };
      if (reason) body.reason = reason;
      var resp = await window.csrfFetch("/admin/live/block", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!resp.ok) return { ok: false, error: "HTTP " + resp.status };
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || "network" };
    }
  }

  /**
   * POST /admin/mod/bans/add — 有時限的封禁（到期自動失效）。
   * 永久封鎖請走 callBlock("fingerprint", …)：兩者的差別是前者不會自己失效。
   * @returns {Promise<{ok: boolean, error?: string}>}
   */
  async function banFingerprint(fp, seconds, reason) {
    if (!fp) return { ok: false, error: "empty-fingerprint" };
    var s = parseInt(seconds || 0, 10) || 0;
    try {
      var resp = await window.csrfFetch("/admin/mod/bans/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target_kind: "fingerprint",
          target: fp,
          duration_s: s,
          reason: reason || "",
          kind: "ban",
        }),
      });
      if (!resp.ok) return { ok: false, error: "HTTP " + resp.status };
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || "network" };
    }
  }

  /**
   * POST /admin/overlay/recall — 把單一則彈幕從大螢幕拿掉。
   * 不寫入任何規則；訊息已飛出畫面時是 no-op，可安全重送。
   * @returns {Promise<{ok: boolean, error?: string}>}
   */
  async function recall(messageId) {
    if (!messageId) return { ok: false, error: "empty-message-id" };
    try {
      var resp = await window.csrfFetch("/admin/overlay/recall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message_id: messageId }),
      });
      if (!resp.ok) return { ok: false, error: "HTTP " + resp.status };
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || "network" };
    }
  }

  // ── 高階：確認 ＋ 呼叫 ＋ 提示 ──────────────────────────────────────────

  function _confirmBlock(type, value) {
    // Fail-closed：確認元件沒載入時不能跳過確認直接封鎖——封鎖會持續影響後續訊息。
    if (!window.HudConfirm) {
      if (window.showToast) window.showToast(t("blockFailed"), false);
      return Promise.resolve(false);
    }
    return window.HudConfirm.open({
      icon: "⊘",
      title: t("lfBlockTitle"),
      subtitle: t("cfmSubBlockFuture"),
      severity: "danger",
      bodyText: t("blockConfirm")
        .replace("{label}", _label(type))
        .replace("{display}", _display(type, value)),
      confirmLabel: t("lfBlockTitle"),
    });
  }

  function _toastResult(ok, fallbackKey, detail) {
    if (!window.showToast) return;
    window.showToast(ok ? t(fallbackKey, detail || {}) : t("blockFailed"), !!ok);
  }

  /**
   * 封鎖關鍵字（永久規則）。確認＋呼叫＋提示。
   * @param {string} value
   * @param {{skipConfirm?: boolean}} [opts]
   * @returns {Promise<boolean>}
   */
  async function blockKeyword(value, opts) {
    if (!value) return false;
    opts = opts || {};
    if (!opts.skipConfirm && !(await _confirmBlock("keyword", value))) return false;
    var result = await callBlock("keyword", value);
    _toastResult(result.ok, "blockFallback", {
      label: _label("keyword"),
      display: _display("keyword", value),
    });
    return result.ok;
  }

  /**
   * 封鎖指紋（永久規則，不會自己失效）。確認＋呼叫＋提示。
   * @param {string} fp
   * @param {{skipConfirm?: boolean, reason?: string}} [opts]
   * @returns {Promise<boolean>}
   */
  async function blockFingerprint(fp, opts) {
    if (!fp) return false;
    opts = opts || {};
    if (!opts.skipConfirm && !(await _confirmBlock("fingerprint", fp))) return false;
    var result = await callBlock("fingerprint", fp, opts.reason);
    _toastResult(result.ok, "blockFallback", {
      label: _label("fingerprint"),
      display: _display("fingerprint", fp),
    });
    return result.ok;
  }

  function _esc(s) {
    var esc = window.AdminUtils && window.AdminUtils.escapeHtml;
    if (esc) return esc(s);
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /**
   * 封鎖一位觀眾（指紋）前的確認框：選期限（1 小時／24 小時／7 天／永久）與原因。
   * 訊息抽屜與觀眾面板共用——同一個動作只有一種長相（2026-12-23 owner 決定把
   * 觀眾面板的「遮罩」與「封鎖」併成一顆）。只負責問，不呼叫 API。
   * permanentOnly：只給「永久」一個選項。被踢出的觀眾已經有一筆永久封鎖，
   * 有期限的封鎖會覆寫它（moderation_bans 一個指紋一筆），等於把踢出縮短。
   * @param {{fp: string, nick?: string, meta?: string, permanentOnly?: boolean}} target
   * @returns {Promise<null|{seconds: number, label: string, reason: string}>}
   */
  async function chooseFingerprintBan(target) {
    target = target || {};
    var fp = target.fp;
    if (!fp || fp === "\u2014") return null;
    if (!window.HudConfirm) {
      if (window.showToast) window.showToast(t("blockFailed"), false);
      return null;
    }
    var nick = target.nick || t("msgDrawerAnonymous");
    var hue = 0;
    for (var i = 0; i < fp.length; i++) hue = (hue * 31 + fp.charCodeAt(i)) & 0xffff;
    hue = hue % 360;
    var body = document.createElement("div");
    body.innerHTML =
      '<div class="admin-bancfm-target">' +
        '<span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 ' + hue + ')">' + _esc(nick.slice(0, 2).toUpperCase()) + "</span>" +
        '<div class="admin-bancfm-meta">' +
          '<div class="nick">@' + _esc(nick) + "</div>" +
          '<div class="fp">fp:' + _esc(fp.slice(0, 12)) + "</div>" +
          (target.meta ? '<div class="ip">' + _esc(target.meta) + "</div>" : "") +
        "</div>" +
      "</div>" +
      '<div class="admin-bancfm-section">' +
        '<div class="admin-bancfm-sec-label">' + _esc(t("msgDrawerBanDurationLabel")) + "</div>" +
        '<div class="admin-bancfm-duration" role="radiogroup" aria-label="' + _esc(t("msgDrawerBanDurationLabel")) + '">' +
          [["3600", "msgDrawerDurationHour1"], ["86400", "msgDrawerDurationHour24"], ["604800", "msgDrawerDurationDay7"], ["0", "msgDrawerPermanent"]]
            .filter(function (d) { return !target.permanentOnly || d[0] === "0"; })
            .map(function (d) {
              var on = d[0] === "0";
              return '<span class="admin-bancfm-dchip' + (on ? " is-active" : "") + '" role="radio" aria-checked="' + on + '" tabindex="0" data-ban-duration="' + d[0] + '">' + _esc(t(d[1])) + "</span>";
            }).join("") +
        "</div>" +
      "</div>" +
      '<div class="admin-bancfm-section">' +
        '<div class="admin-bancfm-sec-label">' + _esc(t("msgDrawerReasonLabel")) + "</div>" +
        '<input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="' + _esc(t("msgDrawerReasonPlaceholder")) + '" maxlength="200" />' +
      "</div>" +
      '<div class="admin-bancfm-warn">' + _esc(t("msgDrawerBanWarn")) + "</div>";
    // 時長為單選。chip 不是 <button>，Enter／Space 要自己接。
    function pick(el) {
      body.querySelectorAll(".admin-bancfm-dchip").forEach(function (c) {
        c.classList.remove("is-active");
        c.setAttribute("aria-checked", "false");
      });
      el.classList.add("is-active");
      el.setAttribute("aria-checked", "true");
    }
    body.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-ban-duration]");
      if (chip) pick(chip);
    });
    body.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var chip = e.target.closest("[data-ban-duration]");
      if (!chip) return;
      e.preventDefault();
      pick(chip);
    });
    var ok = await window.HudConfirm.open({
      icon: "\u2298",
      title: t("msgDrawerBanConfirmTitle"),
      subtitle: t("cfmSubBanConfirm"),
      severity: "danger",
      body: body,
      confirmLabel: t("msgDrawerConfirmBan"),
      cancelLabel: t("cancel"),
      width: 480,
    });
    if (!ok) return null;
    var active = body.querySelector(".admin-bancfm-dchip.is-active");
    return {
      seconds: active ? parseInt(active.dataset.banDuration || "0", 10) || 0 : 0,
      // 標籤直接用 chip 上的字：從秒數推算過一次，7 天被算成「1 天」。
      label: active ? active.textContent.trim() : t("msgDrawerPermanent"),
      reason: ((body.querySelector("[data-ban-reason]") || {}).value || "").trim(),
    };
  }

  /** 有期限走 /admin/mod/bans/add，永久走 /admin/live/block。 */
  function applyFingerprintBan(fp, choice) {
    return choice.seconds > 0
      ? banFingerprint(fp, choice.seconds, choice.reason)
      : callBlock("fingerprint", fp, choice.reason);
  }

  window.AdminModeration = {
    chooseFingerprintBan: chooseFingerprintBan,
    applyFingerprintBan: applyFingerprintBan,
    callBlock: callBlock,
    banFingerprint: banFingerprint,
    recall: recall,
    blockKeyword: blockKeyword,
    blockFingerprint: blockFingerprint,
  };
})();
