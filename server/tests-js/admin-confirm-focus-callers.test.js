// D23（2026-12-24）：會讓現有連線失效或刪資料、外觀用 warn 的確認框，預設焦點要在「取消」。
const fs = require("fs");
const path = require("path");

const js = (f) => fs.readFileSync(path.join(__dirname, "..", "static", "js", f), "utf8");

test.each([
  ["admin-extensions.js", "cfmSubRotateToken"],
  ["admin-firetoken.js", "cfmSubRotateToken"],
  ["admin-fonts.js", "cfmSubFontSubset"],
  ["admin-poll-builder.js", "cfmSubRemoveQuestion"],
  ["admin-security.js", "cfmSubRotateWsToken"],
  ["admin-security.js", "config.severity || \"warn\""],
  ["admin-stage.js", "stageMergeInto\"),body:select"],
])("%s (%s) opens with focus on cancel", (file, marker) => {
  const src = js(file);
  const at = src.indexOf(marker);
  expect(at).toBeGreaterThan(-1);
  const call = src.slice(at, src.indexOf("})", at));
  expect(call).toMatch(/defaultFocus:\s*"cancel"/);
});
