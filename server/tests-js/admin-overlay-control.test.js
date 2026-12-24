const loadScript = require("./helpers/load-script");

// 顯示層狀態只有一個來源（AdminOverlayControl）。控制台的顯示層卡看不見時
// 也要跟著換，切回 #/live 的那一刻先用已知狀態重畫，不等 5 秒輪詢。
describe("cockpit display card follows the shared display state", () => {
  const flush = () => new Promise((resolve) => setTimeout(resolve, 0));
  let serverMode;
  let overlayCount;

  beforeAll(() => {
    window.ServerI18n = {
      t: (key, params) => key + (params ? ":" + JSON.stringify(params) : ""),
      currentLang: "zh",
    };
    window.showToast = jest.fn();
    window.fetch = jest.fn(async (url) => ({
      ok: true,
      json: async () => (String(url).includes("/overlay_status")
        ? { overlay_count: overlayCount, mode: serverMode }
        : { mode: serverMode }),
    }));
    window.csrfFetch = jest.fn(async (url, opts) => {
      serverMode = JSON.parse(opts.body).mode;
      return { ok: true, json: async () => ({ mode: serverMode }) };
    });
    // 沒有登入 → 兩支模組都不 boot，只留下共用 API 與事件監聽。
    loadScript("admin-utils.js");
    loadScript("admin-broadcast.js");
    loadScript("admin-dashboard.js");
  });

  beforeEach(() => {
    serverMode = "live";
    overlayCount = 2;
    document.body.innerHTML = `
      <section><div data-cockpit-overlay>
        <span data-cockpit-status></span>
        <button data-cockpit-action="toggle"></button>
      </div></section>`;
  });

  afterEach(() => jest.restoreAllMocks());

  const status = () => document.querySelector("[data-cockpit-status]").textContent;
  const toggle = () => document.querySelector('[data-cockpit-action="toggle"]');

  test("pausing elsewhere updates the hidden card, which shows the new state when it becomes visible", async () => {
    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: true, count: 2 } }));
    expect(status()).toBe('uiDisplayOnuiListSepsetupWizardReadyDisplayOk:{"n":2}');

    // jsdom has no layout: the card is "not visible" (offsetParent === null),
    // exactly like #/live while the host is on #/overlay.
    await window.AdminOverlayControl.setDisplay(false);
    expect(status()).toBe('uiDisplayOffuiListSepsetupWizardReadyDisplayOk:{"n":2}');
    expect(toggle().dataset.i18n).toBe("broadcastBigResume");
    expect(toggle().dataset.next).toBe("live");

    // Route to #/live: repaint from the known state at once, then ask once.
    overlayCount = 1;
    jest.spyOn(HTMLElement.prototype, "offsetParent", "get").mockImplementation(function () {
      return this.parentElement;
    });
    document.dispatchEvent(new CustomEvent("admin-route-applied", { detail: { route: "live" } }));
    expect(status()).toBe('uiDisplayOffuiListSepsetupWizardReadyDisplayOk:{"n":2}');
    await flush();
    expect(status()).toBe('uiDisplayOffuiListSepsetupWizardReadyDisplayOk:{"n":1}');
  });

  test("the top-bar pill follows the display state, on every page", async () => {
    // 膠囊每一頁都在；原本它讀的是排版設定，永遠顯示「開」。
    document.body.insertAdjacentHTML("beforeend",
      '<button class="admin-dash-broadcast is-on" data-overlay-pill>顯示層 <span data-overlay-pill-state>statusOn</span></button>');
    const pill = document.querySelector("[data-overlay-pill]");
    const label = () => pill.querySelector("[data-overlay-pill-state]").textContent;

    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: false, count: 1 } }));
    expect(label()).toBe("statePaused");
    expect(pill.classList.contains("is-off")).toBe(true);
    expect(pill.classList.contains("is-on")).toBe(false);

    // 換到沒有顯示層卡片的頁面：問一次伺服器，不靠控制台的輪詢。
    serverMode = "live";
    document.dispatchEvent(new CustomEvent("admin-route-applied", { detail: { route: "moderation" } }));
    await flush();
    await flush();
    expect(label()).toBe("statusOn");
    expect(pill.classList.contains("is-on")).toBe(true);
  });

  const showCard = () => jest.spyOn(HTMLElement.prototype, "offsetParent", "get")
    .mockImplementation(function () { return this.parentElement; });

  test("zero and unknown connections never look ready, even if playback is enabled", async () => {
    showCard();
    document.body.insertAdjacentHTML("beforeend", '<button data-overlay-pill><span data-overlay-pill-state></span></button>');
    overlayCount = 0;
    await window.AdminDashboard.refreshCockpitOverlay();
    expect(status()).toBe("uiDisplayEnableduiListSepuiDisplayNoClients");
    expect(document.querySelector("[data-overlay-pill-state]").textContent).toBe("uiDisplayDisconnected");
    expect(document.querySelector(".is-on")).toBeNull();
    expect(toggle().dataset.next).toBe("standby");
    overlayCount = undefined;
    await window.AdminDashboard.refreshCockpitOverlay();
    expect(status()).toBe("uiDisplayEnableduiListSepuiDisplayCountUnknown");
    overlayCount = 1;
    await window.AdminDashboard.refreshCockpitOverlay();
    expect(document.querySelector("[data-cockpit-overlay]").classList.contains("is-on")).toBe(true);
  });

  test("the shortcut does not guess a mode on network failure", async () => {
    window.fetch.mockResolvedValueOnce({ ok: false });
    expect(await window.AdminOverlayControl.toggleDisplay()).toBe(false);
    expect(window.csrfFetch).not.toHaveBeenCalled();
  });

  test("a poll that started before a pause does not put the old state back", async () => {
    showCard();
    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: true, count: 2 } }));

    // The poll reads "live" but its response is still in flight...
    let answerPoll;
    window.fetch.mockImplementation((url) => (String(url).includes("/overlay_status")
      ? Promise.resolve({ ok: true, json: async () => ({ overlay_count: 2 }) })
      : new Promise((resolve) => {
        answerPoll = () => resolve({ ok: true, json: async () => ({ mode: "live" }) });
      })));
    document.dispatchEvent(new CustomEvent("admin-route-applied", { detail: { route: "live" } }));
    await flush();

    // ...when the host pauses. The pause is the newer fact.
    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: false, count: 2 } }));
    answerPoll();
    await flush();
    await flush();

    expect(status()).toBe('uiDisplayOffuiListSepsetupWizardReadyDisplayOk:{"n":2}');
    expect(toggle().dataset.next).toBe("live");
  });

  test("a poll that could not reach the server keeps the known state", async () => {
    showCard();
    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: true, count: 2 } }));
    window.fetch.mockImplementation(async () => ({ ok: false, json: async () => ({}) }));
    document.dispatchEvent(new CustomEvent("admin-route-applied", { detail: { route: "live" } }));
    await flush();
    await flush();
    expect(status()).toBe('uiDisplayOnuiListSepsetupWizardReadyDisplayOk:{"n":2}');
  });

  test("the shortcut pauses as soon as the mode is known, without waiting for the display count", async () => {
    window.fetch.mockImplementation((url) => (String(url).includes("/overlay_status")
      ? new Promise(() => {}) // never answers
      : Promise.resolve({ ok: true, json: async () => ({ mode: "live" }) })));
    window.csrfFetch.mockClear();

    await window.AdminOverlayControl.toggleDisplay();

    expect(window.csrfFetch).toHaveBeenCalledTimes(1);
    expect(JSON.parse(window.csrfFetch.mock.calls[0][1].body)).toEqual({ mode: "standby", expected: "live" });
  });

  test("repainting with nothing new does not touch the DOM", () => {
    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: true, count: 2 } }));
    const node = document.querySelector("[data-cockpit-status]").firstChild;
    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: true, count: 2 } }));
    expect(document.querySelector("[data-cockpit-status]").firstChild).toBe(node);
  });

  test("the status is asked for on entering a page, not every time the page settles", async () => {
    // admin-route-applied 在版面同步時也會發；頁面上有每秒在走的數字時，
    // 等於每秒來一次。只有「進到這一頁」的那一次該去問伺服器。
    showCard();
    const again = (route) => document.dispatchEvent(
      new CustomEvent("admin-route-applied", { detail: { route } }));
    again("overlay"); // 先離開，下一次才算是進來
    window.fetch.mockClear();

    again("live");
    await flush();
    const onEntering = window.fetch.mock.calls.length;
    expect(onEntering).toBeGreaterThan(0);
    for (let i = 0; i < 5; i++) again("live");
    await flush();
    expect(window.fetch.mock.calls.length).toBe(onEntering);

    // 沒有卡片的頁面也一樣：進來問一次膠囊的狀態，之後不再問。
    document.body.insertAdjacentHTML("beforeend",
      '<button data-overlay-pill><span data-overlay-pill-state></span></button>');
    window.fetch.mockClear();
    again("system");
    await flush();
    expect(window.fetch).toHaveBeenCalledTimes(1);
    for (let i = 0; i < 5; i++) again("system");
    await flush();
    expect(window.fetch).toHaveBeenCalledTimes(1);
  });

  test("leaving for another route does not touch the card", () => {
    document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: true, count: 3 } }));
    document.dispatchEvent(new CustomEvent("admin-route-applied", { detail: { route: "overlay" } }));
    expect(status()).toBe('uiDisplayOnuiListSepsetupWizardReadyDisplayOk:{"n":3}');
    expect(window.fetch).not.toHaveBeenCalled();
  });
});

// 複製一定有結果：沒有 Clipboard API（http + 區網 IP 開後台）時退回
// execCommand("copy")，成功或失敗都有 toast。
describe("AdminUtils.copyText", () => {
  let toasts;
  const realClipboard = Object.getOwnPropertyDescriptor(window.navigator, "clipboard");

  beforeAll(() => loadScript("admin-utils.js"));

  beforeEach(() => {
    toasts = [];
    window.ServerI18n = { t: (key) => key };
    window.showToast = (msg, ok) => toasts.push([msg, ok]);
    document.execCommand = jest.fn(() => true);
  });

  afterEach(() => {
    if (realClipboard) Object.defineProperty(window.navigator, "clipboard", realClipboard);
    else delete window.navigator.clipboard;
  });

  function setClipboard(value) {
    Object.defineProperty(window.navigator, "clipboard", { value, configurable: true });
  }

  test("without navigator.clipboard it falls back to execCommand and toasts success", async () => {
    setClipboard(undefined);
    await expect(window.AdminUtils.copyText("https://example.test", "copied!")).resolves.toBe(true);
    expect(document.execCommand).toHaveBeenCalledWith("copy");
    expect(toasts).toEqual([["copied!", true]]);
    expect(document.querySelector("textarea")).toBeNull();
  });

  test("without navigator.clipboard a failed fallback toasts failure", async () => {
    setClipboard(undefined);
    document.execCommand = jest.fn(() => false);
    await expect(window.AdminUtils.copyText("x")).resolves.toBe(false);
    expect(toasts).toEqual([["sohCopyFailed", false]]);
  });

  test("a rejected Clipboard API write also falls back", async () => {
    setClipboard({ writeText: jest.fn(() => Promise.reject(new Error("denied"))) });
    await expect(window.AdminUtils.copyText("x")).resolves.toBe(true);
    expect(document.execCommand).toHaveBeenCalledWith("copy");
    expect(toasts).toEqual([["sohCopied", true]]);
  });

  test("the Clipboard API path toasts success without the fallback", async () => {
    const writeText = jest.fn(() => Promise.resolve());
    setClipboard({ writeText });
    await expect(window.AdminUtils.copyText("x")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("x");
    expect(document.execCommand).not.toHaveBeenCalled();
    expect(toasts).toEqual([["sohCopied", true]]);
  });
});

describe("display page polling", () => {
  test("one status request per tick, paused in background, with a legacy count fallback", async () => {
    jest.useFakeTimers();
    let hidden = false;
    Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
    document.body.innerHTML = '<div class="admin-dash-grid" data-active-leaf="overlay"><div id="settings-grid"></div></div>';
    window.DANMU_CONFIG = { session: { logged_in: true } };
    window.ServerI18n = { t: key => key };
    let status = { mode: "live", overlay_count: 0 };
    window.fetch = jest.fn(async url => ({
      ok: true,
      json: async () => url === "/overlay_status" ? { overlay_count: 2 } : status,
    }));
    try {
      loadScript("admin-broadcast.js");
      await jest.advanceTimersByTimeAsync(0);
      const label = () => document.querySelector("[data-bc-statelabel]").textContent;
      expect(label()).toContain("uiDisplayNoClients");
      expect(window.fetch).toHaveBeenCalledTimes(1);
      await jest.advanceTimersByTimeAsync(5000);
      expect(window.fetch).toHaveBeenCalledTimes(2);

      hidden = true;
      document.dispatchEvent(new Event("visibilitychange"));
      await jest.advanceTimersByTimeAsync(15000);
      expect(window.fetch).toHaveBeenCalledTimes(2);

      status = { mode: "live" };
      hidden = false;
      document.dispatchEvent(new Event("visibilitychange"));
      await jest.advanceTimersByTimeAsync(0);
      expect(window.fetch.mock.calls.slice(2).map(([url]) => url)).toEqual([
        "/admin/broadcast/status", "/overlay_status",
      ]);
      expect(label()).toContain("uiDisplayOn");
    } finally {
      delete document.hidden;
      jest.useRealTimers();
    }
  });
});

test("a normal pause confirmation cannot authorize emergency resume", async () => {
  const snapshot = {mode:"standby", queue_size:1, control_version:"A"};
  window.ServerI18n = {t: key => key};
  window.fetch = jest.fn(async () => ({ok:true, json:async()=>snapshot}));
  window.HudConfirm = {open: async () => {
    Object.assign(snapshot, {stopped:true, control_version:"B"});
    return true;
  }};
  window.csrfFetch = jest.fn(async () => ({ok:false,status:409}));
  window.showToast = jest.fn();
  loadScript("admin-broadcast.js");
  expect(await window.AdminOverlayControl.setDisplay(true)).toBe(false);
  const body = JSON.parse(window.csrfFetch.mock.calls[0][1].body);
  expect(body).toMatchObject({expected_version:"A",resume:false});
  expect(window.showToast).toHaveBeenCalledWith("stageChanged",false);
});

// 控制台上顯示層頁（admin-broadcast.js）也在跑，每次拿到新狀態都發事件；
// 最近收過，卡片的 5 秒定時刷新就不再自己抓 /overlay_status。
describe("cockpit timer skips fetching while the shared state is fresh", () => {
  test("no /overlay_status fetch within 35s of an admin-overlay-state event", async () => {
    jest.useFakeTimers();
    try {
      jest.spyOn(HTMLElement.prototype, "offsetParent", "get")
        .mockImplementation(function () { return this.parentElement; });
      document.body.innerHTML = `<section><div data-cockpit-overlay>
        <span data-cockpit-status></span><button data-cockpit-action="toggle"></button>
      </div></section>`;
      const overlayCalls = () => window.fetch.mock.calls.filter(([u]) => String(u).includes("/overlay_status")).length;

      document.dispatchEvent(new CustomEvent("admin-route-applied", { detail: { route: "live" } }));
      document.dispatchEvent(new CustomEvent("admin-overlay-state", { detail: { live: true, count: 1 } }));
      const before = overlayCalls();
      jest.advanceTimersByTime(30000); // 6 次定時刷新，全部跳過
      expect(overlayCalls()).toBe(before);

      jest.advanceTimersByTime(10000); // 事件已超過 35 秒：恢復自己抓
      expect(overlayCalls()).toBeGreaterThan(before);
    } finally {
      document.dispatchEvent(new CustomEvent("admin-route-applied", { detail: { route: "moderation" } }));
      jest.useRealTimers();
      jest.restoreAllMocks();
    }
  });
});
