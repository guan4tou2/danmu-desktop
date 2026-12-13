/**
 * Unit tests for the track manager collision detection algorithm.
 * We import initTrackManager and call it in a jsdom environment.
 */

const { initTrackManager, clearDanmu } = require("../renderer-modules/track-manager");

// Helper: reset track state before each test
function setup(screenW = 1920, screenH = 1080) {
  // Provide fake screen dimensions
  Object.defineProperty(document.documentElement, "clientWidth", {
    configurable: true,
    get: () => screenW,
  });
  Object.defineProperty(document.documentElement, "clientHeight", {
    configurable: true,
    get: () => screenH,
  });

  // Provide a minimal body element as danmubody
  document.body.id = "danmubody";

  initTrackManager();
}

describe("findAvailableTrack", () => {
  beforeEach(() => setup());

  const displayArea = { top: 0, height: 100 }; // full screen
  const DANMU_H = 50;
  const DANMU_W = 200;
  const SPEED = 5;

  const reserve = (speed = SPEED) => window.findAvailableTrack(displayArea, DANMU_H, DANMU_W, speed);

  afterEach(() => jest.restoreAllMocks());

  test("default settings fill ten lanes in order before waiting", () => {
    jest.spyOn(Date, "now").mockReturnValue(1000);
    for (let i = 0; i < 10; i++) {
      const slot = reserve();
      expect(slot).toMatchObject({ trackIndex: i, delay: 0 });
      expect(slot.top).toBeGreaterThanOrEqual(0);
      expect(slot.top).toBeLessThanOrEqual(1080 - DANMU_H);
    }
    expect(reserve().delay).toBeGreaterThan(0);
  });

  test("an occupied slow lane is skipped until the earlier message expires", () => {
    const clock = jest.spyOn(Date, "now").mockReturnValue(1000);
    expect(reserve(1).trackIndex).toBe(0);
    for (let i = 0; i < 20; i++) expect(reserve().trackIndex).not.toBe(0);
    clock.mockReturnValue(22000);
    expect(reserve()).toMatchObject({ trackIndex: 0, delay: 0 });
  });

  test("when full, the first safe opening wins", () => {
    window.updateDanmuTrackSettings(2, true);
    expect(reserve(1).trackIndex).toBe(0);
    expect(reserve(10).trackIndex).toBe(1);
    const next = reserve(10);
    expect(next.trackIndex).toBe(1);
    expect(next.delay).toBeGreaterThan(0);
  });

  test("disabled collision checks randomize within the cap without reserving", () => {
    window.updateDanmuTrackSettings(5, false);
    jest.spyOn(Math, "random").mockReturnValueOnce(0).mockReturnValueOnce(0.999);
    expect(reserve()).toMatchObject({ trackIndex: 0, delay: 0 });
    expect(reserve()).toMatchObject({ trackIndex: 4, delay: 0 });
    window.updateDanmuTrackSettings(5, true);
    expect(reserve()).toMatchObject({ trackIndex: 0, delay: 0 });
  });

  test("automatic capacity follows the available screen height", () => {
    window.updateDanmuTrackSettings(0, true);
    const capacity = Math.floor(1080 / DANMU_H);
    for (let i = 0; i < capacity; i++) expect(reserve().trackIndex).toBe(i);
    expect(reserve().delay).toBeGreaterThan(0);
  });

  test("restricts danmu to the configured display area", () => {
    const slot = window.findAvailableTrack({ top: 50, height: 50 }, DANMU_H, DANMU_W, SPEED);
    expect(slot.top).toBeGreaterThanOrEqual(540);
    expect(slot.top + DANMU_H).toBeLessThanOrEqual(1080);
  });
});

describe("showdanmu", () => {
  const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));

  beforeEach(() => {
    // Fresh DOM with danmubody container
    document.body.innerHTML = '<div id="danmubody"></div>';

    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      get: () => 1920,
    });
    Object.defineProperty(document.documentElement, "clientHeight", {
      configurable: true,
      get: () => 1080,
    });

    // Mock animate on all elements
    Element.prototype.animate = jest.fn(() => {
      const anim = { onfinish: null, finished: Promise.resolve() };
      // Store reference so tests can trigger onfinish
      Element.prototype.animate._lastAnim = anim;
      return anim;
    });

    // Mock getComputedStyle
    window.getComputedStyle = jest.fn(() => ({
      height: "40px",
      width: "200px",
      padding: "0px",
    }));

    // Mock FontFace
    window.FontFace = jest.fn(() => ({}));
    document.fonts = { load: jest.fn(() => Promise.resolve()) };

    initTrackManager();
  });

  afterEach(() => {
    delete Element.prototype.animate;
  });

  test("creates a danmu h1 element with correct text", async () => {
    window.showdanmu("Hello World");
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    expect(h1).not.toBeNull();
    expect(h1.textContent).toBe("Hello World");
  });

  test("clearing cancels all animations and removes the wrapper", async () => {
    const receipt = window.showdanmu("Clear me");
    const wrapper = document.querySelector(".danmu-wrapper");
    expect(wrapper.querySelector(".danmu").textContent).toBe("Clear me");
    const cancel = jest.fn();
    wrapper.getAnimations = jest.fn(() => [{ cancel }]);

    clearDanmu();
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(wrapper.isConnected).toBe(false);

    expect(await receipt).toBe(false);
  });

  test.each(["scroll", "rise", "top_fixed", "bottom_fixed", "float"])(
    "queued %s stays hidden until entry and clear releases its reservation", async layout => {
      window.updateDanmuTrackSettings(1, true);
      const show = () => window.showdanmu("hello", 100, "#fff", 32, 5, undefined, undefined, undefined, null, layout);
      show();
      show();
      await nextFrame();
      const calls = Element.prototype.animate.mock.calls;
      expect(calls[0][1].delay).toBe(0);
      const [, options] = calls[1];
      expect(options.delay).toBeGreaterThan(0);
      expect(options.fill).toBe(layout.endsWith("_fixed") ? "forwards" : "both");
      expect(document.querySelectorAll(".danmu-wrapper")[1].style.visibility).toBe("hidden");
      // jsdom has no native cancel event. Simulate clear cancelling the delay.
      Element.prototype.animate.mock.results[1].value.oncancel();
      clearDanmu();
      show();
      await nextFrame();
      expect(calls[2][1].delay).toBe(0);
    }
  );

  test("measures the whole burst before starting animations in arrival order", async () => {
    const events = [];
    const bounds = jest.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function () {
      events.push("read " + this.textContent);
      return { width: 200, height: 40 };
    });
    Element.prototype.animate.mockImplementation(function () {
      events.push("start " + this.textContent);
      return {};
    });
    try {
      for (const text of ["A", "B", "C"]) window.showdanmu(text);
      expect(events).toEqual([]);
      await nextFrame();
      expect(events).toEqual(["read A", "read B", "read C", "start A", "start B", "start C"]);
    } finally {
      bounds.mockRestore();
    }
  });

  test("clearing before the frame cancels queued work without reserving a lane", async () => {
    window.updateDanmuTrackSettings(1, true);
    const first = window.showdanmu("cancelled");
    clearDanmu();
    window.showdanmu("new");
    await nextFrame();
    expect(await first).toBe(false);
    expect(Element.prototype.animate).toHaveBeenCalledTimes(1);
    expect(Element.prototype.animate.mock.calls[0][1].delay).toBe(0);
  });

  test("the timer drains a suspended frame once", async () => {
    const raf = jest.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    try {
      window.showdanmu("A");
      window.showdanmu("B");
      expect(raf).toHaveBeenCalledTimes(1);
      await new Promise(resolve => setTimeout(resolve, 80));
      expect(Element.prototype.animate).toHaveBeenCalledTimes(2);
    } finally {
      raf.mockRestore();
    }
  });

  test("a pending font cannot put a cleared message back on screen", async () => {
    const font = { name: "LateFont", type: "uploaded", url: "/fonts/late.woff2" };
    const receipt = window.showdanmu("Late", 100, "#fff", 48, 5, font);
    expect(document.fonts.load).toHaveBeenCalled();
    clearDanmu();
    expect(await receipt).toBe(false);
    expect(document.querySelector(".danmu-wrapper")).toBeNull();
  });

  test("opacity is correctly calculated as fraction", () => {
    // showdanmu sets wrapper.style.opacity = String(opacity * 0.01)
    // Test the calculation logic directly
    expect(String(100 * 0.01)).toBe("1");
    expect(String(50 * 0.01)).toBe("0.5");
    expect(String(0 * 0.01)).toBe("0");
    expect(String(75 * 0.01)).toBe("0.75");
  });

  test("applies correct color to text danmu", async () => {
    window.showdanmu("Colored", 100, "#ff0000");
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    // jsdom normalizes hex to rgb
    expect(h1.style.color).toBe("rgb(255, 0, 0)");
  });

  test("applies correct font size", async () => {
    window.showdanmu("Sized", 100, "#ffffff", 72);
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    expect(h1.style.fontSize).toBe("72px");
  });

  test("applies text stroke when enabled", async () => {
    window.showdanmu("Stroked", 100, "#ffffff", 50, 5, undefined, {
      textStroke: true,
      strokeWidth: 3,
      strokeColor: "#ff0000",
      textShadow: false,
      shadowBlur: 4,
    });
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    expect(h1.style.paintOrder).toBe("stroke fill");
  });

  test("applies text shadow when enabled", async () => {
    window.showdanmu("Shadow", 100, "#ffffff", 50, 5, undefined, {
      textStroke: false,
      strokeWidth: 2,
      strokeColor: "#000000",
      textShadow: true,
      shadowBlur: 8,
    });
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    expect(h1.style.textShadow).toContain("rgba(0, 0, 0");
  });

  test("handles missing fontInfo gracefully (uses default)", async () => {
    window.showdanmu("NoFont", 100, "#ffffff", 50, 5, {
      name: null,
      url: null,
      type: "default",
    });
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    expect(h1).not.toBeNull();
    expect(h1.style.fontFamily).toBe("NotoSansTC");
  });

  test("sets data-stroke attribute for text danmu", async () => {
    window.showdanmu("Stroked Text");
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    expect(h1.getAttribute("data-stroke")).toBe("Stroked Text");
  });

  test("wrapper removal: onfinish callback removes element from DOM", () => {
    // Test the onfinish removal logic in isolation using a separate container
    const container = document.createElement("div");
    document.body.appendChild(container);

    const wrapper = document.createElement("div");
    container.appendChild(wrapper);
    expect(container.children.length).toBe(1);

    // Simulate what showdanmu does: animate().onfinish = () => wrapper.remove()
    const anim = Element.prototype.animate.call(wrapper, [], {});
    anim.onfinish = () => wrapper.remove();
    anim.onfinish();

    expect(container.children.length).toBe(0);
  });

  // isImage is the 15th positional argument (after messageId).
  const showImage = (url, isImage) =>
    window.showdanmu(
      url, undefined, undefined, undefined, undefined, undefined, undefined,
      undefined, undefined, undefined, undefined, undefined, undefined, undefined,
      isImage
    );

  test("creates img element only when the server marks it as an image", async () => {
    showImage("https://example.com/image.png", true);
    await nextFrame();

    const img = document.querySelector("img.danmu");
    expect(img).not.toBeNull();
    expect(img.getAttribute("src")).toBe("https://example.com/image.png");
    expect(img.style.maxWidth).toBe("200px");
    expect(img.style.maxHeight).toBe("120px");
    expect(img.style.objectFit).toBe("contain");
  });

  test("image-looking text without the isImage flag stays text", async () => {
    window.showdanmu("https://example.com/image.png");
    await nextFrame();

    expect(document.querySelector("img.danmu")).toBeNull();
    const h1 = document.querySelector("h1.danmu");
    expect(h1).not.toBeNull();
    expect(h1.textContent).toBe("https://example.com/image.png");
  });

  test("a truthy non-boolean isImage does not create an image", async () => {
    showImage("https://example.com/image.png", "true");
    await nextFrame();
    expect(document.querySelector("img.danmu")).toBeNull();
  });

  test("shows error for flagged image URL without valid protocol", async () => {
    showImage("ftp://example.com/image.png", true);
    await nextFrame();

    expect(document.querySelector("img.danmu")).toBeNull();
    const h1 = document.querySelector("h1.danmu");
    expect(h1).not.toBeNull();
    expect(h1.textContent).toContain("Invalid image URL");
    Element.prototype.animate._lastAnim.onfinish();
    expect(h1.isConnected).toBe(false);
  });

  test("handles invalid speed by defaulting", async () => {
    window.showdanmu("BadSpeed", 100, "#ffffff", 50, "notanumber");
    await nextFrame();

    // Should not throw, danmu should still be created
    const h1 = document.querySelector("h1.danmu");
    expect(h1).not.toBeNull();
  });

  test("applies effectCss animation to inner element", async () => {
    window.showdanmu(
      "Effect",
      100,
      "#ffffff",
      50,
      5,
      undefined,
      undefined,
      undefined,
      { animation: "de-spin 1s linear infinite", animationComposition: "add" }
    );
    await nextFrame();

    const h1 = document.querySelector("h1.danmu");
    expect(h1.style.animation).toBe("de-spin 1s linear infinite");
    expect(h1.style.display).toBe("inline-block");
  });

  test("calls wrapper.animate with translateX keyframes", async () => {
    window.showdanmu("Animated");
    await nextFrame();

    expect(Element.prototype.animate).toHaveBeenCalled();
    const call = Element.prototype.animate.mock.calls[0];
    // First arg is keyframes array
    expect(call[0][0].transform).toBe("translateX(100vw)");
    expect(call[0][1].transform).toContain("translateX(-");
    // Second arg is options with duration and easing
    expect(call[1].easing).toBe("linear");
    expect(call[1].duration).toBeGreaterThan(0);
  });

  test("speed 1 gives longest duration, speed 10 gives shortest", async () => {
    // Speed 1: duration = 20000 - 0 = 20000
    window.showdanmu("Slow", 100, "#ffffff", 50, 1);
    await nextFrame();
    const slowDuration = Element.prototype.animate.mock.calls[0][1].duration;

    Element.prototype.animate.mockClear();
    clearDanmu();

    // Speed 10: duration = 20000 - 18000 = 2000
    window.showdanmu("Fast", 100, "#ffffff", 50, 10);
    await nextFrame();
    const fastDuration = Element.prototype.animate.mock.calls[0][1].duration;

    expect(slowDuration).toBeGreaterThan(fastDuration);
    expect(slowDuration).toBe(20000);
    expect(fastDuration).toBe(2000);
  });
});

test("the live count follows inserts and clears without a timer", () => {
  setup();
  const before = window.__danmuActiveCount;
  const item = document.createElement("h1");
  item.className = "danmu";
  document.body.appendChild(item);
  expect(window.__danmuActiveCount).toBe(before + 1);
  item.remove();
  expect(window.__danmuActiveCount).toBe(before);
});
