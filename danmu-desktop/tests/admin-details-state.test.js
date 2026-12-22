const { test, expect } = require("@jest/globals");
const fs = require("fs");
const path = require("path");

test("admin-utils.js defines shared details state utilities", () => {
  const filePath = path.join(__dirname, "..", "..", "server", "static", "js", "admin-utils.js");
  const src = fs.readFileSync(filePath, "utf8");

  expect(src).toContain("DETAILS_STATE_KEY");
  expect(src).toContain("loadDetailsState");
  expect(src).toContain("saveDetailsState");
  expect(src).toContain("escapeHtml");
});

test("admin.js uses shared utilities from AdminUtils", () => {
  const filePath = path.join(__dirname, "..", "..", "server", "static", "js", "admin.js");
  const src = fs.readFileSync(filePath, "utf8");

  // 2026-12-22：admin.js 不再自己存 <details> 開合狀態——那段監聽在外殼注入後
  // 立刻執行，而外殼裡沒有任何 details[id^='sec-']（各頁區塊是之後才注入的），
  // 所以從來沒有掛上過。escapeHtml 仍沿用 AdminUtils，不自己複製一份。
  expect(src).toContain("AdminUtils.escapeHtml");
  expect(src).not.toMatch(/function escapeHtml\b/);
});
