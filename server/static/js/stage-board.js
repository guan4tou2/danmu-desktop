// Shared by the operator and audience. Only public question fields arrive here.
(function () {
  const t = key => ServerI18n.t(key);
  function render(root, rows, { act, order = "votes", spotlight, liked = new Set(), find = "", unanswered = false }) {
    const operator = spotlight !== undefined;
    const key = JSON.stringify([rows, order, spotlight, [...liked], find, unanswered, document.documentElement.lang]);
    if (root._snapshot === key) return;
    const focus = root.contains(document.activeElement) && document.activeElement.dataset.control;
    root._snapshot = key;
    root.replaceChildren();
    // Keep the live projection reachable even when the search no longer matches it.
    const sorted = rows.filter(q => (operator && q.id === spotlight) ||
      ((!unanswered || q.state !== "answered") && (!find || q.text.toLowerCase().includes(find))));
    if (!sorted.length) root.textContent = rows.length ? ServerI18n.t("liveFeedNoMatches") : t("stageEmpty");
    sorted.sort((a,b) =>
      (operator && ((b.id === spotlight) - (a.id === spotlight))) ||
      b.pinned - a.pinned || (a.state === "answered") - (b.state === "answered") ||
      (order === "votes" ? b.votes - a.votes : 0) || b.created - a.created);
    for (const q of sorted) {
      const row = document.createElement("article");
      const title = document.createElement("strong");
      title.textContent = q.text;
      const meta = document.createElement("small");
      if (operator && q.id === spotlight) row.className = "is-projected";
      meta.textContent = [operator && q.id === spotlight && t("stageOnAir"), q.pinned && t("stagePinned"), q.source === "slido" && "Slido",
        q.state !== "open" && t("stage" + q.state), q.copies > 1 && "× " + q.copies].filter(Boolean).join(t("uiListSep"));
      row.append(title, meta);
      const bar = document.createElement("div");
      bar.className = "stage-line";
      function button(label, operation, disabled = false) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.control = q.id + operation;
        btn.textContent = label;
        btn.disabled = disabled;
        btn.onclick = () => act(q.id, operation, rows);
        bar.appendChild(btn);
      }
      if (operator) {
        bar.append(t("stageLikes") + " " + q.votes);
        button(t(q.pinned ? "stageUnpin" : "stagePin"), "pin");
        button(t(spotlight === q.id ? "stageHide" : "stageProject"), "project");
        if (q.state !== "answered") button(t("stageanswered"), "answered");
        if (q.state !== "later") button(t("stagelater"), "later");
        if (q.state !== "open") button(t("stageReopen"), "open");
        if (rows.length > 1) button(t("stageMerge"), "merge");
      } else {
        button(t(liked.has(q.id) ? "stageLiked" : "stageLike") + " " + q.votes, "vote",
          liked.has(q.id) || q.state === "answered");
      }
      row.append(bar);
      root.append(row);
    }
    if (focus) Array.from(root.querySelectorAll("button")).find(b => b.dataset.control === focus)?.focus({preventScroll:true});
  }
  window.StageBoard = { render };
})();
