const loadScript = require("./helpers/load-script");

const $ = s => document.querySelector(s);
const state = {
  mode: "standby", queue_size: 0, overlay_count: 1,
  stage: {
    pending: {count: 0, active: 0}, questions_enabled: true, spotlight: "a",
    questions: [
      {id: "a", state: "open", text: "On screen", votes: 1},
      {id: "b", state: "answered", text: "Schedule", votes: 3},
      {id: "c", state: "open", text: "Next event", votes: 5},
    ],
  },
};
function input(sel, value) {
  $(sel).value = value;
  $(sel).dispatchEvent(new Event("input"));
}

beforeEach(() => {
  window.ServerI18n = {t: key => key};
  loadScript("stage-board.js");
  loadScript("admin-stage.js");
  document.body.innerHTML = '<div class="admin-broadcast-page"><span data-pressure></span>' +
    window.AdminStage.template() + "</div>";
  window.AdminStage.bind($("#stage-tools"), jest.fn())(state);
});

test("a filtered list keeps the current projection and its hide control", () => {
  input("[data-find]", "SCHEDULE");
  expect($(".stage-list").children).toHaveLength(2);
  $("[data-unanswered]").click();
  expect($(".stage-list").children).toHaveLength(1);
  expect($(".is-projected [data-control=aproject]").textContent).toBe("stageHide");
  input("[data-find]", "");
  expect($(".stage-list").children).toHaveLength(2);
});

test("announcements protect the next draft while the previous send is in flight", async () => {
  expect($("[data-notice-note]").textContent).toBe("stageStandbyNotice");
  let finish;
  window.csrfFetch = jest.fn(() => new Promise(resolve => { finish = resolve; }));
  const submit = $('[data-stage="notice"]');
  expect(submit.disabled).toBe(true);
  input("[data-notice]", "First");
  submit.click();
  input("[data-notice]", "Second");
  submit.click();
  expect(window.csrfFetch).toHaveBeenCalledTimes(1);
  finish({ok: true});
  await new Promise(resolve => setTimeout(resolve, 0));
  expect($("[data-notice]").value).toBe("Second");
  expect(submit.disabled).toBe(false);
});
