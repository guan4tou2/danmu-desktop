const loadScript = require("./helpers/load-script");

test("export controls submit private defaults, local calendar boundaries and exact custom dates", async () => {
  document.body.innerHTML = '<div id="settings-grid"><div id="admin-backup-v2-page"></div></div>';
  window.ServerI18n = { t: key => key };
  window.fetch = jest.fn(async () => ({ ok: false, status: 409, json: async () => ({error: "historyV2NoSession"}) }));
  window.showToast = jest.fn();
  loadScript("admin-history-v2.js");
  document.dispatchEvent(new CustomEvent("admin-route-mount", { detail: { route: "system", leaf: "backup" } }));
  const click = sel => document.querySelector(sel).click();
  const download = async () => {
    click("#histv2-go");
    await new Promise(resolve => setTimeout(resolve, 0));
    return new URL(window.fetch.mock.calls.at(-1)[0], location.origin).searchParams;
  };
  click('[data-histv2-range="yest"]');
  const yesterday = await download();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(start.getDate() - 1);
  expect(yesterday.get("since")).toBe(start.toISOString());
  expect(yesterday.get("until")).toBe(today.toISOString());
  expect([yesterday.get("metadata"), yesterday.get("masked")]).toEqual(["0", "0"]);

  click('[data-histv2-range="custom"]');
  expect(document.getElementById("histv2-custom").hidden).toBe(false);
  const calls = window.fetch.mock.calls.length;
  await download();
  expect(window.fetch.mock.calls.length).toBe(calls);
  document.getElementById("histv2-from").value = "2026-12-05T10:00";
  document.getElementById("histv2-until").value = "2026-12-05T11:00";
  click('[data-histv2-toggle="masked"]');
  click('[data-histv2-toggle="metadata"]');
  const custom = await download();
  expect(custom.get("since")).toBe(new Date("2026-12-05T10:00").toISOString());
  expect(custom.get("until")).toBe(new Date("2026-12-05T11:00").toISOString());
  expect([custom.get("masked"), custom.get("metadata")]).toEqual(["1", "1"]);
  click('[data-histv2-range="live"]');
  const live = await download();
  expect(live.get("range")).toBe("live");
  expect(live.has("since")).toBe(false);
});

test("downloads the server's selected file and records its actual count", async () => {
  document.body.innerHTML = '<div id="settings-grid"><div id="admin-backup-v2-page"></div></div>';
  window.ServerI18n = { t: key => key };
  loadScript("admin-history-v2.js");
  document.dispatchEvent(new CustomEvent("admin-route-mount", { detail: { route: "system", leaf: "backup" } }));
  const blob = new Blob(["captions"]);
  window.fetch = jest.fn(async () => ({
    ok: true,
    blob: async () => blob,
    headers: { get: name => name === "X-Record-Count" ? "2" : null },
  }));
  URL.createObjectURL = jest.fn(() => "blob:export");
  URL.revokeObjectURL = jest.fn();
  const click = jest.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  try {
    document.querySelector('[data-histv2-fmt="SRT"]').click();
    document.getElementById("histv2-go").click();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(window.fetch.mock.calls[0][0]).toContain("format=srt");
    expect(URL.createObjectURL).toHaveBeenCalledWith(blob);
    expect(click).toHaveBeenCalledTimes(1);
    const recent = JSON.parse(localStorage.getItem("danmu.adminHistoryExports.v1"))[0];
    expect(recent).toMatchObject({count: 2, fmt: "SRT"});
    expect(recent.name).toMatch(/\.srt$/);
  } finally {
    click.mockRestore();
  }
});
