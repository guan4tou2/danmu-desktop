(function () {
  const t = key => ServerI18n.t(key);
  const btn = (action, label, danger = false) =>
    `<button type="button" data-stage="${action}" class="admin-ui-action${danger ? " is-danger" : ""}">${t("stage" + label)}</button>`;
  const section = (key, content) => `<details><summary><span>${t("stage" + key)}</span><small data-summary="${key}"></small></summary>${content}</details>`;
  function template() {
    return `<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${btn("discard","Discard")}${btn("stop","Stop",true)}
      </div>
      ${section("Rehearsal", `<p data-practice-note>${t("stagePracticeNote")}</p>
        <div class="stage-line">${btn("rehearse","Begin")}${btn("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${t("stageSample")}" maxlength="120" value="${t("stageSample")}">
          <div class="stage-line">
            <label>${t("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${t("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${t("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${t("stageEffect")}</label>
            ${btn("sample","SendTest")}
          </div>
        </div>`)}
      ${section("Announce", `<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${t("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${t("stageMode")}"><option value="scroll">${t("stageFollow")}</option>
            <option value="local">${t("stageLocal")}</option><option value="top_fixed">${t("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${btn("notice","SendNow")}
        </div>`)}
      ${section("Board", `<label><input type="checkbox" data-stage="questions"> ${t("stageCollect")}</label>
        <p>${t("stageBoardNote")}</p>
        <div data-questions hidden>
          <div class="stage-line stage-filter">
            <input type="search" data-find aria-label="${t("stageFind")}" placeholder="${t("stageFind")}">
            <select data-sort aria-label="${t("stageSort")}"><option value="votes">${t("stageLikes")}</option><option value="recent">${t("stageLatest")}</option></select>
            <label><input type="checkbox" data-unanswered> ${t("stageUnanswered")}</label>
          </div>
          <p class="stage-board-full" data-board-full role="status" hidden></p>
          <div class="stage-list"></div>
        </div>`)}
      ${section("Density", `<label><input type="checkbox" data-auto> ${t("stageAdaptive")}</label>
        <p>${t("stageDensityNote")}</p>
        <div class="stage-line"><label>${t("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${btn("density","Apply")}</div>`)}
    </div>`;
  }
  function bind(root, refresh) {
    const el = s => root.querySelector(s);
    const notice = el("[data-notice]");
    const submit = el('[data-stage="notice"]');
    const pressure = root.closest(".admin-broadcast-page").querySelector("[data-pressure]");
    let last, sending = false;
    function updateNotice() {
      el("[data-length]").textContent = notice.value.length + " / 500";
      submit.disabled = sending || !last || last.stopped || last.stage.rehearsing || !notice.value.trim();
    }
    notice.addEventListener("input", updateNotice);
    updateNotice();
    async function send(payload, path = "control") {
      try {
        const r = await window.csrfFetch("/admin/broadcast/" + path, {
          method: "POST", headers: {"Content-Type":"application/json"}, body:JSON.stringify(payload),
        });
        if (r.status === 409) { window.showToast?.(t("stageChanged"), false); return refresh(); }
        if (!r.ok) throw new Error();
        if (path === "send") {
          if (notice.value.trim() === payload.text) notice.value = "";
          window.showToast?.(t("stageSent"), true);
        } else if (payload.action === "density") window.showToast?.(t("stageDone"), true);
      } catch (_) { window.showToast?.(t("stageFailed"), false); }
      await refresh();
    }
    async function act(id, operation, rows) {
      const expected_version = last?.control_version ?? null;
      let target;
      if (operation === "merge") {
        const select = document.createElement("select");
        select.className = "admin-ui-select";
        select.setAttribute("aria-label",t("stageMergeInto"));
        rows.filter(q=>q.id!==id).forEach(q=>select.add(new Option(q.text,q.id)));
        if (!await window.HudConfirm.open({title:t("stageMergeInto"),body:select,confirmLabel:t("stageMerge"),defaultFocus:"cancel"})) return;
        target = select.value;
      }
      return send({action:"question",id,operation,target,expected_version});
    }
    root.addEventListener("click", async event => {
      const b = event.target.closest("[data-stage]");
      if (!b || !last) return;
      const action = b.dataset.stage;
      const expected_version = last?.control_version ?? null;
      if (action === "stop" || action === "discard") {
        if (!await window.HudConfirm.open({titleText:b.textContent, severity:"danger",
          bodyText:t(action==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:b.textContent})) return;
      }
      const payload = {action,expected_version};
      if (action === "notice") {
        const text = notice.value.trim();
        if (!text || sending) return;
        const mode = el("[data-kind]").value;
        sending = true;
        updateNotice();
        try {
          await send({text, expected_version, layout:mode==="local"?"scroll":mode, localOnly:mode==="local"}, "send");
        } finally {
          sending = false;
          updateNotice();
        }
        return;
      }
      if (action === "sample") Object.assign(payload,{count:Number(el("[data-count]").value),
        size:Number(el("[data-size]").value), text:el("[data-sample-text]").value || t("stageSample"),
        color:el("[data-color]").value, effect:el("[data-effect]").checked});
      if (action === "questions") payload.enabled = b.checked;
      if (action === "density") Object.assign(payload,{enabled:el("[data-auto]").checked, seconds:Number(el("[data-age]").value)});
      b.disabled = true;
      try { await send(payload); } finally { b.disabled = false; if(last) update(last); }
    });
    function renderBoard() {
      if (!last) return;
      const s = last.stage;
      window.StageBoard.render(el(".stage-list"), s.questions, {
        act, order:el("[data-sort]").value, spotlight:s.spotlight,
        find:el("[data-find]").value.trim().toLowerCase(), unanswered:el("[data-unanswered]").checked,
      });
    }
    el("[data-sort]").onchange = renderBoard;
    el("[data-find]").oninput = renderBoard;
    el("[data-unanswered]").onchange = renderBoard;
    let density;
    function update(data) {
      if (!data?.stage) return;
      last = data;
      const s = data.stage;
      const p = s.pending;
      const waiting = data.queue_size + p.count;
      pressure.textContent = [
        data.stopped ? t("stageStopped") : s.rehearsing ? t("stageRehearsal") : "",
        s.confirmed != null ? t("stageConfirmed")+" "+s.confirmed+" / "+data.overlay_count : "",
        t("stageWaiting")+" "+waiting,
        p.count > (p.expiring || 0) ? t("stageEstimate")+" "+p.seconds+" s" : "",
        p.expiring ? t("stageExpiring")+" "+p.expiring : "",
        t("stageActive")+" "+p.active+" / "+(p.cap||"∞")
      ].filter(Boolean).join(ServerI18n.t("uiListSep"));
      // 畫面太滿而沒上螢幕的則數（最近一分鐘）。主持人看得到才會去調上限。
      const lost = pressure.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");
      if (lost) {
        lost.hidden = !p.lost;
        if (p.lost) lost.querySelector("[data-bc-lost-text]").textContent = ServerI18n.t("stageLost", { n: p.lost });
      }
      el('[data-stage="discard"]').disabled = !waiting;
      el('[data-stage="stop"]').disabled = !!data.stopped;
      el('[data-stage="rehearse"]').hidden = s.rehearsing;
      el('[data-stage="rehearse"]').disabled = !!data.stopped || !data.overlay_count || data.session?.status==="live";
      el('[data-stage="finish"]').hidden = !s.rehearsing;
      el("[data-samples]").hidden = !s.rehearsing;
      updateNotice();
      const practice = data.stopped ? t("stageStopped") : data.session?.status === "live" ? t("stageLiveNote")
        : !data.overlay_count ? ServerI18n.t("uiDisplayNoClients") : "";
      el("[data-practice-note]").textContent = (!s.rehearsing && practice) || t("stagePracticeNote");
      const note = data.stopped ? t("stageStopped") : s.rehearsing ? t("stageRehearsal")
        : data.mode === "standby" ? t("stageStandbyNotice") : "";
      el("[data-notice-note]").hidden = !note;
      el("[data-notice-note]").textContent = note;
      el('[data-summary="Board"]').textContent = s.questions_enabled ?
        (s.spotlight ? t("stageOnAir") + ServerI18n.t("uiListSep") : "") + s.questions.length : ServerI18n.t("notifStateDisabled");
      el('[data-summary="Density"]').textContent = s.adaptive ? s.max_age + " s" : ServerI18n.t("notifStateDisabled");
      el('[data-stage="questions"]').checked = s.questions_enabled;
      el("[data-questions]").hidden = !s.questions_enabled;
      const full = el("[data-board-full]");
      if (full) {
        const dropped = Number(s.questions_dropped) || 0;
        // 只在現在還是滿的時候提醒：標記已回答騰出位置後就收起來。
        const isFull = (s.questions || []).length >= (s.questions_max || 200);
        full.hidden = !(s.questions_enabled && dropped > 0 && isFull);
        if (!full.hidden) full.textContent = ServerI18n.t("stageBoardFull", { max: s.questions_max || 200, n: dropped });
      }
      if (density !== String(s.adaptive)+s.max_age) {
        el("[data-auto]").checked = s.adaptive;
        el("[data-age]").value = s.max_age;
        density = String(s.adaptive)+s.max_age;
      }
      renderBoard();
    }
    return update;
  }
  window.AdminStage = {template,bind};
})();
