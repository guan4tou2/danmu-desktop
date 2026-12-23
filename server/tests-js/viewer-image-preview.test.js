/**
 * 觀眾頁預覽的圖片判斷要跟伺服器的 evaluate_url 一致（2026-12-24）。
 * 對照表放在 tests/fixtures/viewer_image_cases.json，pytest 那邊用同一份驗伺服器。
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const main = fs.readFileSync(path.join(root, "static/js/main.js"), "utf8");
const table = JSON.parse(
  fs.readFileSync(path.join(root, "tests/fixtures/viewer_image_cases.json"), "utf8"),
);

function loadParser(policy) {
  const start = main.indexOf("  const _IMG_EXT");
  const end = main.indexOf("  const isImageUrl", start);
  expect(start).toBeGreaterThan(-1);
  expect(end).toBeGreaterThan(start);
  // eslint-disable-next-line no-new-func
  return new Function("_viewerImagePolicy", main.slice(start, end) + "\nreturn parseSafeImageUrl;")(policy);
}

test.each(table.cases)("$url → image=$image", ({ url, image }) => {
  const parse = loadParser(table.policy);
  expect(parse(url) != null).toBe(image);
});

test("policy missing or disabled never previews an image", () => {
  expect(loadParser(null)("https://i.example.com/a.png")).toBeNull();
  expect(loadParser({ ...table.policy, enabled: false })("https://i.example.com/a.png")).toBeNull();
});
