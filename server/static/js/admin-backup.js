/**
 * Admin 匯出與備份（系統 › 匯出與備份，#/system/backup）。
 *
 * 2026-12-24（計畫 §3「匯出與備份合一」）：原本這頁有三列下載、三組還原、
 * 一個三步驟的時間軸匯出精靈（admin-history-v2.js），紀錄頁還另有一個
 * 「近 N 小時」表單。現在：
 *
 *   要匯出 [完整備份 ▾]                                    [下載]
 *     （只出現該類用得到的欄位）
 *   ▸ 還原      一個選檔框，依檔案內容判斷是設定檔、完整備份還是素材包
 *   ▸ 清除資料  清除彈幕紀錄、重置為出廠設定
 *
 * 一頁只有一個主動作「下載」。還原與清除收在摺疊區裡。
 *
 * Endpoints used:
 *   GET  /admin/backup/export[?include_credentials=1][&records=1]
 *   GET  /admin/backup/manifest              → sizes shown beside the options
 *   GET  /admin/backup/assets/export, /admin/backup/assets/manifest
 *   GET  /get_settings                       → the settings snapshot
 *   GET  /admin/history/selection            → danmu records (preview + download)
 *   GET  /admin/audit?limit=500              → the audit log
 *   POST /admin/settings/restore, /admin/backup/import, /admin/backup/assets/import
 *   POST /admin/history/clear, /admin/backup/factory-reset
 *
 * Section id is intentionally NOT prefixed `sec-` so admin.js router's
 * [id^="sec-"] sweep leaves it alone; visibility is self-managed.
 */
(function () {
  "use strict";

  const PAGE_ID = "admin-backup-v2-page";
  const MAX_PACK_BYTES = 64 * 1024 * 1024; // both packs (services/backup, asset_backup)
  const t = (k, p) => ServerI18n.t(k, p);
  const esc = (s) => window.AdminUtils.escapeHtml(s);

  const KINDS = ["full", "settings", "assets", "records", "audit"];
  const KIND_LABEL = {
    full: "backupKindFull",
    settings: "backupKindSettings",
    assets: "backupKindAssets",
    records: "backupKindRecords",
    audit: "backupKindAudit",
  };
  const RECORD_RANGES = [
    ["live", "historyV2RangeLive"],
    ["1h", "historyV2Range1h"],
    ["24h", "historyV2Range24h"],
    ["today", "sessionsBucketToday"],
    ["yest", "sessionsBucketYesterday"],
    ["7d", "historyV2Range7d"],
    ["custom", "historyV2RangeCustom"],
  ];
  const AUDIT_RANGES = [
    ["24h", "historyV2Range24h"],
    ["7d", "historyV2Range7d"],
    ["all", "backupAuditRangeAll"],
  ];

  function options(list, selected) {
    return list
      .map(([v, key]) => `<option value="${v}"${v === selected ? " selected" : ""}>${esc(t(key))}</option>`)
      .join("");
  }

  function checkRow(id, labelKey, extraId) {
    return `<label class="admin-ui-group-row" for="${id}">
            <span class="lbl">${esc(t(labelKey))}${extraId ? `<span class="sub" id="${extraId}"></span>` : ""}</span>
            <span class="val"><input type="checkbox" class="admin-ui-checkbox" id="${id}" /></span>
          </label>`;
  }

  function pageTemplate() {
    return `
      <div id="${PAGE_ID}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${esc(t("backupPageTitle"))}</h2>
          <p class="admin-ui-page-note">${esc(t("backupPageNote"))}</p>
        </div>

        <div class="admin-ui-group" data-zone="export">
          <label class="admin-ui-group-row" for="bk2-kind">
            <span class="lbl">${esc(t("backupExportWhat"))}</span>
            <span class="val">
              <select id="bk2-kind" class="admin-ui-select">
                ${KINDS.map((k) => `<option value="${k}">${esc(t(KIND_LABEL[k]))}</option>`).join("")}
              </select>
            </span>
          </label>

          <div data-bk2-kind="full">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${esc(t("backupPackContentList"))}
                <span class="sub" id="bk2-pack-summary">${esc(t("backupCalculatingSize"))}</span>
              </span>
            </div>
            ${checkRow("bk2-pack-include-credentials", "backupIncludeCredentials")}
            ${checkRow("bk2-pack-include-records", "backupIncludeRecords", "bk2-records-size")}
          </div>

          <div data-bk2-kind="settings" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${esc(t("backupSettingsSnapshotDesc"))}</span>
            </div>
          </div>

          <div data-bk2-kind="assets" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${esc(t("backupAssetContentList"))}
                <span class="sub" id="bk2-assets-summary">${esc(t("backupCalculatingAssetSize"))}</span>
              </span>
            </div>
          </div>

          <div data-bk2-kind="records" hidden>
            <label class="admin-ui-group-row" for="bk2-rec-range">
              <span class="lbl">${esc(t("backupRecordsRange"))}</span>
              <span class="val"><select id="bk2-rec-range" class="admin-ui-select">${options(RECORD_RANGES, "24h")}</select></span>
            </label>
            <div class="admin-ui-group-row" id="bk2-rec-custom" hidden>
              <span class="lbl">${esc(t("historyV2RangeCustom"))}</span>
              <span class="val">
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-from" aria-label="${esc(t("historyV2From"))}" />
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-until" aria-label="${esc(t("historyV2Until"))}" />
              </span>
            </div>
            <label class="admin-ui-group-row" for="bk2-rec-format">
              <span class="lbl">${esc(t("backupRecordsFormat"))}</span>
              <span class="val"><select id="bk2-rec-format" class="admin-ui-select">
                <option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option>
              </select></span>
            </label>
            ${checkRow("bk2-rec-polls", "backupRecordsPolls")}
            ${checkRow("bk2-rec-blocked", "backupRecordsBlocked")}
            ${checkRow("bk2-rec-pii", "backupRecordsPii")}
          </div>

          <div data-bk2-kind="audit" hidden>
            <label class="admin-ui-group-row" for="bk2-audit-range">
              <span class="lbl">${esc(t("backupRecordsRange"))}
                <span class="sub">${esc(t("backupAuditNote"))}</span>
              </span>
              <span class="val"><select id="bk2-audit-range" class="admin-ui-select">${options(AUDIT_RANGES, "24h")}</select></span>
            </label>
          </div>

          <div class="admin-ui-group-row">
            <span class="lbl"><span class="sub" id="bk2-export-status" role="status" aria-live="polite"></span></span>
            <span class="val">
              <button type="button" id="bk2-download" class="admin-ui-action is-primary">${esc(t("backupDownloadBtn"))}</button>
            </span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-restore-fold">
          <summary class="admin-ui-page-title">${esc(t("backupGroupRestore"))}</summary>
          <div class="admin-ui-group" data-zone="restore">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${esc(t("backupRestorePick"))}
                <span class="sub">${esc(t("backupRestoreNote"))}</span>
              </span>
              <span class="val">
                <input id="bk2-restore-file" type="file" accept=".json,.tar.gz,.tgz,application/json,application/gzip,application/x-gzip" class="admin-ui-input" aria-label="${esc(t("backupRestorePick"))}" />
                <button type="button" id="bk2-restore-dryrun" class="admin-ui-action">${esc(t("backupDryRunBtn"))}</button>
                <button type="button" id="bk2-restore-apply" class="admin-ui-danger-btn" disabled title="${esc(t("backupApplyDisabledTitle"))}">${esc(t("backupApplyBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row"><pre id="bk2-restore-out" class="admin-backup-diff" hidden></pre></div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-danger-fold">
          <summary class="admin-ui-page-title">${esc(t("backupGroupDanger"))}</summary>
          <div class="admin-ui-group is-danger" data-zone="danger">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${esc(t("backupSecClearHistory"))}
                <span class="sub">${esc(t("backupClearHistoryDesc"))}</span>
              </span>
              <span class="val">
                <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${esc(t("backupClearBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${esc(t("backupSecFactoryReset"))}
                <span class="sub">${esc(t("backupFactoryResetDesc"))}</span>
              </span>
              <span class="val">
                <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" aria-label="${esc(t("backupEnterResetToConfirm"))}" />
                <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${esc(t("backupFactoryResetBtn"))}</button>
              </span>
            </div>
          </div>
        </details>
      </div>`;
  }

  // ── shared helpers ───────────────────────────────────────────────────────

  function toast(msg, ok) {
    window.showToast && window.showToast(msg, ok);
  }

  function setStatus(text) {
    const el = document.getElementById("bk2-export-status");
    if (el) el.textContent = text || "";
  }

  // 1 MB 以下用 KB：小站台的備份只有幾 KB，「0.00 MB」看不出大小。
  function size(bytes) {
    const n = bytes || 0;
    if (n < 1024 * 1024) return Math.max(1, Math.round(n / 1024)) + " KB";
    return (n / (1024 * 1024)).toFixed(1) + " MB";
  }

  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function navigateDownload(url) {
    // The endpoint sends Content-Disposition: attachment; the page stays.
    window.location.href = url;
  }

  function stamp() {
    return new Date().toISOString().replace(/[:.]/g, "-");
  }

  function currentKind() {
    return document.getElementById("bk2-kind")?.value || "full";
  }

  function showKind(kind) {
    document.querySelectorAll(`#${PAGE_ID} [data-bk2-kind]`).forEach((el) => {
      el.hidden = el.dataset.bk2Kind !== kind;
    });
    setStatus("");
    if (kind === "records") refreshRecordPreview();
  }

  // ── export: full backup / assets / settings ─────────────────────────────

  async function fetchPackSummary() {
    const el = document.getElementById("bk2-pack-summary");
    const recEl = document.getElementById("bk2-records-size");
    if (!el) return;
    try {
      const r = await fetch("/admin/backup/manifest", { credentials: "same-origin" });
      if (!r.ok) {
        el.textContent = t("backupPreviewUnavailable");
        return;
      }
      packManifest = await r.json();
      renderPackSummary();
      if (recEl) {
        recEl.textContent = t("backupSizeOnly", { size: size((packManifest.options || {}).records) });
        // 超過單檔上限的紀錄不會進備份；原本只寫在伺服器記錄裡，勾了還以為有帶到。
        const left = oversizedNote((packManifest.oversized || []).filter((f) => f.option === "records"));
        if (left) recEl.textContent += " " + left;
      }
    } catch (_) {
      el.textContent = t("backupPreviewFailedNetwork");
    }
  }

  // 還原上限 64 MB（壓縮後）。壓縮前就超過時先講：大型字型幾乎壓不小，
  // 下載下來才發現還原不了就太晚了。
  let packManifest = null;
  function renderPackSummary() {
    const el = document.getElementById("bk2-pack-summary");
    if (!el || !packManifest) return;
    const j = packManifest;
    const withRecords = !!document.getElementById("bk2-pack-include-records")?.checked;
    const total = (j.total_bytes || 0) + (withRecords ? (j.options || {}).records || 0 : 0);
    let text = t("backupPackSizeSummary", { count: j.file_count || 0, size: size(total) });
    if (total > MAX_PACK_BYTES) text += " " + t("backupPackOverRestoreLimit");
    const left = oversizedNote((j.oversized || []).filter((f) => !f.option));
    if (left) text += " " + left;
    el.textContent = text;
  }

  // 「不會放進備份（超過單檔上限）：danmu_history.jsonl（70.0 MB）」
  function oversizedNote(files) {
    if (!files.length) return "";
    const names = files.map((f) =>
      window.AdminUtils.withNote(String(f.path || "").split("/").pop(), size(f.size))
    );
    return t("backupOversizedSkipped", { files: window.AdminUtils.joinList(names) });
  }

  async function fetchAssetPackSummary() {
    const el = document.getElementById("bk2-assets-summary");
    if (!el) return;
    try {
      const r = await fetch("/admin/backup/assets/manifest", { credentials: "same-origin" });
      if (!r.ok) {
        el.textContent = t("backupAssetPreviewUnavailable");
        return;
      }
      const j = await r.json();
      el.textContent = t("backupPackSizeSummary", { count: j.file_count || 0, size: size(j.total_bytes) });
    } catch (_) {
      el.textContent = t("backupAssetPreviewFailedNetwork");
    }
  }

  function exportFullPack() {
    // 預設不含連線密碼與 token、也不含紀錄（觀眾 IP 與裝置識別）；勾選才帶上。
    const q = new URLSearchParams();
    if (document.getElementById("bk2-pack-include-credentials")?.checked) q.set("include_credentials", "1");
    if (document.getElementById("bk2-pack-include-records")?.checked) q.set("records", "1");
    const qs = q.toString();
    navigateDownload("/admin/backup/export" + (qs ? "?" + qs : ""));
    setStatus(t("backupDownloadingFullSnapshot"));
  }

  function exportAssetPack() {
    navigateDownload("/admin/backup/assets/export");
    setStatus(t("backupDownloadingAssetPack"));
  }

  async function downloadSettingsSnapshot() {
    try {
      const res = await fetch("/get_settings", { credentials: "same-origin" });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      // Defensive: strip any keys that look like secrets.
      const SECRET_KEYS = ["password", "token", "secret", "hash"];
      const clean = {};
      Object.keys(data || {}).forEach((k) => {
        if (SECRET_KEYS.some((s) => k.toLowerCase().includes(s))) return;
        clean[k] = data[k];
      });
      const body = JSON.stringify({ exported_at: new Date().toISOString(), version: 1, settings: clean }, null, 2);
      downloadBlob(new Blob([body], { type: "application/json" }), "danmu-settings-" + stamp() + ".json");
      setStatus(t("backupSettingsSnapshotDownloaded"));
    } catch (e) {
      setStatus(t("backupSnapshotFailed"));
      toast(t("backupSnapshotFailed"), false);
    }
  }

  // ── export: danmu records ────────────────────────────────────────────────

  function recordQuery() {
    const range = document.getElementById("bk2-rec-range")?.value || "24h";
    const q = new URLSearchParams({
      format: document.getElementById("bk2-rec-format")?.value || "csv",
      rawText: "1",
      polls: document.getElementById("bk2-rec-polls")?.checked ? "1" : "0",
      masked: document.getElementById("bk2-rec-blocked")?.checked ? "1" : "0",
      metadata: document.getElementById("bk2-rec-pii")?.checked ? "1" : "0",
    });
    if (range === "live") {
      q.set("range", "live");
      return q;
    }
    let until = new Date();
    let since;
    if (range === "custom") {
      since = new Date(document.getElementById("bk2-rec-from")?.value || "");
      until = new Date(document.getElementById("bk2-rec-until")?.value || "");
      if (!(since < until)) throw new Error(t("historyV2InvalidRange"));
    } else if (range === "today" || range === "yest") {
      since = new Date(until.getFullYear(), until.getMonth(), until.getDate());
      if (range === "yest") {
        until = new Date(since);
        since.setDate(since.getDate() - 1);
      }
    } else {
      const hours = { "1h": 1, "24h": 24, "7d": 168 }[range] || 24;
      since = new Date(until.getTime() - hours * 3600000);
    }
    q.set("since", since.toISOString());
    q.set("until", until.toISOString());
    return q;
  }

  async function recordRequest(query) {
    const res = await fetch("/admin/history/selection?" + query, { credentials: "same-origin", cache: "no-store" });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      const code = error && error.error;
      throw new Error(code && String(code).startsWith("historyV2") ? t(code) : "HTTP " + res.status);
    }
    return res;
  }

  let previewVersion = 0;
  let previewTimer = null;
  function refreshRecordPreview() {
    const version = ++previewVersion;
    clearTimeout(previewTimer);
    const custom = document.getElementById("bk2-rec-custom");
    if (custom) custom.hidden = document.getElementById("bk2-rec-range")?.value !== "custom";
    setStatus("");
    previewTimer = setTimeout(async () => {
      try {
        const q = recordQuery();
        q.set("preview", "1");
        const data = await (await recordRequest(q)).json();
        if (version !== previewVersion) return;
        setStatus(
          data.count
            ? t("historyV2Coverage", {
                count: data.count,
                first: new Date(data.first).toLocaleString(ServerI18n.dateLocale?.()),
                last: new Date(data.last).toLocaleString(ServerI18n.dateLocale?.()),
              })
            : t("historyV2NoMatchingRecords")
        );
      } catch (err) {
        if (version === previewVersion) setStatus(err.message);
      }
    }, 250);
  }

  async function exportRecords() {
    // 下載的結果優先：還在路上的預覽回來時不要蓋掉「已匯出 N 筆」。
    previewVersion++;
    clearTimeout(previewTimer);
    try {
      const q = recordQuery();
      const res = await recordRequest(q);
      const blob = await res.blob();
      const count = Number(res.headers.get("X-Record-Count")) || 0;
      downloadBlob(blob, "danmu-history-" + stamp() + "." + q.get("format"));
      setStatus(t("historyV2ToastExported", { n: count }));
    } catch (err) {
      setStatus(t("historyV2ToastExportFailed", { msg: err.message }));
      toast(t("historyV2ToastExportFailed", { msg: err.message }), false);
    }
  }

  // ── export: audit log ────────────────────────────────────────────────────

  async function exportAudit() {
    try {
      const res = await fetch("/admin/audit?limit=500", { credentials: "same-origin" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const range = document.getElementById("bk2-audit-range")?.value || "24h";
      const hours = { "24h": 24, "7d": 168 }[range];
      const cutoff = hours ? Date.now() / 1000 - hours * 3600 : -Infinity;
      const events = (data.events || []).filter((e) => Number(e.ts) >= cutoff);
      if (!events.length) {
        setStatus(t("auditNothingToExport"));
        return;
      }
      window.AdminUtils.downloadAuditJson(events);
      setStatus(t("auditToastExported", { n: events.length }));
    } catch (err) {
      setStatus(t("historyV2ToastExportFailed", { msg: err.message }));
    }
  }

  function download() {
    const kind = currentKind();
    if (kind === "full") exportFullPack();
    else if (kind === "assets") exportAssetPack();
    else if (kind === "settings") downloadSettingsSnapshot();
    else if (kind === "records") exportRecords();
    else if (kind === "audit") exportAudit();
  }

  // ── restore: one picker, the kind read from the file ────────────────────

  function readBytes(blob) {
    if (typeof blob.arrayBuffer === "function") return blob.arrayBuffer().then((b) => new Uint8Array(b));
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(new Uint8Array(r.result));
      r.onerror = () => reject(r.error);
      r.readAsArrayBuffer(blob);
    });
  }

  function utf8(bytes) {
    if (typeof TextDecoder === "function") return new TextDecoder().decode(bytes);
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    try {
      return decodeURIComponent(escape(s));
    } catch (_) {
      return s;
    }
  }

  // A tar archive: 512-byte headers, each followed by its data padded to 512.
  // Returns the member names and the parsed manifest.json, if any.
  function readTar(bytes) {
    const names = [];
    let manifest = null;
    let off = 0;
    const ascii = (a, b) => {
      let s = "";
      for (let i = a; i < b && bytes[i]; i++) s += String.fromCharCode(bytes[i]);
      return s;
    };
    while (off + 512 <= bytes.length) {
      if (bytes.subarray(off, off + 512).every((b) => b === 0)) break;
      const prefix = ascii(off + 345, off + 500);
      const name = (prefix ? prefix + "/" : "") + ascii(off, off + 100);
      const size = parseInt(ascii(off + 124, off + 136).trim() || "0", 8) || 0;
      names.push(name);
      if (name === "manifest.json") {
        try {
          manifest = JSON.parse(utf8(bytes.subarray(off + 512, off + 512 + size)));
        } catch (_) {
          manifest = null;
        }
      }
      off += 512 + Math.ceil(size / 512) * 512;
    }
    return { names, manifest };
  }

  const ASSET_PREFIXES = ["emojis/", "stickers/", "sounds/"];

  function kindFromTar(bytes) {
    const { names, manifest } = readTar(bytes);
    const tool = manifest && manifest.tool;
    if (tool === "danmu-fire asset backup") return "assets";
    if (tool === "danmu-fire backup") return "full";
    const files = names.filter((n) => n !== "manifest.json");
    if (files.length && files.every((n) => ASSET_PREFIXES.some((p) => n.startsWith(p)))) return "assets";
    return "full";
  }

  // "settings" | "full" | "assets" | null (not a backup this site writes).
  async function detectKind(file) {
    const head = await readBytes(file.slice(0, 2));
    if (head[0] === 0x1f && head[1] === 0x8b) {
      if (typeof DecompressionStream !== "function" || typeof file.stream !== "function") return "full";
      try {
        const stream = file.stream().pipeThrough(new DecompressionStream("gzip"));
        const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
        return kindFromTar(bytes);
      } catch (_) {
        // Damaged archive: let the full-backup check on the server say why.
        return "full";
      }
    }
    const text = utf8(await readBytes(file.slice(0, 64))).trimStart();
    if (!text.startsWith("{")) return null;
    // 設定快照是 {settings: {...}} 或直接是設定本身（鍵首字大寫，例如
    // Color、Speed）。場次匯出等其他 JSON 不是設定檔。
    try {
      const parsed = JSON.parse(utf8(await readBytes(file)));
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
      if (parsed.settings && typeof parsed.settings === "object" && !Array.isArray(parsed.settings)) {
        return "settings";
      }
      const keys = Object.keys(parsed);
      return keys.length && keys.every((k) => /^[A-Z]/.test(k)) ? "settings" : null;
    } catch (_) {
      return null;
    }
  }

  const restore = { file: null, kind: null, settings: null };

  function out(lines) {
    const el = document.getElementById("bk2-restore-out");
    if (!el) return;
    el.hidden = false;
    el.textContent = Array.isArray(lines) ? lines.join("\n") : String(lines);
  }

  function setApply(enabled) {
    const btn = document.getElementById("bk2-restore-apply");
    if (!btn) return;
    btn.disabled = !enabled;
    btn.title = t(enabled ? "backupApplyEnabledTitle" : "backupApplyDisabledTitle");
  }

  function resetRestore() {
    restore.file = null;
    restore.kind = null;
    restore.settings = null;
    setApply(false);
  }

  // 2026-11-14：還原只收匯出會產生的檔案；伺服器對每個略過的檔給 code，
  // 這裡換成目前語言的理由。沒有 code 的舊回應退回伺服器的英文 reason。
  const SKIP_REASON_KEYS = {
    unsafe_path: "backupSkipUnsafePath",
    not_backup_file: "backupSkipNotBackupFile",
    admin_password: "backupSkipAdminPassword",
    read_failed: "backupSkipReadFailed",
    plugin_upload_disabled: "backupSkipPluginUploadDisabled",
    webhook_no_credentials: "backupSkipWebhookNoCredentials",
    webhook_invalid: "backupSkipWebhookInvalid",
    credential_invalid: "backupSkipCredentialInvalid",
    webhook_store_mismatch: "backupSkipWebhookStoreMismatch",
    too_large: "backupSkipTooLarge",
    bad_content: "backupSkipBadContent",
  };

  // 憑證合併的說明：哪些 Webhook 更新了設定、哪些原樣保留、哪個讀不出來的
  // 憑證檔先另存了一份。
  const MERGE_NOTE_KEYS = {
    webhook_updated: "backupMergeWebhookUpdated",
    webhook_kept: "backupMergeWebhookKept",
    unreadable_file_kept: "backupMergeUnreadableKept",
    fire_token_legacy_ignored: "backupMergeFireTokenLegacy",
    ws_auth_turned_off: "backupMergeWsAuthOff",
  };

  function mergedLines(merged) {
    if (!merged || !merged.length) return [];
    return ["", t("backupMergedHeader")].concat(
      merged.map((n) => {
        const key = n && MERGE_NOTE_KEYS[n.code];
        return "  " + n.path + "：" + (key ? t(key) : n.reason);
      })
    );
  }

  function skippedLines(skipped) {
    if (!skipped || !skipped.length) return [];
    return ["", t("backupOutSkipped", { n: skipped.length })].concat(
      skipped.map((s) => {
        const key = s && SKIP_REASON_KEYS[s.code];
        return "  " + s.path + "：" + (key ? t(key) : s.reason);
      })
    );
  }

  function errorLines(result) {
    const errors = (result && result.errors) || [];
    return errors.length ? errors.map((e) => "  " + e) : [JSON.stringify(result || {}, null, 2)];
  }

  async function dryRun() {
    const input = document.getElementById("bk2-restore-file");
    const file = input && input.files && input.files[0];
    resetRestore();
    if (!file) {
      toast(t("backupRestorePickFirst"), false);
      return;
    }
    const kind = await detectKind(file);
    if (!kind) {
      out(t("backupRestoreUnknown"));
      return;
    }
    if (kind !== "settings" && file.size > MAX_PACK_BYTES) {
      out(t("backupFileTooLarge"));
      return;
    }
    const header = t("backupRestoreDetected", { kind: t(KIND_LABEL[kind]) });
    if (kind === "settings") return dryRunSettings(file, header);
    return dryRunPack(file, kind, header);
  }

  async function dryRunSettings(file, header) {
    try {
      const parsed = JSON.parse(utf8(await readBytes(file)));
      const uploaded = parsed.settings || parsed;
      if (!uploaded || typeof uploaded !== "object" || Array.isArray(uploaded)) {
        throw new Error(t("backupSettingsMustBeObject"));
      }
      const res = await fetch("/get_settings", { credentials: "same-origin" });
      const current = res.ok ? await res.json() : {};
      // 只列檔案裡有的鍵：套用時檔案沒有的設定維持不變，不是被刪掉。
      const diff = [];
      Object.keys(uploaded).forEach((k) => {
        const a = JSON.stringify(current[k]);
        const b = JSON.stringify(uploaded[k]);
        if (a === b) return;
        if (a === undefined) diff.push("+ " + k + ": " + b);
        else diff.push("~ " + k + ": " + a + " → " + b);
      });
      out([header, t("backupSettingsRestoreNote"), ""].concat(diff.length ? diff : [t("backupNoDiff")]));
      restore.kind = "settings";
      restore.settings = uploaded;
      setApply(true);
    } catch (e) {
      out([header, t("backupParseFailedDetail", { msg: e && e.message ? e.message : String(e) })]);
    }
  }

  function packEndpoint(kind) {
    return kind === "assets" ? "/admin/backup/assets/import" : "/admin/backup/import";
  }

  async function dryRunPack(file, kind, header) {
    const fd = new FormData();
    fd.append("file", file);
    try {
      const r = await window.csrfFetch(packEndpoint(kind) + "?dry_run=true", { method: "POST", body: fd });
      const result = await r.json().catch(() => ({}));
      if (!r.ok || !result.ok) {
        out([header, t("backupDryRunFailed")].concat(errorLines(result)));
        return;
      }
      const m = result.manifest || {};
      const lines = [header];
      if (kind === "full") lines.push(t("backupFullPackRestoreNote"));
      if (m.generated_at) lines.push(t("backupOutMadeAt", { when: new Date(m.generated_at * 1000).toLocaleString(ServerI18n.dateLocale?.()) }));
      if (result.credentials === "omitted") lines.push(t("backupCredentialsKept"));
      if (result.session_rules > 0) lines.push(t("backupSessionRulesNote", { n: result.session_rules }));
      lines.push("", t("backupOutWillWrite", { n: (result.members || []).length }));
      (result.members || []).forEach((mem) => lines.push("  " + mem.path + " (" + (mem.size || 0) + " B)"));
      lines.push(...skippedLines(result.skipped), ...mergedLines(result.merged));
      out(lines);
      restore.file = file;
      restore.kind = kind;
      setApply(true);
    } catch (e) {
      out([header, t("backupDryRunErrorDetail", { msg: e.message || "" })]);
    }
  }

  async function apply() {
    if (!restore.kind) {
      toast(t("backupDryRunFirst"), false);
      return;
    }
    const kind = restore.kind;
    const confirm = {
      settings: ["backupApplySettingsConfirmTitle", "cfmSubRestoreSettings", "backupApplySettingsConfirmBody", "backupApplyBtn"],
      full: ["backupApplyFullPackConfirmTitle", "cfmSubRestorePack", "backupApplyFullPackConfirmBody", "backupApplyPackConfirmLabel"],
      assets: ["backupApplyAssetPackConfirmTitle", "cfmSubRestoreAssets", "backupApplyAssetPackConfirmBody", "backupApplyAssetPackConfirmTitle"],
    }[kind];
    const ok = await window.HudConfirm?.open({
      icon: "⚠",
      title: t(confirm[0]),
      subtitle: t(confirm[1]),
      severity: "danger",
      body: t(confirm[2]),
      confirmLabel: t(confirm[3]),
    });
    if (!ok) return;
    if (kind === "settings") return applySettings();
    return applyPack(kind);
  }

  async function applySettings() {
    try {
      const res = await window.csrfFetch("/admin/settings/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: restore.settings }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        out([t("backupSettingsApplyFailed"), JSON.stringify(result.details || result, null, 2)]);
        toast(t("backupSettingsApplyFailed"), false);
        return;
      }
      out([t("backupApplyCompleteHeader"), t("backupOutSettingsApplied", { n: (result.applied || []).length })]);
      resetRestore();
      toast(t("backupSettingsApplied"), true);
    } catch (e) {
      out(t("backupApplyErrorDetail", { msg: e && e.message ? e.message : String(e) }));
      toast(t("backupNetworkError"), false);
    }
  }

  async function applyPack(kind) {
    const fd = new FormData();
    fd.append("file", restore.file);
    try {
      const r = await window.csrfFetch(packEndpoint(kind), { method: "POST", body: fd });
      const result = await r.json().catch(() => ({}));
      const lines = [];
      if (result.ok) {
        lines.push(t("backupApplyCompleteHeader"), t("backupOutApplied", { n: result.applied || 0 }));
        // 寫進去了但執行中的伺服器還握著啟動時讀的那份：不重啟的話，之後在後台
        // 改同一項設定會把還原前的內容寫回去。成功時也要講。
        if (result.restart_required) lines.push(t("backupRestartRequired"));
        if (result.session_rules > 0) lines.push(t("backupSessionRulesNote", { n: result.session_rules }));
        lines.push(...skippedLines(result.skipped), ...mergedLines(result.merged));
      } else {
        lines.push(t("backupApplyFailedHeader"));
        if (result.restart_required) lines.push(t("backupRestartRequired"));
        lines.push(...errorLines(result));
      }
      out(lines);
      if (result.ok) {
        const key = kind === "assets" ? "backupAssetPackApplied" : result.restart_required ? "backupPackAppliedRestartHint" : "backupPackApplied";
        toast(t(key, { n: result.applied }), true);
        resetRestore();
        fetchPackSummary();
        fetchAssetPackSummary();
      } else {
        toast(t("backupApplyFailedHeader"), false);
      }
    } catch (e) {
      toast(t("backupApplyErrorToast", { msg: e.message || "" }), false);
    }
  }

  // ── clear data ───────────────────────────────────────────────────────────

  async function clearHistory() {
    const ok = await window.HudConfirm?.open({
      icon: "⊘",
      title: t("backupClearHistoryConfirmTitle"),
      subtitle: t("cfmSubClearHistory"),
      severity: "danger",
      body: t("backupClearHistoryConfirmBody"),
      confirmLabel: t("backupClearHistoryConfirmLabel"),
    });
    if (!ok) return;
    try {
      const res = await window.csrfFetch("/admin/history/clear", { method: "POST" });
      toast(t(res.ok ? "backupHistoryCleared" : "backupClearFailed"), res.ok);
      if (res.ok) fetchPackSummary();
    } catch (e) {
      toast(t("backupNetworkError"), false);
    }
  }

  function bindFactoryConfirm() {
    const input = document.getElementById("bk2-factory-confirm");
    const btn = document.getElementById("bk2-factory-reset");
    if (!input || !btn) return;
    input.addEventListener("input", () => {
      const typed = input.value.trim() === "reset";
      btn.classList.toggle("is-ready", typed);
      btn.disabled = !typed;
    });
    btn.addEventListener("click", factoryReset);
  }

  async function factoryReset() {
    const input = document.getElementById("bk2-factory-confirm");
    const btn = document.getElementById("bk2-factory-reset");
    if ((input?.value || "").trim() !== "reset") {
      toast(t("backupEnterResetToConfirm"), false);
      return;
    }
    const ok = await window.HudConfirm?.open({
      icon: "⊘",
      title: t("backupSecFactoryReset"),
      subtitle: t("cfmSubFactoryReset"),
      severity: "danger",
      body: t("backupFactoryResetConfirmBody"),
      confirmLabel: t("backupFactoryResetConfirmLabel"),
    });
    if (!ok) return;
    try {
      if (btn) btn.disabled = true;
      const res = await window.csrfFetch("/admin/backup/factory-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirm: "reset" }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) {
        toast(t("backupFactoryResetFailed"), false);
        if (btn) btn.disabled = false;
        return;
      }
      if (input) input.value = "";
      if (btn) {
        btn.classList.remove("is-ready");
        btn.disabled = true;
      }
      toast(t("backupFactoryResetDone"), true);
      fetchPackSummary();
    } catch (e) {
      if (btn) btn.disabled = false;
      toast(t("backupFactoryResetNetworkError"), false);
    }
  }

  // ── wiring ───────────────────────────────────────────────────────────────

  function bind() {
    const page = document.getElementById(PAGE_ID);
    document.getElementById("bk2-kind")?.addEventListener("change", (e) => showKind(e.target.value));
    document.getElementById("bk2-download")?.addEventListener("click", download);
    page?.querySelector('[data-bk2-kind="records"]')?.addEventListener("change", refreshRecordPreview);
    document.getElementById("bk2-pack-include-records")?.addEventListener("change", renderPackSummary);
    document.getElementById("bk2-restore-file")?.addEventListener("change", () => {
      resetRestore();
      const el = document.getElementById("bk2-restore-out");
      if (el) el.hidden = true;
    });
    document.getElementById("bk2-restore-dryrun")?.addEventListener("click", dryRun);
    document.getElementById("bk2-restore-apply")?.addEventListener("click", apply);
    document.getElementById("bk2-clear-history")?.addEventListener("click", clearHistory);
    bindFactoryConfirm();
    fetchPackSummary();
    fetchAssetPackSummary();
  }

  // `#/system/backup?export=records` (command palette, the records page)
  // opens the page with that kind selected.
  function applyQuery() {
    const m = /[?&]export=([a-z]+)/.exec(location.hash || "");
    const select = document.getElementById("bk2-kind");
    if (!m || !select || !KINDS.includes(m[1])) return;
    select.value = m[1];
    showKind(m[1]);
  }

  function syncVisibility() {
    const shell = document.querySelector(".admin-dash-grid");
    const page = document.getElementById(PAGE_ID);
    if (!shell || !page) return;
    const visible = (shell.dataset.activeLeaf || shell.dataset.activeRoute) === "backup";
    page.style.display = visible ? "" : "none";
    if (!visible) return;
    if (!page.dataset.bound) {
      page.dataset.bound = "1";
      bind();
    }
    applyQuery();
  }

  function inject() {
    const grid = document.getElementById("settings-grid");
    if (!grid || document.getElementById(PAGE_ID)) return;
    grid.insertAdjacentHTML("beforeend", pageTemplate());
    syncVisibility();
  }

  function boot() {
    if (!window.DANMU_CONFIG?.session?.logged_in) return;
    document.addEventListener("admin-panel-rendered", inject);
    document.addEventListener("admin-route-applied", syncVisibility);
    inject();
  }

  window.AdminBackup = { readTar, kindFromTar, detectKind };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
