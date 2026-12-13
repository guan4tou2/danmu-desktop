const { LIGHT_THRESHOLD } = require("../renderer-modules/stage-luminance");

test("returning to auto drops the forced outline when there is no sample", () => {
  const stage = window.StageLuminance;
  stage.setForced("always");
  expect(document.body.classList.contains("is-light-stage")).toBe(true);
  stage.setForced("auto");
  expect(document.body.classList.contains("is-light-stage")).toBe(false);
});

test("locked mode remembers new luminance for the next automatic frame", () => {
  const stage = window.StageLuminance;
  stage.setForced("never");
  stage.onLuminance(LIGHT_THRESHOLD + 0.1);
  expect(document.body.classList.contains("is-light-stage")).toBe(false);
  stage.setForced("auto");
  expect(document.body.classList.contains("is-light-stage")).toBe(true);
  stage.onLuminance(0);
  expect(document.body.classList.contains("is-light-stage")).toBe(false);
});
