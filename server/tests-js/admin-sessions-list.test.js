const loadScript = require("./helpers/load-script");

// 紀錄頁的場次列表（admin-sessions.js）。釘住 2026-12-23 修掉的三件事：
// 進行中場次的訊息數不再寫死 0、沒有數字的舊封存場次顯示「—」、
// 與明確場次時間重疊的推導場次不重複列出，且明確場次照時間排序。
describe("records page session list", () => {
  const NOW = Date.UTC(2026, 11, 23, 12, 0, 0);
  const sec = (ms) => ms / 1000;
  const iso = (ms) => new Date(ms).toISOString();
  let responses;

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(NOW);
    window.ServerI18n = { t: (key) => key, currentLang: "zh" };
    window.showToast = jest.fn();
    window.DANMU_CONFIG = { session: { logged_in: true } };
    document.body.innerHTML = '<div class="admin-dash-grid" data-active-leaf="sessions"><div id="settings-grid"></div></div>';
    window.fetch = jest.fn(async (url) => {
      const key = Object.keys(responses).find((k) => url.startsWith(k));
      return { ok: true, json: async () => responses[key] };
    });
    responses = {
      "/admin/session/archive": {
        sessions: [
          // 舊的封存紀錄：沒有 msg_count / viewer_count
          { id: "old", name: "Old", started_at: sec(NOW - 50 * 3600e3), ended_at: sec(NOW - 49 * 3600e3) },
          { id: "arch", name: "Archived", started_at: sec(NOW - 5 * 3600e3), ended_at: sec(NOW - 4 * 3600e3), msg_count: 42, viewer_count: 7 },
        ],
      },
      "/admin/sessions": {
        sessions: [
          // 與「Archived」重疊 → 不該出現
          { id: "sess_dup", started_at: iso(NOW - 4.5 * 3600e3), ended_at: iso(NOW - 4.2 * 3600e3), msg_count: 40, viewer_count: 7 },
          // 與進行中場次重疊 → 不該出現
          { id: "sess_live", started_at: iso(NOW - 20 * 60e3), ended_at: iso(NOW - 60e3), msg_count: 9, viewer_count: 3 },
          // 與沒有數字的舊封存場次重疊 → 保留（它是唯一有數字的一列）
          { id: "sess_old", started_at: iso(NOW - 49.8 * 3600e3), ended_at: iso(NOW - 49.5 * 3600e3), msg_count: 8, viewer_count: 1 },
          // 沒有明確場次的時段 → 保留
          { id: "sess_free", started_at: iso(NOW - 10 * 3600e3), ended_at: iso(NOW - 9 * 3600e3), msg_count: 5, viewer_count: 2 },
        ],
      },
      "/admin/session/current": { status: "live", id: "live", name: "Live", started_at: sec(NOW - 30 * 60e3), message_count: 12, viewer_count: 4 },
    };
    loadScript("admin-sessions.js");
  });

  afterAll(() => jest.useRealTimers());

  test("live counts are real, overlaps collapse, old archives show a dash, order is by time", async () => {
    await jest.advanceTimersByTimeAsync(10);
    const rows = [...document.querySelectorAll("[data-session-id]")].filter((el) => el.classList.contains("admin-sessions-tr"));
    const ids = rows.map((el) => el.dataset.sessionId);
    expect(ids).toEqual(["live", "arch", "sess_free", "sess_old", "old"]);
    const nums = (id) => [...rows[ids.indexOf(id)].querySelectorAll(".admin-sessions-td-num")].map((el) => el.textContent);
    expect(nums("live").slice(0, 2)).toEqual(["12", "4"]);
    expect(nums("live")[2]).not.toBe("—"); // 已進行時間
    expect(nums("arch").slice(0, 2)).toEqual(["42", "7"]);
    expect(nums("old").slice(0, 2)).toEqual(["—", "—"]);
  });
});
