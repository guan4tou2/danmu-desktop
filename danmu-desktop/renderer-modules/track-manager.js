const overlayLayout = require("../../server/static/js/overlay-layout");
// Track management and collision detection + danmu display (used in child window)
const overlayMessage = require("../../server/static/js/overlay-message");
const DanmuEffects = require("./danmu-effects");
const { commonBand } = require("../shared/display-path");
let path = null;
const tracks = [];
const riseTracks = [];
const fixedTracks = [];

let _resizeHandler = null;
let counterObserver = null;

function resetTracks() {
  tracks.length = riseTracks.length = fixedTracks.length = 0;
}

function clearDanmu() {
  overlayMessage.clear();
  resetTracks();
}

function setDisplayPath(next) {
  path = next;
  // A segment projected onto the old desktop no longer meets its neighbour.
  for (const node of document.querySelectorAll("[data-wall]")) {
    for (const animation of node.getAnimations({ subtree: true })) animation.cancel();
    node.remove();
  }
}

function wallForMessage(id, layout, area, safe, duration) {
  if (!path || !id) return null;
  if (layout !== "scroll" && !(path.vertical && layout === "rise")) return null;
  const { vertical, panels } = path;
  const top = vertical ? safe : area.top;
  const range = vertical ? 100 - 2 * safe : Math.min(area.height, 100 - top);
  const span = commonBand(panels, top, range).span;
  if (span < 32) return null;
  return {
    wrapWidth: vertical ? Math.floor(span - 6) : 0,
    place: (width, height, maxTracks, collisionDetection) => window.API.placeOverlay({
      id, vertical, width, height, top, range, duration, maxTracks, collisionDetection,
    }),
  };
}

function durationForSpeed(speed) {
  const value = Number(speed);
  return 20000 - (Math.max(1, Math.min(10, Number.isNaN(value) ? 5 : value)) - 1) * 2000;
}

function initTrackManager() {
  resetTracks();
  let trackSettings = { maxTracks: 10, collisionDetection: true };

  // 暴露給第三方插件使用
  window.DanmuEffects = DanmuEffects;

  // Cached screen dimensions — updated on resize instead of queried per danmu
  let _cachedScreenWidth = document.documentElement.clientWidth;
  let _cachedScreenHeight = document.documentElement.clientHeight;

  if (_resizeHandler) {
    window.removeEventListener("resize", _resizeHandler);
  }
  _resizeHandler = () => {
    _cachedScreenWidth = document.documentElement.clientWidth;
    _cachedScreenHeight = document.documentElement.clientHeight;
    console.log("[Track] Screen resized:", _cachedScreenWidth, "x", _cachedScreenHeight);
  };
  window.addEventListener("resize", _resizeHandler);

  // Also exposed to third-party plugins.
  window.updateDanmuTrackSettings = function (maxTracks, collisionDetection) {
    trackSettings = { maxTracks, collisionDetection };
    console.log("[Track Settings] Updated:", trackSettings);
  };

  window.findAvailableTrack = function (displayArea, danmuHeight, danmuWidth, speed) {
    return overlayLayout.reserve(tracks, {
      ...trackSettings,
      start: displayArea.top * _cachedScreenHeight / 100,
      span: displayArea.height * _cachedScreenHeight / 100,
      size: danmuHeight, distance: _cachedScreenWidth, width: danmuWidth,
      duration: durationForSpeed(speed),
    });
  };

  /**
   * 顯示一條彈幕
   * @param {string} string - 文字或圖片 URL
   * @param {number} opacity - 透明度 0–100
   * @param {string} color - CSS 色碼（含 # 前綴）
   * @param {number} size - 字體大小（px）
   * @param {number} speed - 速度 1–10
   * @param {object} fontInfo - 字型資訊
   * @param {object} textStyles - 描邊 / 陰影設定
   * @param {object} displayArea - 顯示區域 { top, height }（百分比）
   * @param {object|null} effectCss - server 解析的特效 {keyframes,animation,styleId} 或 null
   * @param {boolean} isImage - 伺服器明確標成圖片時才為 true（只有這時才建 <img>）
   */
  window.showdanmu = function (
    string,
    opacity = 75,
    color = "#ffffff",
    size = 50,
    speed = 7,
    fontInfo,
    textStyles,
    displayArea,
    effectCss = null,
    layout = "scroll",
    layoutConfig = null,
    nickname = null,
    emojis = null,
    messageId = null,
    isImage = false,
    localOnly = false
  ) {
    const movingAcross = !localOnly && path && messageId && (layout === "scroll" || (layout === "rise" && path.vertical));
    // One common size and safe area at the seam. Local content can be tuned independently.
    const tuning = !movingAcross && window.overlayTuning;
    const safe = tuning?.safe ?? window.OverlayDisplayLayer?.getState?.().safe_area ?? 5;
    if (tuning) size = Math.round(size * tuning.scale / 100);
    if (window.overlayTuning?.safe != null) {
      displayArea = window.OverlayDisplayLayer?.insetArea?.(displayArea, safe) ?? displayArea;
    }
    displayArea ??= { top: 0, height: 100 };
    const duration = durationForSpeed(speed);
    return overlayMessage.render({
      text: string, opacity, color, size, fontInfo, textStyles, effectCss, layout,
      layoutConfig, nickname, emojis, message_id: messageId, isImage,
    }, {
      desktop: true, duration, area: displayArea, safe,
      screenWidth: _cachedScreenWidth, screenHeight: _cachedScreenHeight,
      wall: localOnly ? null : wallForMessage(messageId, layout, displayArea, safe, duration),
      tracks: layout === "rise" ? riseTracks : tracks,
      fixedTracks, ...trackSettings,
    });
  };

  // Live collection stays current across animation finish, recall and clear.
  // Current overlays have no counter UI, so idle windows need no timer.
  const active = document.getElementsByClassName("danmu");
  Object.defineProperty(window, "__danmuActiveCount", {
    configurable: true,
    get: () => active.length,
  });
  counterObserver?.disconnect();
  counterObserver = null;
  const counter = document.getElementById("danmu-counter");
  if (counter) {
    const updateCount = () => {
      const text = active.length ? String(active.length) : "";
      if (counter.textContent !== text) counter.textContent = text;
    };
    counterObserver = new MutationObserver(updateCount);
    counterObserver.observe(document.body, { childList: true, subtree: true });
    updateCount();
  }
}

module.exports = { initTrackManager, clearDanmu, setDisplayPath };
