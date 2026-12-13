(function () {
  const t = key => ServerI18n.t("stage" + key);
  const btn = (action, label, danger = false) =>
    `<button type="button" data-stage="${action}" class="admin-ui-action${danger ? " is-danger" : ""}">${t(label)}</button>`;
  const section = (key, content) => `<details><summary>${t(key)}</summary>${content}</details>`;
  function template() {
    return `<div class="stage-tools" id="stage-tools">
      <div class="stage-line">${btn("discard","Discard")}${btn("stop","Stop",true)}</div>
      <output data-pressure></output>
      ${section("Rehearsal", `<p>${t("PracticeNote")}</p>
        <div class="stage-line">${btn("rehearse","Begin")}${btn("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${t("Sample")}" maxlength="120" value="${t("Sample")}">
          <div class="stage-line">
            <label>${t("Crowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${t("Size")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${t("Color")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${t("Effect")}</label>
            ${btn("sample","SendTest")}
          </div>
        </div>`)}
      ${section("Announce", `<textarea data-notice maxlength="500" rows="2" aria-label="${t("Announce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${t("Mode")}"><option value="scroll">${t("Follow")}</option>
            <option value="local">${t("Local")}</option><option value="top_fixed">${t("Fixed")}</option></select>
          ${btn("notice","SendNow")}
        </div>`)}
      ${section("Board", `<label><input type="checkbox" data-stage="questions"> ${t("Collect")}</label>
        <p>${t("BoardNote")}</p>
        <div data-questions hidden>
          <select data-sort aria-label="${t("Sort")}"><option value="votes">${t("Likes")}</option><option value="recent">${t("Latest")}</option></select>
          <div class="stage-list"></div>
        </div>`)}
      ${section("Density", `<label><input type="checkbox" data-auto> ${t("Adaptive")}</label>
        <p>${t("DensityNote")}</p>
        <div class="stage-line"><label>${t("Expiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${btn("density","Apply")}</div>`)}
    </div>`;
  }
  function bind(root, refresh) {
    const el = s => root.querySelector(s);
    let last;
    async function send(payload, path = "control") {
      try {
        const r = await window.csrfFetch("/admin/broadcast/" + path, {
          method: "POST", headers: {"Content-Type":"application/json"}, body:JSON.stringify(payload),
        });
        if (r.status === 409) { window.showToast?.(t("Changed"), false); return refresh(); }
        if (!r.ok) throw new Error();
        if (path === "send" || payload.action === "density") window.showToast?.(t("Done"), true);
        if (path === "send") el("[data-notice]").value = "";
      } catch (_) { window.showToast?.(t("Failed"), false); }
      await refresh();
    }
    async function act(id, operation, rows) {
      const expected_version = last?.control_version ?? null;
      let target;
      if (operation === "merge") {
        const select = document.createElement("select");
        select.className = "admin-ui-select";
        select.setAttribute("aria-label",t("MergeInto"));
        rows.filter(q=>q.id!==id).forEach(q=>select.add(new Option(q.text,q.id)));
        if (!await window.HudConfirm.open({title:t("MergeInto"),body:select,confirmLabel:t("Merge")})) return;
        target = select.value;
      }
      return send({action:"question",id,operation,target,expected_version});
    }
    root.addEventListener("click", async event => {
      const b = event.target.closest("[data-stage]");
      if (!b) return;
      const action = b.dataset.stage;
      const expected_version = last?.control_version ?? null;
      if (action === "stop" || action === "discard") {
        if (!await window.HudConfirm.open({titleText:b.textContent, severity:"danger",
          bodyText:t(action==="stop"?"StopNote":"DiscardNote"),confirmLabel:b.textContent})) return;
      }
      const payload = {action,expected_version};
      if (action === "notice") {
        const text = el("[data-notice]").value.trim();
        if (!text) return el("[data-notice]").focus();
        const mode = el("[data-kind]").value;
        return send({text, expected_version, layout:mode==="local"?"scroll":mode, localOnly:mode==="local"}, "send");
      }
      if (action === "sample") Object.assign(payload,{count:Number(el("[data-count]").value),
        size:Number(el("[data-size]").value), text:el("[data-sample-text]").value || t("Sample"),
        color:el("[data-color]").value, effect:el("[data-effect]").checked});
      if (action === "questions") payload.enabled = b.checked;
      if (action === "density") Object.assign(payload,{enabled:el("[data-auto]").checked, seconds:Number(el("[data-age]").value)});
      b.disabled = true;
      try { await send(payload); } finally { b.disabled = false; if(last) update(last); }
    });
    el("[data-sort]").onchange = () => update(last);
    let density;
    function update(data) {
      if (!data?.stage) return;
      last = data;
      const s = data.stage;
      const p = s.pending;
      const waiting = data.queue_size + p.count;
      el("[data-pressure]").textContent = [
        data.stopped ? t("Stopped") : s.rehearsing ? t("Rehearsal") : "",
        s.confirmed != null ? t("Confirmed")+" "+s.confirmed+" / "+data.overlay_count : "",
        t("Waiting")+" "+waiting,
        p.count > (p.expiring || 0) ? t("Estimate")+" "+p.seconds+" s" : "",
        p.expiring ? t("Expiring")+" "+p.expiring : "",
        t("Active")+" "+p.active+" / "+(p.cap||"∞")
      ].filter(Boolean).join(" · ");
      el('[data-stage="discard"]').disabled = !waiting;
      el('[data-stage="stop"]').disabled = !!data.stopped;
      el('[data-stage="rehearse"]').hidden = s.rehearsing;
      el('[data-stage="rehearse"]').disabled = !!data.stopped || !data.overlay_count || data.session?.status==="live";
      el('[data-stage="finish"]').hidden = !s.rehearsing;
      el("[data-samples]").hidden = !s.rehearsing;
      el('[data-stage="notice"]').disabled = !!data.stopped || s.rehearsing;
      el('[data-stage="questions"]').checked = s.questions_enabled;
      el("[data-questions]").hidden = !s.questions_enabled;
      if (density !== String(s.adaptive)+s.max_age) {
        el("[data-auto]").checked = s.adaptive;
        el("[data-age]").value = s.max_age;
        density = String(s.adaptive)+s.max_age;
      }
      window.StageBoard.render(el(".stage-list"),s.questions,{act,order:el("[data-sort]").value,spotlight:s.spotlight});
    }
    return update;
  }
  window.AdminStage = {template,bind};
})();
