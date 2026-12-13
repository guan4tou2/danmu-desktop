const loadScript = require("./helpers/load-script");

beforeAll(() => loadScript("overlay-poll.js"));
afterEach(() => {
  window.OverlayPoll.hide();
  jest.useRealTimers();
});

function render(counts, params = {}) {
  const options = counts.map((count, i) => ({ key: "ABC"[i], text: "選項" + i, count }));
  window.OverlayPoll.render({ state: "ended", question: "測試投票", options, ...params });
  return document.querySelector("#poll-overlay-root");
}

test.each([[[]], [[0, 0]]])("無票不顯示勝方 (%j)", (counts) => {
  const root = render(counts);
  expect(root.textContent).toContain("本題無人投票");
  expect(root.querySelector(".winner-letter")).toBeNull();
});

test("並列的選項都標示領先，結束後不指定唯一勝方", () => {
  const root = render([3, 1, 3], { state: "active" });
  expect(root.querySelectorAll(".lead")).toHaveLength(2);
  expect(root.querySelector("[data-poll-time]")).toBeNull();
  render([3, 1, 3]);
  expect(root.querySelector(".winner-label").textContent).toBe("A、C");
  expect(root.textContent).toContain("並列最高票 · 各 3 票");
  expect(root.querySelector(".winner-letter")).toBeNull();
});

test("倒數結束後停止計時，單一勝方保留票數與百分比", () => {
  jest.useFakeTimers();
  const root = render([1, 3], { state: "active", started_at: Date.now() / 1000, time_limit_seconds: 2 });
  expect(root.querySelector("[data-poll-time]").textContent).toBe("00:02");
  jest.advanceTimersByTime(2000);
  expect(root.querySelector("[data-poll-time]").textContent).toBe("00:00");
  expect(jest.getTimerCount()).toBe(0);
  render([1, 3]);
  expect(root.querySelector(".winner-letter").textContent).toBe("B");
  expect(root.textContent).toContain("75%");
  expect(root.textContent).toContain("3 / 4 票");
});
