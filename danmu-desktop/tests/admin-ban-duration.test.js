const { test, expect, beforeEach } = require("@jest/globals");
const fs = require("fs");
const path = require("path");

// 封鎖時長對話框（AdminModeration.chooseFingerprintBan，訊息抽屜與觀眾面板共用）。
//
// 標籤直接取自 chip 上的文字，不從秒數反推。反推過一次就出過錯：
// `seconds >= 604800` 那條除以 604800，於是 7 天算成「1 天」——管理員按了
// 7 天，畫面告訴他封了 1 天。這裡實際打開對話框，按 chip，看回傳值。

const JS = path.join(__dirname, "..", "..", "server", "static", "js");
const ACTIONS = fs.readFileSync(path.join(JS, "admin-moderation-actions.js"), "utf8");
const DRAWER = fs.readFileSync(path.join(JS, "admin-message-drawer.js"), "utf8");

const LABELS = {
  msgDrawerDurationHour1: "1 小時",
  msgDrawerDurationHour24: "24 小時",
  msgDrawerDurationDay7: "7 天",
  msgDrawerPermanent: "永久",
};

let lastBody;
let pick; // 要在對話框裡按的 chip 秒數；null = 不按、直接確認

beforeEach(() => {
  window.ServerI18n = { t: (k) => LABELS[k] || k };
  window.HudConfirm = {
    open: async ({ body }) => {
      lastBody = body;
      document.body.appendChild(body);
      if (pick != null) body.querySelector(`[data-ban-duration="${pick}"]`).click();
      return true;
    },
  };
  // 這支檔案是 IIFE，把 AdminModeration 掛到 window。
  new Function(ACTIONS)();
});

const chips = () =>
  [...lastBody.querySelectorAll("[data-ban-duration]")].map((c) => [c.dataset.banDuration, c.textContent]);

test("duration chips carry both the seconds and the label", async () => {
  pick = null;
  await window.AdminModeration.chooseFingerprintBan({ fp: "fp-1" });
  expect(chips()).toEqual([
    ["3600", "1 小時"],
    ["86400", "24 小時"],
    ["604800", "7 天"],
    ["0", "永久"],
  ]);
});

test("the chosen chip's seconds and label come back unchanged", async () => {
  pick = "604800";
  const choice = await window.AdminModeration.chooseFingerprintBan({ fp: "fp-1" });
  expect(choice.seconds).toBe(604800);
  expect(choice.label).toBe("7 天");
});

test("chips are selectable radios in one group, not disabled", async () => {
  pick = "3600";
  await window.AdminModeration.chooseFingerprintBan({ fp: "fp-1" });
  expect(lastBody.querySelector(".admin-bancfm-duration").getAttribute("role")).toBe("radiogroup");
  for (const c of lastBody.querySelectorAll("[data-ban-duration]")) {
    expect(c.classList.contains("is-disabled")).toBe(false);
    expect(c.getAttribute("role")).toBe("radio");
    expect(c.getAttribute("aria-checked")).toBe(c.dataset.banDuration === "3600" ? "true" : "false");
  }
});

test("a kicked viewer is only offered a permanent block", async () => {
  pick = null;
  const choice = await window.AdminModeration.chooseFingerprintBan({ fp: "fp-1", permanentOnly: true });
  expect(chips()).toEqual([["0", "永久"]]);
  expect(choice.seconds).toBe(0);
});

test("no seconds-to-label arithmetic is reintroduced", () => {
  // 604800 只該以「chip 的值」出現，不該出現在除法裡。
  for (const src of [ACTIONS, DRAWER]) {
    expect(src).not.toMatch(/\/\s*604800/);
    expect(src).not.toContain("_durationLabel");
  }
});

// 這條契約的真正驗證在 server/tests/test_mod_bans_contract.py（打真實 Flask 端點）。
// 這裡只釘住「前端不再打不存在的路徑」。
test("timed bans go to /admin/mod/bans/add, permanent to /admin/live/block", () => {
  expect(ACTIONS).toContain('"/admin/mod/bans/add"');
  expect(ACTIONS).not.toMatch(/"\/admin\/modbans"/);
  expect(ACTIONS).toContain("/admin/live/block");
  expect(ACTIONS).toContain("duration_s");
});
