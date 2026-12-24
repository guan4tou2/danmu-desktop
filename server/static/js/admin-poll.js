// admin-poll.js — Poll management for admin dashboard
// Depends on: window.csrfFetch, window.showToast, window.ServerI18n
(function () {
  "use strict";

  var _pollStatusTimer = null;
  var displayedPollId = null;

  function changePoll(action) {
    return window.csrfFetch("/admin/poll/" + action, {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({expected_poll_id: displayedPollId}),
    });
  }

  async function _createPoll() {
    var question = (document.getElementById("pollQuestion")?.value || "").trim();
    var optionInputs = document.querySelectorAll(".poll-option-input");
    var options = Array.from(optionInputs).map(function (el) { return el.value.trim(); }).filter(Boolean);

    if (!question) { window.showToast(ServerI18n.t("pollEnterQuestion"), false); return; }
    if (options.length < 2) { window.showToast(ServerI18n.t("pollMinOptions"), false); return; }

    try {
      var res = await window.csrfFetch("/admin/poll/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question, options: options }),
      });
      var data = await res.json();
      if (!res.ok) { window.showToast(data.error || ServerI18n.t("pollCreateFailed"), false); return; }
      window.showToast(ServerI18n.t("pollCreated"), true);
      _renderPollStatus(data);
      _pollPollStatus();
    } catch (e) {
      window.showToast(ServerI18n.t("pollCreateFailed"), false);
    }
  }

  async function _endPoll() {
    try {
      var res = await changePoll("end");
      var data = await res.json();
      if (!res.ok) { window.showToast(data.error || ServerI18n.t("pollEndFailed"), false); return; }
      window.showToast(ServerI18n.t("pollEnded"), true);
      _renderPollStatus(data);
      if (_pollStatusTimer) { clearInterval(_pollStatusTimer); _pollStatusTimer = null; }
    } catch (e) {
      window.showToast(ServerI18n.t("pollEndFailed"), false);
    }
  }

  async function _resetPoll() {
    try {
      var res = await changePoll("reset");
      var data = await res.json();
      if (!res.ok) { window.showToast(data.error || ServerI18n.t("pollResetFailed"), false); return; }
      window.showToast(ServerI18n.t("pollResetDone"), true);
      _renderPollStatus(data);
      if (_pollStatusTimer) { clearInterval(_pollStatusTimer); _pollStatusTimer = null; }
    } catch (e) {
      window.showToast(ServerI18n.t("pollResetFailed"), false);
    }
  }

  function _pollPollStatus() {
    if (_pollStatusTimer) { clearInterval(_pollStatusTimer); _pollStatusTimer = null; }
    var fetchStatus = async function () {
      try {
        var res = await fetch("/admin/poll/status", { credentials: "same-origin" });
        if (res.ok) {
          var data = await res.json();
          // Hand an existing live poll to the multi-question controller.
          // Only one controller should continue polling after the handoff.
          var root = document.getElementById("sec-polls");
          if (data.active && root) {
            root.dispatchEvent(new CustomEvent("admin-poll-active", { detail: data }));
          }
          if (root?.dataset.pollView === "builder") _renderPollStatus(data);
          if (data.state !== "active" || root?.dataset.pollView === "live") {
            if (_pollStatusTimer) { clearInterval(_pollStatusTimer); _pollStatusTimer = null; }
          }
        }
      } catch (_) { /* ignore */ }
    };
    fetchStatus();
    // 分頁在背景時跳過這一拍，回到前景後下一拍照常抓。
    _pollStatusTimer = setInterval(function () { if (!document.hidden) fetchStatus(); }, 2000);
  }

  function _renderPollEmptyState() {
    // D-6 批次二 (2026-07-29): proto-empty--poll 收斂到共用 AdminEmpty；
    // 「[PLACEHOLDER] 從模板（待 BE）」chip 一併清除（placeholder 配額表
    // 已同步歸零），模板卡 grid 以 extra 保留。
    var card = window.AdminEmpty.renderCustom({
      icon: "⊷",
      title: ServerI18n.t("pollEmptyTitle"),
      desc: ServerI18n.t("pollEmptyDesc"),
      actionLabel: ServerI18n.t("pollEmptyAction"),
      action: function () {
        var addBtn = document.querySelector('#sec-polls [data-poll-action="add"]');
        if (addBtn) addBtn.click();
      },
      extra: `
      <div class="admin-proto-poll-template-grid">
        <div class="admin-proto-poll-template-card">
          <div class="t">${ServerI18n.t("pollTplYesNo")}</div>
          <div class="d">${ServerI18n.t("pollTplYesNoDesc")}</div>
          <div class="eta">${ServerI18n.t("pollTplEta5s")}</div>
        </div>
        <div class="admin-proto-poll-template-card">
          <div class="t">${ServerI18n.t("pollTplSatisfaction")}</div>
          <div class="d">${ServerI18n.t("pollTplSatisfactionDesc")}</div>
          <div class="eta">${ServerI18n.t("pollTplEta10s")}</div>
        </div>
        <div class="admin-proto-poll-template-card">
          <div class="t">${ServerI18n.t("pollTplMulti")}</div>
          <div class="d">${ServerI18n.t("pollTplMultiDesc")}</div>
          <div class="eta">${ServerI18n.t("pollTplEta30s")}</div>
        </div>
      </div>`,
    });
    card.dataset.emptyKind = "poll";
    return card;
  }

  function _renderPollStatus(data) {
    displayedPollId = data?.poll_id ?? null;
    var display = document.getElementById("pollStatusDisplay");
    if (!display) return;
    display.textContent = "";

    if (!data || data.state === "idle") {
      display.appendChild(_renderPollEmptyState());
      return;
    }
    var total = data.total_votes || 0;
    var maxCount = Math.max(1, ...data.options.map(function (o) { return o.count; }));

    var card = document.createElement("div");
    card.className = "admin-poll-status-card";

    var headerRow = document.createElement("div");
    headerRow.className = "admin-poll-status-header";
    var dot = document.createElement("span");
    dot.className = "admin-poll-status-dot" + (data.state === "active" ? " is-active" : " is-ended");
    headerRow.appendChild(dot);
    var questionEl = document.createElement("span");
    questionEl.className = "admin-poll-status-question";
    questionEl.textContent = data.question || "";
    headerRow.appendChild(questionEl);
    var stateEl = document.createElement("span");
    stateEl.className = "admin-poll-status-state";
    stateEl.textContent = data.state;
    headerRow.appendChild(stateEl);
    card.appendChild(headerRow);

    data.options.forEach(function (o) {
      var row = document.createElement("div");
      row.className = "admin-poll-status-row";
      var labelRow = document.createElement("div");
      labelRow.className = "admin-poll-status-label";
      var labelLeft = document.createElement("span");
      var keyBold = document.createElement("b");
      keyBold.textContent = o.key + ".";
      labelLeft.appendChild(keyBold);
      labelLeft.appendChild(document.createTextNode(" " + o.text));
      var labelRight = document.createElement("span");
      labelRight.textContent = o.count + " (" + o.percentage + "%)";
      labelRow.appendChild(labelLeft);
      labelRow.appendChild(labelRight);
      var barBg = document.createElement("div");
      barBg.className = "admin-poll-status-bar";
      var barFill = document.createElement("div");
      barFill.className = "admin-poll-status-bar-fill";
      barFill.style.width = (o.count / maxCount * 100) + "%";
      barBg.appendChild(barFill);
      row.appendChild(labelRow);
      row.appendChild(barBg);
      card.appendChild(row);
    });

    var footer = document.createElement("div");
    footer.className = "admin-poll-status-footer";
    footer.textContent = ServerI18n.t("pollTotalVotes").replace("{0}", total);
    card.appendChild(footer);
    display.appendChild(card);
  }

  function _initPollEventListeners() {
    var pollRoot = document.getElementById("sec-polls");
    if (!pollRoot) return;
    if (pollRoot.dataset.pollLegacyBound === "1") return;
    pollRoot.dataset.pollLegacyBound = "1";

    var pollCreateBtn = document.getElementById("pollCreateBtn");
    if (pollCreateBtn) pollCreateBtn.addEventListener("click", _createPoll);
    var pollEndBtn = document.getElementById("pollEndBtn");
    if (pollEndBtn) pollEndBtn.addEventListener("click", _endPoll);
    var pollResetBtn = document.getElementById("pollResetBtn");
    if (pollResetBtn) pollResetBtn.addEventListener("click", _resetPoll);

    var pollAddOptionBtn = document.getElementById("pollAddOptionBtn");
    if (pollAddOptionBtn) {
      pollAddOptionBtn.addEventListener("click", function () {
        var container = document.getElementById("pollOptionsContainer");
        if (!container) return;
        var count = container.querySelectorAll(".poll-option-input").length;
        if (count >= 6) { window.showToast(ServerI18n.t("maxPollOptions"), false); return; }
        var input = document.createElement("input");
        input.type = "text";
        input.className = "poll-option-input admin-ui-input";
        input.placeholder = String.fromCharCode(65 + count) + ". Option " + (count + 1);
        input.maxLength = 100;
        container.appendChild(input);
      });
    }

    var pollRemoveOptionBtn = document.getElementById("pollRemoveOptionBtn");
    if (pollRemoveOptionBtn) {
      pollRemoveOptionBtn.addEventListener("click", function () {
        var container = document.getElementById("pollOptionsContainer");
        if (!container) return;
        var inputs = container.querySelectorAll(".poll-option-input");
        if (inputs.length <= 2) { window.showToast(ServerI18n.t("minPollOptions"), false); return; }
        inputs[inputs.length - 1].remove();
      });
    }

    var pollDetails = pollRoot;
    if (pollDetails) {
      pollDetails.addEventListener("toggle", function () {
        if (pollDetails.open) _pollPollStatus();
      });
      _pollPollStatus();
    }

    window.addEventListener("beforeunload", function () {
      if (_pollStatusTimer) { clearInterval(_pollStatusTimer); _pollStatusTimer = null; }
    });
  }

  // admin.js renders the control panel HTML asynchronously (after an HTTP fetch),
  // so DOMContentLoaded fires before poll DOM elements exist.
  // admin.js dispatches "admin-panel-rendered" once the DOM is ready.
  document.addEventListener("admin-poll-ready", _initPollEventListeners);
  document.addEventListener("admin-panel-rendered", function () {
    _initPollEventListeners();
  });
  document.addEventListener("DOMContentLoaded", function () {
    _initPollEventListeners();
  });
  window.addEventListener("hashchange", function () {
    var hash = window.location.hash || "";
    if (hash.indexOf("/polls") !== -1) _initPollEventListeners();
  });
})();
