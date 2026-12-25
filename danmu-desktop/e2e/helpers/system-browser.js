// @ts-check
// system-*.spec.js 共用：開瀏覽器、開大螢幕。
//
// 1. 介面語言跟著瀏覽器走。這些 spec 自己 chromium.launch()，不吃
//    playwright.config 的 use，所以本機系統是英文時整套斷言（中文字）都會
//    失敗。這裡把每個新分頁固定成 zh-TW。
// 2. 新伺服器預設要求連線密碼，沒登入的分頁開 /overlay 會被導去登入頁，
//    大螢幕永遠連不上：觀眾頁就不顯示留言框，/fire 也回 503。大螢幕要開在
//    已登入後台的 context 裡。
const { chromium, expect } = require("@playwright/test");

const LOCALE = "zh-TW";

/**
 * chromium.launch()，之後的 newPage／newContext 預設 zh-TW。
 * newPage 改成「新 context 裡的第一個分頁」：browser.newPage() 建的 context
 * 不能再開第二個分頁，而大螢幕要開在後台分頁的 context 裡（共用登入）。
 */
async function launchSystemBrowser(options) {
  const browser = await chromium.launch(options);
  const newContext = browser.newContext.bind(browser);
  browser.newContext = (opts = {}) => newContext({ locale: LOCALE, ...opts });
  browser.newPage = async (opts = {}) => {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.once("close", () => { ctx.close().catch(() => {}); });
    return page;
  };
  return browser;
}

/** 目前連著的大螢幕數。 */
async function overlayCount(page, server) {
  const r = await page.request.get(new URL("/overlay_status", server).toString());
  return (await r.json()).overlay_count;
}

/**
 * 在後台分頁的 context 裡開一個大螢幕，等它連上。呼叫端負責 close()。
 * @param {import('@playwright/test').Page} adminPage 已登入的後台分頁
 * @param {string} server
 */
async function openOverlay(adminPage, server) {
  const ov = await adminPage.context().newPage();
  const before = await overlayCount(ov, server);
  await ov.goto(new URL("/overlay", server).toString());
  await expect
    .poll(() => overlayCount(ov, server), { timeout: 15000 })
    .toBeGreaterThan(before);
  return ov;
}

module.exports = { launchSystemBrowser, openOverlay, overlayCount, LOCALE };
