const loadScript = require("./helpers/load-script");
require("./helpers/cleanup-observers")();

// 系統 › 匯出與備份（2026-12-24）：彈幕紀錄是「要匯出」選單的一個選項，取代
// 原本三步驟的時間軸匯出精靈。範圍、格式、投票／被擋下／個資三個勾選都送到
// /admin/history/selection；還原只有一個選檔框，類型從檔案內容讀出來。

const { TextEncoder, TextDecoder } = require("util");
global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;

const settle = async () => {
  for (let i = 0; i < 4; i++) await new Promise((r) => setTimeout(r, 0));
};

// Wait for a condition instead of a fixed number of ticks: under a loaded
// full run the export's awaits can take longer than four turns.
async function until(cond, ms = 2000) {
  const end = Date.now() + ms;
  while (!cond() && Date.now() < end) await new Promise((r) => setTimeout(r, 5));
}

function mount() {
  document.body.innerHTML =
    '<div class="admin-dash-grid" data-active-leaf="backup"><div id="settings-grid"></div></div>';
  window.ServerI18n = {
    t: (key, p) => key + (p ? ":" + JSON.stringify(p) : ""),
    dateLocale: () => "en",
  };
  window.DANMU_CONFIG = { session: { logged_in: true } };
  window.showToast = jest.fn();
  loadScript("admin-utils.js");
  loadScript("admin-backup.js");
}

function pick(kind) {
  const select = document.getElementById("bk2-kind");
  select.value = kind;
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

function setRange(value) {
  const el = document.getElementById("bk2-rec-range");
  el.value = value;
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

const lastQuery = () => new URL(window.fetch.mock.calls.at(-1)[0], location.origin).searchParams;

test("only the chosen kind's fields are shown, and there is one Download button", () => {
  window.fetch = jest.fn(async () => ({ ok: true, json: async () => ({}) }));
  mount();
  const visible = () =>
    [...document.querySelectorAll("[data-bk2-kind]")].filter((el) => !el.hidden).map((el) => el.dataset.bk2Kind);
  expect(visible()).toEqual(["full"]);
  pick("records");
  expect(visible()).toEqual(["records"]);
  pick("audit");
  expect(visible()).toEqual(["audit"]);
  expect(document.querySelectorAll("#admin-backup-v2-page .is-primary")).toHaveLength(1);
});

test("record export sends private defaults, local calendar days and exact custom dates", async () => {
  window.fetch = jest.fn(async () => ({ ok: false, status: 409, json: async () => ({ error: "historyV2NoSession" }) }));
  mount();
  pick("records");
  setRange("yest");
  document.getElementById("bk2-download").click();
  await settle();
  const yesterday = lastQuery();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(start.getDate() - 1);
  expect(yesterday.get("since")).toBe(start.toISOString());
  expect(yesterday.get("until")).toBe(today.toISOString());
  expect([yesterday.get("metadata"), yesterday.get("masked"), yesterday.get("polls")]).toEqual(["0", "0", "0"]);
  // The server's error code is shown in the page's language.
  expect(document.getElementById("bk2-export-status").textContent).toContain("historyV2NoSession");

  setRange("custom");
  expect(document.getElementById("bk2-rec-custom").hidden).toBe(false);
  const calls = window.fetch.mock.calls.length;
  document.getElementById("bk2-download").click();
  await settle();
  expect(window.fetch.mock.calls.length).toBe(calls); // no dates yet: nothing sent
  document.getElementById("bk2-rec-from").value = "2026-12-05T10:00";
  document.getElementById("bk2-rec-until").value = "2026-12-05T11:00";
  document.getElementById("bk2-rec-blocked").checked = true;
  document.getElementById("bk2-rec-pii").checked = true;
  document.getElementById("bk2-download").click();
  await settle();
  const custom = lastQuery();
  expect(custom.get("since")).toBe(new Date("2026-12-05T10:00").toISOString());
  expect(custom.get("until")).toBe(new Date("2026-12-05T11:00").toISOString());
  expect([custom.get("masked"), custom.get("metadata")]).toEqual(["1", "1"]);

  setRange("live");
  document.getElementById("bk2-download").click();
  await settle();
  expect(lastQuery().get("range")).toBe("live");
  expect(lastQuery().has("since")).toBe(false);
});

test("record export downloads the server's file and reports its count", async () => {
  const blob = new Blob(["captions"]);
  window.fetch = jest.fn(async () => ({
    ok: true,
    blob: async () => blob,
    json: async () => ({}),
    headers: { get: (name) => (name === "X-Record-Count" ? "2" : null) },
  }));
  URL.createObjectURL = jest.fn(() => "blob:export");
  URL.revokeObjectURL = jest.fn();
  mount();
  const click = jest.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  try {
    pick("records");
    document.getElementById("bk2-rec-format").value = "srt";
    document.getElementById("bk2-download").click();
    const status = document.getElementById("bk2-export-status");
    await until(() => status.textContent.startsWith("historyV2ToastExported"));
    expect(window.fetch.mock.calls.at(-1)[0]).toContain("format=srt");
    expect(URL.createObjectURL).toHaveBeenCalledWith(blob);
    expect(click).toHaveBeenCalledTimes(1);
    expect(document.getElementById("bk2-export-status").textContent).toBe('historyV2ToastExported:{"n":2}');
  } finally {
    click.mockRestore();
  }
});

// ── restore type detection ────────────────────────────────────────────────

function tarOf(files) {
  const blocks = [];
  const enc = new TextEncoder();
  for (const [name, text] of Object.entries(files)) {
    const data = enc.encode(text);
    const h = new Uint8Array(512);
    h.set(enc.encode(name), 0);
    h.set(enc.encode(data.length.toString(8).padStart(11, "0") + "\0"), 124);
    blocks.push(h, new Uint8Array(Math.ceil(data.length / 512) * 512));
    blocks.at(-1).set(data);
  }
  blocks.push(new Uint8Array(1024));
  const out = new Uint8Array(blocks.reduce((n, b) => n + b.length, 0));
  let off = 0;
  for (const b of blocks) {
    out.set(b, off);
    off += b.length;
  }
  return out;
}

test("the restore type comes from the archive's manifest, or its paths", () => {
  window.fetch = jest.fn(async () => ({ ok: true, json: async () => ({}) }));
  mount();
  const { kindFromTar, readTar } = window.AdminBackup;
  const full = tarOf({ "runtime/settings.json": "{}", "manifest.json": '{"tool":"danmu-fire backup"}' });
  expect(readTar(full).names).toEqual(["runtime/settings.json", "manifest.json"]);
  expect(kindFromTar(full)).toBe("full");
  expect(kindFromTar(tarOf({ "emojis/a.png": "x", "manifest.json": '{"tool":"danmu-fire asset backup"}' }))).toBe("assets");
  // No manifest: an archive of only emojis/stickers/sounds is an asset pack.
  expect(kindFromTar(tarOf({ "stickers/b.webp": "x", "sounds/c.mp3": "y" }))).toBe("assets");
  expect(kindFromTar(tarOf({ "runtime/a.json": "{}", "emojis/a.png": "x" }))).toBe("full");
});

test("a JSON file is a settings file; anything else is refused before it is sent", async () => {
  window.fetch = jest.fn(async () => ({ ok: true, json: async () => ({}) }));
  mount();
  const { detectKind } = window.AdminBackup;
  const asFile = (text, name) => new File([text], name);
  expect(await detectKind(asFile('  {"settings": {}}', "s.json"))).toBe("settings");
  expect(await detectKind(asFile('{"Color": [true, [], 0, "#FFFFFF"]}', "bare.json"))).toBe("settings");
  // A session export or the old display-settings export is JSON but not settings.
  expect(await detectKind(asFile('{"session": {"id": "s"}, "records": []}', "sess.json"))).toBe(null);
  expect(await detectKind(asFile('{"exported_at": 1, "options": {}}', "old.json"))).toBe(null);
  expect(await detectKind(asFile("<html>", "x.tar.gz"))).toBe(null);
});
