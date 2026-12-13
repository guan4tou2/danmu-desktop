require("./helpers/cleanup-observers")();
const loadScript = require("./helpers/load-script");
const zh = require("../static/locales/zh/translation.json");
const settle = () => new Promise(resolve => setTimeout(resolve, 0));

test("moderators see actual batch counts and the last valid snapshot across failures", async () => {
  const pending = [{id: "m1", text: "first", severity: "low", created_at: Date.now() / 1000}];
  const snapshot = (items) => ({ok: true, json: async () => ({pending: items, approved: [], rejected: []})});
  let poll, tick;
  const timer = jest.spyOn(window, "setInterval").mockImplementation((fn, ms) => {
    if (ms === 4000) poll = fn;
    if (ms === 1000) tick = fn;
    return ms;
  });
  try {
    document.body.innerHTML = '<div class="admin-dash-grid" data-active-route="moderation" data-active-leaf="queue"><div id="moderation-grid"></div></div>';
    window.DANMU_CONFIG = {session: {logged_in: true}};
    window.ServerI18n = {t: (key, vars = {}) => (zh[key] || key).replace(/{(\w+)}/g, (_, k) => vars[k])};
    window.HudConfirm = {open: async () => true};
    window.showToast = jest.fn();
    window.fetch = jest.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue(snapshot(pending));
    window.csrfFetch = jest.fn();
    loadScript("admin-empty-states.js");
    loadScript("admin-modqueue.js");
    document.dispatchEvent(new Event("DOMContentLoaded"));
    await settle();
    const $ = sel => document.querySelector(sel);
    expect($("[data-mq-status]").textContent).toBe(zh.mqReadFailed);
    expect($("[data-mq-empty]").hidden).toBe(true);
    await poll();
    const approve = $('[data-mq-action="approve"]');
    approve.focus();
    tick();
    await poll();
    expect(document.activeElement).toBe(approve);
    for (const [button, n, expected] of [["approve-low", 2, "已核准 2 則"], ["reject-high", 0, "已拒絕 0 則"]]) {
      window.csrfFetch.mockResolvedValueOnce({ok: true, json: async () => ({applied: n})});
      $('[data-mq-bulk="' + button + '"]').click();
      await settle();
      expect(window.showToast).toHaveBeenLastCalledWith(expected, true);
    }
    let finishOlder;
    window.fetch.mockReturnValueOnce(new Promise(resolve => { finishOlder = resolve; }));
    const older = poll();
    window.fetch.mockResolvedValueOnce({ok: false, status: 429});
    await poll();
    finishOlder(snapshot([]));
    await older;
    expect($("[data-mq-status]").textContent).toContain("上次成功更新於");
    expect($("[data-mq-col-pending]").textContent).toContain("first");
    expect($('[data-mq-action="approve"]').disabled).toBe(true);
    expect($("[data-mq-empty]").hidden).toBe(true);
    window.fetch.mockResolvedValueOnce(snapshot([]));
    await poll();
    expect($("[data-mq-empty]").hidden).toBe(false);
    expect($("[data-mq-cnt-pending]").textContent).toBe("0");
    await poll();
    expect($('[data-mq-action="approve"]').disabled).toBe(false);
  } finally {
    timer.mockRestore();
  }
});
