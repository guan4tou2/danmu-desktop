/**
 * Admin · Poll Builder (multi-question master-detail) — extracted
 * from admin.js 2026-04-28 Group D-3 split, fifth pass.
 *
 * Owns sec-polls — the v5 master-detail poll editor + live HUD +
 * results view + session controls. NOT the legacy single-question
 * flow (that lives in admin-poll.js, which still binds to
 * #pollQuestion / .poll-option-input via a hidden compat shim).
 *
 * Renders into #settings-grid on `admin-panel-rendered`. ~975 lines
 * of master-detail rendering / DnD reorder / live tick / countdown /
 * session start-advance-end / poll-results aggregation.
 *
 * Globals: csrfFetch / showToast / AdminUtils.escapeHtml.
 *
 * Pattern matches earlier Group D-3 extractions (admin-replay-controls /
 * admin-ratelimit / admin-viewer-theme / admin-system-overview): IIFE
 * + module-private state + admin-panel-rendered self-bind +
 * MutationObserver fallback + idempotent guards.
 */
(function () {
  "use strict";

  const SECTION_ID = "sec-polls";
  const escapeHtml = (window.AdminUtils && window.AdminUtils.escapeHtml) || function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // D-4：頁面外殼原本是模組頂層 const POLL_HTML——模組 parse 時 ServerI18n
  // 尚未 init，硬翻會拿到原始 key。改成 _renderHtml() 呼叫時才組字串
  // （呼叫點在 init()，於 admin-panel-rendered / DOMContentLoaded 之後）。
  function _renderHtml() {
    return `
      <div id="sec-polls" class="admin-poll-page-v5 hud-page-stack lg:col-span-2" data-tpl="C" data-poll-view="builder">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("pollBuilderPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("pollBuilderPageNote")}
            <a class="admin-poll-deeplink" href="#/poll-deepdive" title="${ServerI18n.t("pollBuilderDeepdiveTitle")}">${ServerI18n.t("pollBuilderDeepdiveLink")}</a></p>
        </div>

        <!-- BUILDER VIEW -->
        <div class="admin-poll-master-detail" data-poll-view-builder>
          <!-- LEFT · queue with real DnD -->
          <aside class="admin-poll-queue-panel">
            <!-- v8（2026-08-19 設計稿 07 · R2）：QUEUE 英文對照拿掉，
                 「題目佇列」改成稿上的「排隊中的題目」——後者是白話，
                 前者是資料結構的名字。 -->
            <div class="admin-ui-group-label">${ServerI18n.t("pollQueueTitle")}</div>
            <div class="admin-poll-queue" data-poll-queue></div>
            <button type="button" class="admin-poll-add-btn" data-poll-action="add">${ServerI18n.t("pollBuilderAddQuestion")}</button>

            <!-- 快速範本（稿上有、原本沒有）：三個最常見的題型一鍵開好，
                 省掉「新增 → 打字 → 再新增一個選項」的來回。 -->
            <div class="admin-poll-templates">
              <span class="tpl-label">${ServerI18n.t("pollTemplatesLabel")}</span>
              <button type="button" class="admin-ui-chip" data-poll-template="yesno">${ServerI18n.t("pollTemplateYesNo")}</button>
              <button type="button" class="admin-ui-chip" data-poll-template="stars">${ServerI18n.t("pollTemplateStars")}</button>
              <button type="button" class="admin-ui-chip" data-poll-template="four">${ServerI18n.t("pollTemplateFourImg")}</button>
            </div>

            <div class="admin-poll-mode">
              <div class="admin-ui-group-label">${ServerI18n.t("pollBuilderPlayModeLabel")}</div>
              <div class="admin-ui-seg mode-row">
                <button type="button" class="seg-item is-active" data-poll-mode="manual"
                  title="${ServerI18n.t("pollBuilderModeManualSub")}">${ServerI18n.t("pollBuilderModeManual")}</button>
                <button type="button" class="seg-item" data-poll-mode="auto"
                  title="${ServerI18n.t("pollBuilderAutoAdvanceDesc")}">${ServerI18n.t("pollBuilderModeAuto")}</button>
              </div>
            </div>

            <!-- Multi-question session controls (P0-1) -->
            <div class="admin-poll-session" data-poll-session>
              <div class="session-status" data-poll-session-status>
                <span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>
              </div>
              <div class="session-actions">
                <button type="button" class="admin-ui-action is-primary admin-poll-session-action" data-poll-session-action="start">${ServerI18n.t("pollSessionStartBtn")}</button>
                <button type="button" class="admin-ui-action admin-poll-session-action" data-poll-session-action="advance" hidden>${ServerI18n.t("pollBuilderNextQuestionBtn")}</button>
                <button type="button" class="admin-ui-action is-danger admin-poll-session-action" data-poll-session-action="end" hidden>${ServerI18n.t("pollBuilderEndSessionBtn")}</button>
              </div>
            </div>
          </aside>

          <!-- RIGHT · active question editor -->
          <main class="admin-poll-editor" data-poll-editor></main>
        </div>

        <!-- LIVE HUD VIEW (rendered by renderLive()) -->
        <div class="admin-polls-live" data-poll-view-live hidden></div>

        <!-- RESULTS VIEW (rendered by renderResults()) -->
        <div class="admin-polls-results" data-poll-view-results hidden></div>

        <!-- Legacy single-question inputs retained for admin-poll.js compatibility -->
        <div class="admin-poll-legacy" hidden>
          <input type="text" id="pollQuestion" />
          <div id="pollOptionsContainer">
            <input type="text" class="poll-option-input" />
            <input type="text" class="poll-option-input" />
          </div>
          <button id="pollAddOptionBtn"></button>
          <button id="pollRemoveOptionBtn"></button>
          <button id="pollCreateBtn"></button>
          <button id="pollEndBtn"></button>
          <button id="pollResetBtn"></button>
        </div>

        <div id="pollStatusDisplay" class="admin-poll-status"></div>
      </div>
  `;
  }

  function _initController() {
      const sec = document.getElementById("sec-polls");
      if (!sec) return;
      const queueEl = sec.querySelector("[data-poll-queue]");
      const editorEl = sec.querySelector("[data-poll-editor]");
      const builderEl = sec.querySelector("[data-poll-view-builder]");
      const liveEl = sec.querySelector("[data-poll-view-live]");
      const resultsEl = sec.querySelector("[data-poll-view-results]");

      const STORAGE_KEY = "danmu.adminPollQueue.v2";
      function qid() { return "q_" + Math.random().toString(36).slice(2, 8); }
      function oid() { return "o_" + Math.random().toString(36).slice(2, 6); }
      function newOpt(letter) {
        // 2026-10-29：img 欄位移除。選項圖片從來沒有上傳管道。
        return { id: oid(), label: "" };
      }
      function newQuestion() {
        // 2026-10-29：multi / crop 移除——兩者只寫本機 state，建立請求不送。
        return {
          id: qid(), text: "", timer: 90,
          image_url: "", server_q_id: "",
          options: [newOpt("A"), newOpt("B")],
        };
      }

      // Live mirror of GET /admin/poll/status — populated by beginSessionPolling().
      // Contains { state, active, current_index, started_at, questions: [{ id, text,
      // total_votes, options: [{ key, text, count, percentage }], time_limit_seconds }] }.
      let pollState = null;
      // viewMode: "builder" | "live" | "results"; derived from pollState + last
      // ended snapshot. Builder is the default; transitions:
      //   builder → live  on session start (pollState.active === true)
      //   live    → results on END (pollState.state === "ended" && we have data)
      //   results → builder on "新投票 / Reset"
      let viewMode = "builder";
      // Last server snapshot captured at end-time so Results stays available
      // after the server clears state. Cleared when user resets.
      let endedSnapshot = null;
      // Per-question results pagination index (0-based).
      let resultsIdx = 0;
      // Live HUD broadcast toggles + UI animation timer.
      let autoAdvance = false;
      // Only the tab that enabled the timer should resume advancing on reload.
      const autoKey = "danmu.poll.autoAdvance";
      function setAutoAdvance(enabled) {
        autoAdvance = enabled;
        try {
          if (enabled) sessionStorage.setItem(autoKey, session.pollId);
          else sessionStorage.removeItem(autoKey);
        } catch (_) { /* Storage may be unavailable. The current tab still works. */ }
      }
      let transitioning = false;
      let liveTickTimer = null;
      let queue = [];
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          // localStorage may contain either raw array (old) or {queue, ...} (new).
          if (Array.isArray(parsed)) queue = parsed;
          else if (parsed && Array.isArray(parsed.queue)) queue = parsed.queue;
        }
      } catch (_) {}
      if (!Array.isArray(queue) || queue.length === 0) queue = [newQuestion()];
      // Backfill new fields on questions saved by older clients.
      queue.forEach(q => {
        if (typeof q.image_url !== "string") q.image_url = "";
        if (typeof q.server_q_id !== "string") q.server_q_id = "";
      });
      let activeId = queue[0].id;
      let mode = "manual";
      let dragQId = null;
      let dragOptId = null;
      // Multi-question session state (P0-1)
      let session = { pollId: "", active: false, currentIndex: -1, statusTimer: null };
      function persist() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ queue, activeId, mode })); } catch (_) {} }
      function findQ(id) { return queue.find(q => q.id === id); }
      function patchQ(id, v) { const q = findQ(id); if (q) Object.assign(q, v); }
      function reorder(arr, from, to) { const next = arr.slice(); const [m] = next.splice(from, 1); next.splice(to, 0, m); return next; }

      function renderQueue() {
        queueEl.innerHTML = "";
        queue.forEach((q, i) => {
          const row = document.createElement("div");
          row.className = "admin-poll-qrow";
          if (q.id === activeId) row.classList.add("is-active");
          const sessionRunning = session.active && session.currentIndex === i;
          if (sessionRunning) row.classList.add("is-running");
          row.dataset.qid = q.id;
          row.draggable = true;
          // 2026-10-29：meta 不再提 crop、不算選項圖。兩者從來只存在本機
          // state：建立請求不送、後端 schema 也不收（unknown = EXCLUDE）。
          const hasImg = !!q.image_url;
          row.innerHTML = `
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">⋮⋮</span>
            <span class="idx">${i + 1}</span>
            <div class="info">
              <div class="text">${escapeHtml(q.text || ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount", { n: q.options.length })}${ServerI18n.t("uiListSep")}${q.timer === 0 ? ServerI18n.t("pollBuilderNoTimeLimit") : q.timer + "s"}${ServerI18n.t("uiListSep")}${hasImg ? ServerI18n.t("pollBuilderHasImage") : ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${sessionRunning ? '<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">● ' + ServerI18n.t("uiLive") + '</span>' : (q.id === activeId ? `<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>` : "")}
          `;
          queueEl.appendChild(row);
        });
      }

      function renderEditor() {
        const q = findQ(activeId) || queue[0];
        if (!q) { editorEl.innerHTML = ""; return; }
        const idx = queue.indexOf(q);
        editorEl.innerHTML = `
          <div class="admin-poll-edit-head">
            <span class="idx">${idx + 1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle", { n: idx + 1 })}</span>
            </div>
            <span class="progress">Q${idx + 1} / ${queue.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${escapeHtml(q.text || "")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${q.image_url ? `
              <img class="admin-poll-q-image-thumb" src="${escapeHtml(q.image_url)}" alt="" />
              <button type="button" class="admin-ui-action is-danger admin-poll-editor-action" data-ed-action="remove-q-image">${ServerI18n.t("pollBuilderRemoveImage")}</button>
            ` : `
              <button type="button" class="admin-ui-action admin-poll-editor-action" data-ed-action="upload-q-image">${ServerI18n.t("pollBuilderUploadImageBtn")}</button>
              <input type="file" data-ed-q-image-input accept="image/jpeg,image/png,image/webp" hidden />
            `}
          </div>

          <!-- 2026-10-29：裁切比例列移除。q.crop 只寫本機 state——建立請求
               不送、PollQuestionSchema 不收，觀眾端從來沒有讀過它。 -->
          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderOptionsFieldLabel")}</div>
          <div class="admin-poll-opts" data-ed-opts>
            ${q.options.map((opt, oi) => `
              <div class="admin-poll-opt" data-oid="${opt.id}" draggable="true">
                <span class="drag-handle">⋮⋮</span>
                <span class="opt-tag">${String.fromCharCode(65 + oi)}</span>
                <!-- 2026-10-29：選項圖片鈕移除。它只把 opt.img 設成字串
                     "placeholder"，沒有上傳、沒有送出、後端 schema 也只收
                     options 字串陣列——是一顆看起來能用的假按鈕。 -->
                <input type="text" data-ed-opt-text="${opt.id}" value="${escapeHtml(opt.label || "")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder", { letter: String.fromCharCode(65 + oi) })}" maxlength="100" />
                ${q.options.length > 2 ? `<button type="button" class="opt-remove" data-ed-opt-remove="${opt.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>` : ""}
              </div>
            `).join("")}
            ${q.options.length < 6 ? `<button type="button" class="admin-poll-opt-add" data-ed-opt-add>${ServerI18n.t("pollBuilderAddOptionBtn", { n: q.options.length })}</button>` : ""}
          </div>

          <div class="admin-poll-edit-foot">
            <label class="foot-field">
              <span>${ServerI18n.t("pollBuilderTimeLimitLabel")}</span>
              <select data-ed-timer>
                <option value="30"${q.timer === 30 ? " selected" : ""}>30s</option>
                <option value="90"${q.timer === 90 ? " selected" : ""}>90s</option>
                <option value="180"${q.timer === 180 ? " selected" : ""}>${ServerI18n.t("pollBuilderTimer3Min")}</option>
                <option value="300"${q.timer === 300 ? " selected" : ""}>${ServerI18n.t("pollBuilderTimer5Min")}</option>
                <option value="0"${q.timer === 0 ? " selected" : ""}>${ServerI18n.t("pollBuilderNoTimeLimit")}</option>
              </select>
            </label>
            <!-- 2026-10-29：「允許多選」移除。q.multi 只寫本機 state，建立
                 請求沒有這個欄位、PollQuestionSchema 也不收——觀眾端從頭到
                 尾都是單選。要回來就得整條串：schema → poll_service →
                 viewer 投票 UI → 計票。 -->
            <div class="foot-spacer"></div>
            <!-- 2026-07-30：「START Qn」舊路徑移除——它繞過 session 模型直打
                 舊單題 /admin/poll/create、前端自己 watchAndAdvance，連圖片
                 都傳不了。唯一的開始入口是左欄 START SESSION（P0-1 模型）。 -->
            <button type="button" class="admin-ui-action is-danger admin-poll-editor-action" data-ed-action="remove-q">${ServerI18n.t("pollBuilderDeleteThisQuestion")}</button>
          </div>
        `;
      }

      function render() {
        // Decide view mode based on session + ended snapshot.
        if (pollState && pollState.active) viewMode = "live";
        else if (endedSnapshot) viewMode = "results";
        else viewMode = "builder";
        sec.dataset.pollView = viewMode;
        const legacyStatus = sec.querySelector("#pollStatusDisplay");
        if (legacyStatus) legacyStatus.hidden = viewMode !== "builder";
        builderEl.hidden = viewMode !== "builder";
        liveEl.hidden = viewMode !== "live";
        resultsEl.hidden = viewMode !== "results";
        renderQueue();
        renderEditor();
        renderSessionStatus();
        if (viewMode === "live") renderLive();
        else if (viewMode === "results") renderResults();
        // Toggle the live tick (1Hz UI refresh for the countdown ring) only
        // when on Live view — saves CPU on Builder/Results.
        if (viewMode === "live") startLiveTick();
        else stopLiveTick();
      }

      function startLiveTick() {
        if (liveTickTimer) return;
        liveTickTimer = setInterval(() => {
          if (viewMode !== "live" || !pollState || !pollState.active) return;
          updateLiveCountdown();
        }, 1000);
      }
      function stopLiveTick() {
        if (liveTickTimer) { clearInterval(liveTickTimer); liveTickTimer = null; }
      }

      // ─── Live HUD ────────────────────────────────────────────────────────
      // Computes time-left in seconds from started_at + time_limit. null if no limit.
      function computeRemain(question, startedAt) {
        if (!question || !question.time_limit_seconds) return null;
        if (!startedAt) return question.time_limit_seconds;
        const elapsed = Date.now() / 1000 - startedAt;
        return Math.max(0, Math.ceil(question.time_limit_seconds - Math.max(0, elapsed)));
      }
      function fmtMmSs(secs) {
        if (secs == null) return "∞";
        const m = String(Math.floor(secs / 60)).padStart(2, "0");
        const s = String(secs % 60).padStart(2, "0");
        return `${m}:${s}`;
      }

      // 倒數到 0 之後伺服器就不再收這一題的票（2026-12-24），所以寫「時間到」
      // 而不是停在 00:00，主持人才知道不用再等。
      function fmtRemain(remain, limit) {
        if (remain == null) return ServerI18n.t("pollBuilderNoTimeLimit");
        if (limit > 0 && remain === 0) return ServerI18n.t("pollBuilderTimeUp");
        return fmtMmSs(remain);
      }

      function renderLive() {
        if (!pollState || !pollState.questions || pollState.questions.length === 0) {
          liveEl.innerHTML = "";
          return;
        }
        const idx = pollState.current_index >= 0 ? pollState.current_index : 0;
        const total = pollState.questions.length;
        const q = pollState.questions[idx];
        const remain = computeRemain(q, pollState.question_started_at ?? pollState.started_at);
        const limit = q.time_limit_seconds || 0;
        const ringPct = limit > 0 && remain != null ? Math.max(0, Math.min(1, remain / limit)) : 1;
        const lowTime = limit > 0 && remain != null && remain <= Math.max(5, limit * 0.15);
        const totalVotes = q.options.reduce((s, o) => s + (o.count || 0), 0);
        // Sort options by votes desc for the bar list (leader on top), but
        // preserve original letter labels.
        const sortedOpts = [...q.options].sort((a, b) => (b.count || 0) - (a.count || 0));
        const maxCount = sortedOpts[0] ? sortedOpts[0].count : 0;
        const nextQ = pollState.questions[idx + 1];

        const ringSize = 110;
        const ringR = ringSize / 2 - 6;
        const ringC = 2 * Math.PI * ringR;
        const ringDash = ringC * ringPct;

        liveEl.innerHTML = `
          <div class="admin-polls-live-grid">
            <!-- LEFT · big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} #${escapeHtml((pollState.poll_id || "").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress", { idx: `<strong>${idx + 1}</strong>`, total: total })}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${ringSize} ${ringSize}" width="56" height="56">
                      <circle cx="${ringSize/2}" cy="${ringSize/2}" r="${ringR}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${ringSize/2}" cy="${ringSize/2}" r="${ringR}" fill="none"
                        stroke="${lowTime ? 'var(--hud-crimson)' : 'var(--color-primary)'}" stroke-width="5"
                        stroke-dasharray="${ringDash} ${ringC}" stroke-linecap="round"
                        transform="rotate(-90 ${ringSize/2} ${ringSize/2})"
                        style="filter: drop-shadow(0 0 4px ${lowTime ? 'var(--hud-crimson)' : 'var(--color-primary)'})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${lowTime ? 'is-low' : ''}" data-live-mmss>${escapeHtml(fmtRemain(remain, limit))}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${escapeHtml(q.text || "")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${sortedOpts.map(o => {
                  const pct = totalVotes > 0 ? (o.count / totalVotes) * 100 : 0;
                  const isLeader = (o.count || 0) > 0 && (o.count === maxCount);
                  return `
                    <div class="admin-polls-live-bar ${isLeader ? 'is-leader' : ''}">
                      <div class="row">
                        <span class="tag">${escapeHtml(o.key)}</span>
                        <span class="lbl">${escapeHtml(o.text || "")}</span>
                        ${isLeader ? `<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>` : ''}
                        <span class="pct">${pct.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount", { n: o.count })}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${pct.toFixed(1)}%"></div></div>
                    </div>
                  `;
                }).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel", { total: `<strong data-live-total>${totalVotes}</strong>` })}</span>
                ${nextQ ? `<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel", { text: `<em>${escapeHtml(nextQ.text || "")}</em>` })}</span>` : ''}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${idx >= total - 1 ? 'disabled' : ''}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT · queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${idx + 1}/${total}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${pollState.questions.map((qq, i) => {
                    const status = i < idx ? "done" : (i === idx ? "active" : "queued");
                    return `
                      <div class="admin-polls-live-qmini is-${status}">
                        <span class="idx">${status === "done" ? "✓" : (i + 1)}</span>
                        <span class="t">${escapeHtml(qq.text || ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${status === "active" ? '<span class="dot"></span>' : ''}
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderPlayModeLabel")}</span>
                </div>
                <div class="admin-polls-live-toggles">
                  <button type="button" role="switch" aria-checked="${autoAdvance}"
                    class="admin-polls-live-toggle ${autoAdvance ? 'is-on' : ''}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `;
      }

      // Updates only the countdown ring + mmss + total (avoids full re-render
      // every second; the bars only change when /admin/poll/status fetch returns).
      function updateLiveCountdown() {
        if (!pollState || !pollState.active) return;
        const idx = pollState.current_index >= 0 ? pollState.current_index : 0;
        const q = pollState.questions[idx];
        if (!q) return;
        const remain = computeRemain(q, pollState.question_started_at ?? pollState.started_at);
        const limit = q.time_limit_seconds || 0;
        const mmssEl = liveEl.querySelector("[data-live-mmss]");
        const ringEl = liveEl.querySelector("[data-live-ring]");
        if (mmssEl) {
          mmssEl.textContent = fmtRemain(remain, limit);
          mmssEl.classList.toggle("is-low", limit > 0 && remain != null && remain <= Math.max(5, limit * 0.15));
        }
        if (ringEl && limit > 0 && remain != null) {
          const r = +ringEl.getAttribute("r");
          const c = 2 * Math.PI * r;
          const pct = Math.max(0, Math.min(1, remain / limit));
          ringEl.setAttribute("stroke-dasharray", `${c * pct} ${c}`);
          const low = remain <= Math.max(5, limit * 0.15);
          ringEl.setAttribute("stroke", low ? "var(--hud-crimson)" : "var(--color-primary)");
        }
        // Auto-advance hook: if toggle is on and timer elapsed, fire advance.
        if (autoAdvance && limit > 0 && remain === 0) {
          const onLast = idx >= pollState.questions.length - 1;
          if (!onLast) sessionAdvance();
          else sessionEnd();
        }
      }

      // ─── Results ─────────────────────────────────────────────────────────
      function renderResults() {
        const snap = endedSnapshot;
        if (!snap || !snap.questions || snap.questions.length === 0) {
          resultsEl.innerHTML = "";
          return;
        }
        const total = snap.questions.length;
        const safeIdx = Math.max(0, Math.min(resultsIdx, total - 1));
        const q = snap.questions[safeIdx];
        const totalVotes = q.options.reduce((s, o) => s + (o.count || 0), 0);
        const ranked = [...q.options].sort((a, b) => (b.count || 0) - (a.count || 0));
        const winner = ranked[0] || { key: "-", text: "—", count: 0 };
        const leaders = ranked.filter(o => o.count > 0 && o.count === winner.count);
        const runnerUp = ranked[1];
        const winnerPct = totalVotes > 0 ? (winner.count / totalVotes) * 100 : 0;
        const lead = runnerUp ? Math.max(0, winner.count - runnerUp.count) : winner.count;
        const startedAt = snap.started_at || 0;
        const endedAt = snap.ended_at || (Date.now() / 1000);
        const durSec = Math.max(0, Math.round(endedAt - startedAt));

        resultsEl.innerHTML = `
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${total > 1 ? `
                <div class="admin-polls-results-tabs" role="group">
                  ${snap.questions.map((qq, i) => `
                    <button type="button" aria-pressed="${i === safeIdx}" class="${i === safeIdx ? 'is-active' : ''}" data-results-tab="${i}">
                      Q${i + 1}<span class="t">${escapeHtml((qq.text || "").slice(0, 24))}</span>
                    </button>
                  `).join("")}
                </div>` : ''}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${safeIdx + 1}/${total}${ServerI18n.t("uiListSep")}${ServerI18n.t("pollBuilderResultsMetaLine", { dur: fmtMmSs(durSec), n: totalVotes })}</span>
                </div>
                <div class="text">${escapeHtml(q.text || "")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${leaders.length === 1 ? `<div class="badge">${escapeHtml(winner.key)}</div>
                <div class="info">
                  <div class="lbl">${escapeHtml(winner.text || "—")}</div>
                  <div class="sub">${escapeHtml(window.AdminUtils.joinList([ServerI18n.t("pollBuilderVoteCount", { n: winner.count }), winnerPct.toFixed(1) + "%", runnerUp ? ServerI18n.t("pollBuilderLeadOverRunnerUp", { lead: lead }) : ""]))}</div>
                </div>
                <div class="pct">${winnerPct.toFixed(0)}<span>%</span></div>` : `
                <div class="info">
                  <div class="lbl">${ServerI18n.t(leaders.length ? "pollResultsTie" : "pollResultsEmpty")}</div>
                  ${leaders.length ? `<div class="sub">${escapeHtml(window.AdminUtils.joinList(leaders.map(o => o.key)))}</div>` : ""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${window.AdminUtils.withNote(ServerI18n.t("uiResults"), ServerI18n.t("pollBuilderVoteCount", { n: totalVotes }))}</span>
                </div>
                ${ranked.map(o => {
                  const pct = totalVotes > 0 ? (o.count / totalVotes) * 100 : 0;
                  const isW = leaders.includes(o);
                  const position = ranked.findIndex(item => item.count === o.count) + 1;
                  return `
                    <div class="admin-polls-results-bar ${isW ? 'is-winner' : ''}">
                      <div class="row">
                        <span class="rank">${totalVotes ? "#" + position : "—"}</span>
                        <span class="tag">${escapeHtml(o.key)}</span>
                        <span class="lbl">${escapeHtml(o.text || "")}</span>
                        <span class="pct">${pct.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount", { n: o.count })}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${pct.toFixed(1)}%"></div></div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>

            <aside class="admin-polls-results-rail">
              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderParticipationTitle")}</span>
                </div>
                <div class="admin-polls-results-stat">
                  <span class="big">${totalVotes}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel", { n: q.options.length })}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${q.time_limit_seconds ? fmtMmSs(q.time_limit_seconds) : ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${snap.started_at ? new Date(snap.started_at * 1000).toLocaleTimeString() : '—'}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${snap.ended_at ? new Date(snap.ended_at * 1000).toLocaleTimeString() : '—'}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${fmtMmSs(durSec)}</span></div>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderActionsTitle")}</span>
                </div>
                <div class="admin-polls-results-actions">
                  <button type="button" class="admin-polls-results-btn" data-results-action="copy">${ServerI18n.t("pollBuilderCopyResultsBtn")}</button>
                  <button type="button" class="admin-polls-results-btn" data-results-action="csv">${ServerI18n.t("pollBuilderExportCsvBtn")}</button>
                  <button type="button" class="admin-polls-results-btn" data-results-action="json">${ServerI18n.t("pollBuilderExportJsonBtn")}</button>
                  <button type="button" class="admin-polls-results-btn is-primary" data-results-action="reset">${ServerI18n.t("pollBuilderNewPollBtn")}</button>
                </div>
              </div>
            </aside>
          </div>
        `;
      }

      // Build a CSV line from the snapshot for export.
      function buildResultsCsv(snap) {
        const rows = [["question_index", "question", "option_key", "option_text", "count", "percentage"]];
        snap.questions.forEach((qq, i) => {
          const tot = qq.options.reduce((s, o) => s + (o.count || 0), 0);
          qq.options.forEach(o => {
            const pct = tot > 0 ? ((o.count / tot) * 100).toFixed(1) : "0";
            rows.push([i + 1, qq.text, o.key, o.text, o.count, pct]);
          });
        });
        return rows.map(r => r.map(window.AdminUtils.csvCell).join(",")).join("\n");
      }

      function downloadBlob(name, mime, text) {
        const blob = new Blob([text], { type: mime });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = name;
        document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
      }

      // ─── Click delegation for Live + Results views ────────────────────────
      sec.addEventListener("click", (e) => {
        // Live HUD
        const liveAction = e.target.closest("[data-live-action]");
        if (liveAction) {
          const a = liveAction.dataset.liveAction;
          if (a === "advance") sessionAdvance();
          else if (a === "end") sessionEnd();
          else if (a === "pause") {
            // Client-side: stops auto-advance + keeps state. Reflected as visual hint only.
            setAutoAdvance(false);
            renderLive();
          }
          return;
        }
        const liveToggle = e.target.closest("[data-live-toggle]");
        if (liveToggle) {
          setAutoAdvance(!autoAdvance);
          liveToggle.classList.toggle("is-on", autoAdvance);
          liveToggle.setAttribute("aria-checked", String(autoAdvance));
          return;
        }
        // Results
        const resTab = e.target.closest("[data-results-tab]");
        if (resTab) {
          resultsIdx = +resTab.dataset.resultsTab || 0;
          renderResults();
          resultsEl.querySelector(`[data-results-tab="${resultsIdx}"]`)?.focus({ preventScroll: true });
          return;
        }
        const resAct = e.target.closest("[data-results-action]");
        if (resAct) {
          const a = resAct.dataset.resultsAction;
          const snap = endedSnapshot;
          if (!snap) return;
          if (a === "copy") {
            const text = snap.questions.map((qq, i) => {
              const tot = qq.options.reduce((s, o) => s + (o.count || 0), 0);
              const lines = qq.options.map(o => {
                const pct = tot > 0 ? ((o.count / tot) * 100).toFixed(1) : "0.0";
                return `  ${o.key}. ${o.text} — ${ServerI18n.t("pollBuilderVoteCount", { n: o.count })} (${pct}%)`;
              });
              return `Q${i + 1}: ${qq.text}\n${lines.join("\n")}`;
            }).join("\n\n");
            window.AdminUtils.copyText(text, ServerI18n.t("pollBuilderToastResultsCopied"));
          } else if (a === "csv") {
            downloadBlob(`poll_${(snap.poll_id || "results").slice(-8)}.csv`, "text/csv;charset=utf-8", buildResultsCsv(snap));
          } else if (a === "json") {
            downloadBlob(`poll_${(snap.poll_id || "results").slice(-8)}.json`, "application/json", JSON.stringify(snap, null, 2));
          } else if (a === "reset") {
            endedSnapshot = null;
            resultsIdx = 0;
            render();
          }
          return;
        }
      });

      // Queue drag-reorder
      queueEl.addEventListener("dragstart", (e) => {
        const row = e.target.closest(".admin-poll-qrow");
        if (!row) return;
        dragQId = row.dataset.qid;
        row.classList.add("is-dragging");
      });
      queueEl.addEventListener("dragend", (e) => {
        const row = e.target.closest(".admin-poll-qrow");
        if (row) row.classList.remove("is-dragging");
        dragQId = null;
        queueEl.querySelectorAll(".is-drag-over").forEach(r => r.classList.remove("is-drag-over"));
      });
      queueEl.addEventListener("dragover", (e) => {
        e.preventDefault();
        const row = e.target.closest(".admin-poll-qrow");
        if (!row || !dragQId || row.dataset.qid === dragQId) return;
        queueEl.querySelectorAll(".is-drag-over").forEach(r => r.classList.remove("is-drag-over"));
        row.classList.add("is-drag-over");
      });
      queueEl.addEventListener("drop", (e) => {
        e.preventDefault();
        const row = e.target.closest(".admin-poll-qrow");
        if (!row || !dragQId) return;
        const from = queue.findIndex(q => q.id === dragQId);
        const to = queue.findIndex(q => q.id === row.dataset.qid);
        if (from < 0 || to < 0 || from === to) return;
        queue = reorder(queue, from, to);
        persist(); render();
      });
      queueEl.addEventListener("click", (e) => {
        const row = e.target.closest(".admin-poll-qrow");
        if (!row) return;
        activeId = row.dataset.qid;
        persist(); render();
      });

      // Editor inputs
      editorEl.addEventListener("input", (e) => {
        const q = findQ(activeId);
        if (!q) return;
        if (e.target.matches("[data-ed-text]")) {
          q.text = e.target.value;
          persist(); renderQueue();
          return;
        }
        if (e.target.matches("[data-ed-opt-text]")) {
          const oid = e.target.dataset.edOptText;
          const opt = q.options.find(o => o.id === oid);
          if (opt) { opt.label = e.target.value; persist(); renderQueue(); }
        }
      });
      editorEl.addEventListener("change", (e) => {
        const q = findQ(activeId);
        if (!q) return;
        if (e.target.matches("[data-ed-timer]")) { q.timer = +e.target.value; persist(); renderQueue(); }
      });
      editorEl.addEventListener("click", async (e) => {
        const q = findQ(activeId);
        if (!q) return;
        // 2026-10-29：data-ed-crop / data-ed-opt-img 兩個分支移除——
        // 對應的 UI 已退場，只寫本機 state 的行為不該留下來。
        const rem = e.target.closest("[data-ed-opt-remove]");
        if (rem) {
          const oid = rem.dataset.edOptRemove;
          if (q.options.length > 2) { q.options = q.options.filter(o => o.id !== oid); persist(); renderEditor(); renderQueue(); }
          return;
        }
        if (e.target.closest("[data-ed-opt-add]")) {
          if (q.options.length < 6) { q.options.push(newOpt()); persist(); renderEditor(); renderQueue(); }
          return;
        }
        const act = e.target.closest("[data-ed-action]");
        if (act) {
          if (act.dataset.edAction === "remove-q") {
            if (queue.length > 1) {
              const ok = await window.HudConfirm?.open({
                icon: "⊘",
                title: ServerI18n.t("pollBuilderRemoveQConfirmTitle"),
                subtitle: ServerI18n.t("cfmSubRemoveQuestion"),
                severity: "warn",
                defaultFocus: "cancel",
                body: ServerI18n.t("pollBuilderRemoveQConfirmBody"),
                confirmLabel: ServerI18n.t("pollBuilderRemoveQConfirmTitle"),
              });
              if (ok) {
                const idx = queue.findIndex(q2 => q2.id === activeId);
                queue = queue.filter(q2 => q2.id !== activeId);
                activeId = queue[Math.min(idx, queue.length - 1)].id;
                persist(); render();
              }
            }
          } else if (act.dataset.edAction === "upload-q-image") {
            const input = editorEl.querySelector("[data-ed-q-image-input]");
            if (input) input.click();
          } else if (act.dataset.edAction === "remove-q-image") {
            q.image_url = "";
            persist(); renderEditor(); renderQueue();
          }
        }
      });
      // File-input change → upload to server (requires active session)
      editorEl.addEventListener("change", async (e) => {
        if (!e.target.matches("[data-ed-q-image-input]")) return;
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const q = findQ(activeId);
        if (!q) return;
        if (!session.pollId) {
          showToast && showToast(ServerI18n.t("pollBuilderToastNeedSession"), false);
          e.target.value = "";
          return;
        }
        if (!q.server_q_id) {
          showToast && showToast(ServerI18n.t("pollBuilderToastNotSynced"), false);
          e.target.value = "";
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          showToast && showToast(ServerI18n.t("pollBuilderToastImageTooLarge"), false);
          e.target.value = "";
          return;
        }
        const formData = new FormData();
        formData.append("file", file);
        try {
          const res = await csrfFetch(
            `/admin/poll/${encodeURIComponent(session.pollId)}/upload-image/${encodeURIComponent(q.server_q_id)}`,
            { method: "POST", body: formData }
          );
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || "upload failed");
          q.image_url = data.image_url;
          persist(); renderEditor(); renderQueue();
          showToast && showToast(ServerI18n.t("pollBuilderToastImageUploaded"), true);
        } catch (err) {
          showToast && showToast(String(err.message || err), false);
        } finally {
          e.target.value = "";
        }
      });

      // Options drag-reorder (within active question)
      editorEl.addEventListener("dragstart", (e) => {
        const row = e.target.closest(".admin-poll-opt");
        if (!row) return;
        dragOptId = row.dataset.oid;
        row.classList.add("is-dragging");
      });
      editorEl.addEventListener("dragend", (e) => {
        editorEl.querySelectorAll(".is-dragging, .is-drag-over").forEach(r => r.classList.remove("is-dragging", "is-drag-over"));
        dragOptId = null;
      });
      editorEl.addEventListener("dragover", (e) => {
        const row = e.target.closest(".admin-poll-opt");
        if (!row || !dragOptId || row.dataset.oid === dragOptId) return;
        e.preventDefault();
        editorEl.querySelectorAll(".is-drag-over").forEach(r => r.classList.remove("is-drag-over"));
        row.classList.add("is-drag-over");
      });
      editorEl.addEventListener("drop", (e) => {
        e.preventDefault();
        const row = e.target.closest(".admin-poll-opt");
        const q = findQ(activeId);
        if (!row || !dragOptId || !q) return;
        const from = q.options.findIndex(o => o.id === dragOptId);
        const to = q.options.findIndex(o => o.id === row.dataset.oid);
        if (from < 0 || to < 0 || from === to) return;
        q.options = reorder(q.options, from, to);
        persist(); renderEditor();
      });

      // Sidebar actions
      sec.addEventListener("click", (e) => {
        const add = e.target.closest("[data-poll-action='add']");
        if (add) { const q = newQuestion(); queue.push(q); activeId = q.id; persist(); render(); return; }
        const tpl = e.target.closest("[data-poll-template]");
        if (tpl) {
          const q = newQuestion();
          const kind = tpl.dataset.pollTemplate;
          const KEYS = ["A", "B", "C", "D", "E"];
          const fill = (labels) => labels.map((txt, i) => {
            const o = newOpt(KEYS[i]);
            // 編輯器與送出都讀 o.label（newOpt 給的也是 label）。原本寫 o.text，
            // 範本建出來的選項全是空的。
            o.label = txt;
            return o;
          });
          if (kind === "yesno") {
            q.text = "";
            q.options = fill([ServerI18n.t("pollTemplateYes"), ServerI18n.t("pollTemplateNo")]);
          } else if (kind === "stars") {
            q.timer = 60;
            q.options = fill(["1", "2", "3", "4", "5"]);
          } else if (kind === "four") {
            q.options = fill(["", "", "", ""]);
          }
          queue.push(q); activeId = q.id; persist(); render(); return;
        }
        const mb = e.target.closest("[data-poll-mode]");
        if (mb) {
          mode = mb.dataset.pollMode;
          sec.querySelectorAll("[data-poll-mode]").forEach(b => b.classList.toggle("is-active", b === mb));
          persist();
        }
        const sa = e.target.closest("[data-poll-session-action]");
        if (sa) {
          const action = sa.dataset.pollSessionAction;
          if (action === "start") sessionStart();
          else if (action === "advance") sessionAdvance();
          else if (action === "end") sessionEnd();
        }
      });

      // ─── Multi-question session controls (P0-1) ─────────────────────────
      function renderSessionStatus() {
        const wrap = sec.querySelector("[data-poll-session]");
        if (!wrap) return;
        const statusEl = wrap.querySelector("[data-poll-session-status]");
        const startBtn = wrap.querySelector("[data-poll-session-action='start']");
        const advBtn = wrap.querySelector("[data-poll-session-action='advance']");
        const endBtn = wrap.querySelector("[data-poll-session-action='end']");
        if (!session.pollId || !session.active) {
          statusEl.innerHTML = `<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`;
          startBtn.hidden = false;
          advBtn.hidden = true;
          endBtn.hidden = true;
          return;
        }
        const total = pollState?.questions.length ?? queue.length;
        const pos = session.currentIndex + 1;
        const onLast = session.currentIndex >= total - 1;
        statusEl.innerHTML = `<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${pos} / ${total}</span>`;
        startBtn.hidden = true;
        advBtn.hidden = onLast;
        endBtn.hidden = false;
      }

      function enterLive(data, automatic) {
        session.pollId = data.poll_id;
        session.active = true;
        session.currentIndex = data.current_index;
        pollState = data;
        endedSnapshot = null;
        setAutoAdvance(automatic);
        render();
        beginSessionPolling();
      }

      sec.addEventListener("admin-poll-active", ({ detail: data }) => {
        if (transitioning || session.active || endedSnapshot || !data.poll_id ||
            !data.questions?.[data.current_index]) return;
        let automatic = false;
        try { automatic = sessionStorage.getItem(autoKey) === data.poll_id; } catch (_) {}
        enterLive(data, automatic);
      });

      function changePoll(action) {
        return csrfFetch("/admin/poll/" + action, {
          method: "POST", headers: {"Content-Type": "application/json"},
          body: JSON.stringify({expected_poll_id: session.pollId}),
        });
      }

      async function sessionStart() {
        if (transitioning) return;
        transitioning = true;
        try {
          // Validate every question first. This has to stay inside the try:
          // outside it the throw escaped as an unhandled rejection and the
          // operator got no feedback at all from pressing START.
          const payload = queue.map((q, idx) => {
            const text = (q.text || "").trim();
            const options = q.options.map(o => (o.label || "").trim()).filter(Boolean);
            if (!text) throw new Error(ServerI18n.t("pollBuilderErrMissingText", { n: idx + 1 }));
            if (options.length < 2) throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions", { n: idx + 1 }));
            return {
              text,
              options,
              time_limit_seconds: q.timer && q.timer > 0 ? q.timer : null,
            };
          });
          if (!payload.length) throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));
          // Design v4 brief P1 #1 (2026-05-18) — send session metadata:
          // mode (manual/auto), default_duration_s (auto-mode fallback),
          // and the optional session title. Backend persists all three
          // and broadcasts them in poll_update for viewer to consume.
          const defaultDuration = (() => {
            const timers = queue
              .map((q) => Number(q.timer) || 0)
              .filter((n) => n > 0);
            return timers.length ? Math.round(timers.reduce((a, b) => a + b, 0) / timers.length) : null;
          })();
          const createRes = await csrfFetch("/admin/poll/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              questions: payload,
              mode: mode || "manual",
              default_duration_s: defaultDuration,
            }),
          });
          const createData = await createRes.json().catch(() => ({}));
          if (!createRes.ok) throw new Error(createData.error || ServerI18n.t("pollBuilderErrCreateFailed"));
          // Map server question ids back onto local state so image upload works.
          session.pollId = createData.poll_id;
          (createData.questions || []).forEach((sq, i) => {
            if (queue[i]) queue[i].server_q_id = sq.id;
          });
          persist();

          const startRes = await changePoll("start");
          const startData = await startRes.json().catch(() => ({}));
          if (!startRes.ok) throw new Error(startData.error || ServerI18n.t("pollBuilderErrStartFailed"));
          enterLive(startData, startData.mode === "auto");
          showToast && showToast(ServerI18n.t("pollBuilderToastSessionStarted"), true);
        } catch (err) {
          showToast && showToast(String(err.message || err), false);
        } finally {
          transitioning = false;
        }
      }

      async function sessionAdvance() {
        if (transitioning) return;
        transitioning = true;
        try {
          const res = await changePoll("advance");
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || ServerI18n.t("pollBuilderErrAdvanceFailed"));
          session.currentIndex = data.current_index;
          session.active = !!data.active;
          pollState = data;
          render();
          showToast && showToast(ServerI18n.t("pollBuilderToastAdvanced", { n: session.currentIndex + 1 }), true);
        } catch (err) {
          showToast && showToast(String(err.message || err), false);
        } finally {
          transitioning = false;
        }
      }

      async function sessionEnd() {
        if (transitioning) return;
        transitioning = true;
        try {
          // Votes can arrive between the last status refresh and the end request.
          const res = await changePoll("end");
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || ServerI18n.t("pollBuilderErrEndFailed"));
          if (data.questions) {
            endedSnapshot = data;
            resultsIdx = Math.max(0, data.current_index ?? 0);
          }
          setAutoAdvance(false);
          session.active = false;
          session.pollId = "";
          session.currentIndex = -1;
          pollState = null;
          if (session.statusTimer) { clearInterval(session.statusTimer); session.statusTimer = null; }
          render();
          showToast && showToast(ServerI18n.t("pollBuilderToastSessionEnded"), true);
        } catch (err) {
          showToast && showToast(String(err.message || err), false);
        } finally {
          transitioning = false;
        }
      }

      function beginSessionPolling() {
        if (session.statusTimer) clearInterval(session.statusTimer);
        session.statusTimer = setInterval(async () => {
          // 分頁在背景時跳過這一拍，回到前景後下一拍照常抓。
          if (!session.pollId || document.hidden) return;
          try {
            const res = await fetch("/admin/poll/status", { credentials: "same-origin" });
            if (!res.ok) return;
            const data = await res.json();
            if (!session.active || transitioning) return;
            if (data.state === "idle") {
              clearInterval(session.statusTimer);
              session.statusTimer = null;
              setAutoAdvance(false);
              session.active = false;
              session.pollId = "";
              session.currentIndex = -1;
              pollState = null;
              render();
              return;
            }
            if (data.poll_id !== session.pollId || data.current_index < session.currentIndex) return;
            session.active = !!data.active;
            session.currentIndex = data.current_index ?? -1;
            const previous = pollState;
            const wasActive = !!previous?.active;
            pollState = data;
            if (!data.active) {
              setAutoAdvance(false);
              clearInterval(session.statusTimer);
              session.statusTimer = null;
              // If we were active and the server flipped to ended (e.g. via WS
              // broadcast / external action), capture the snapshot so Results renders.
              if (wasActive && data.questions && !endedSnapshot) {
                endedSnapshot = data;
                resultsIdx = data.current_index >= 0 ? data.current_index : 0;
              }
              pollState = null;
            }
            // Live HUD: only re-render bars when counts actually changed,
            // otherwise the countdown ring tick handles itself.
            if (viewMode === "live" && data.active) {
              if (previous?.current_index === data.current_index && previous?.total_votes === data.total_votes) return;
              const focused = liveEl.contains(document.activeElement) ? document.activeElement : null;
              renderLive();
              if (focused?.dataset.liveToggle) liveEl.querySelector("[data-live-toggle]")?.focus({ preventScroll: true });
              if (focused?.dataset.liveAction) liveEl.querySelector(`[data-live-action="${focused.dataset.liveAction}"]`)?.focus({ preventScroll: true });
            } else {
              render();
            }
          } catch (_) { /* ignore */ }
        }, 2000);
      }

      window.addEventListener("beforeunload", () => {
        if (session.statusTimer) { clearInterval(session.statusTimer); session.statusTimer = null; }
        stopLiveTick();
      });

      render();
      document.dispatchEvent(new Event("admin-poll-ready"));
  }

  function init() {
    const grid = document.getElementById("settings-grid");
    if (!grid || document.getElementById(SECTION_ID)) return;
    grid.insertAdjacentHTML("beforeend", _renderHtml());
    if (document.getElementById(SECTION_ID)) _initController();
  }

  document.addEventListener("admin-panel-rendered", init);
  document.addEventListener("DOMContentLoaded", function () {
    const observer = new MutationObserver(function () {
      if (document.getElementById("settings-grid") && !document.getElementById(SECTION_ID)) {
        init();
      }
    });
    observer.observe(document.getElementById("app-container") || document.body, {
      childList: true, subtree: true,
    });
    init();
  });
})();
