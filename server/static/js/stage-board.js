// Shared by the operator and audience. Only public question fields arrive here.
(function () {
  const t = key => ServerI18n.t("stage" + key);
  function render(root, rows, { act, order = "votes", spotlight, liked = new Set() }) {
    const operator = spotlight !== undefined;
    const key = JSON.stringify([rows, order, spotlight, [...liked], document.documentElement.lang]);
    if (root._snapshot === key) return;
    const focus = root.contains(document.activeElement) && document.activeElement.dataset.control;
    root._snapshot = key;
    root.replaceChildren();
    if (!rows.length) root.textContent = t("Empty");
    const sorted = rows.slice().sort((a,b) =>
      b.pinned - a.pinned || (a.state === "answered") - (b.state === "answered") ||
      (order === "votes" ? b.votes - a.votes : 0) || b.created - a.created);
    for (const q of sorted) {
      const row = document.createElement("article");
      const title = document.createElement("strong");
      title.textContent = q.text;
      const meta = document.createElement("small");
      meta.textContent = [q.pinned && t("Pinned"), q.source === "slido" && "Slido",
        q.state !== "open" && t(q.state), q.copies > 1 && "× " + q.copies].filter(Boolean).join(" · ");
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
        bar.append(t("Likes") + " " + q.votes);
        button(t(q.pinned ? "Unpin" : "Pin"), "pin");
        button(t(spotlight === q.id ? "Hide" : "Project"), "project");
        if (q.state !== "answered") button(t("answered"), "answered");
        if (q.state !== "later") button(t("later"), "later");
        if (q.state !== "open") button(t("Reopen"), "open");
        if (rows.length > 1) button(t("Merge"), "merge");
      } else {
        button(t(liked.has(q.id) ? "Liked" : "Like") + " · " + q.votes, "vote",
          liked.has(q.id) || q.state === "answered");
      }
      row.append(bar);
      root.append(row);
    }
    if (focus) Array.from(root.querySelectorAll("button")).find(b => b.dataset.control === focus)?.focus({preventScroll:true});
  }
  window.StageBoard = { render };
})();
