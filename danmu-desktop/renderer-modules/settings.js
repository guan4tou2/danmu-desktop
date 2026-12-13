// localStorage settings persistence
const { sanitizeLog } = require("../shared/utils");

function saveSettings(host, port, displayIndex, syncMultiDisplay, wsToken = "") {
  const spanDisplays = document.getElementById("span-displays")?.checked;
  const selected = document.getElementById("screen-select")?.selectedOptions[0];
  const displayId = selected?.dataset.displayId;
  localStorage.setItem(
    "danmu-settings",
    JSON.stringify({ host, port, displayIndex, syncMultiDisplay, wsToken, spanDisplays,
      displayId: displayId === undefined ? undefined : Number(displayId) })
  );
}

function loadSettings() {
  try {
    const saved = localStorage.getItem("danmu-settings");
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    console.error("[loadSettings] Corrupted data, clearing:", sanitizeLog(e.message));
    try { localStorage.removeItem("danmu-settings"); } catch (_) {}
    return null;
  }
}

function saveStartupAnimationSettings(enabled, type, customText) {
  localStorage.setItem(
    "danmu-startup-animation",
    JSON.stringify({ enabled, type, customText })
  );
}

function loadStartupAnimationSettings() {
  try {
    const saved = localStorage.getItem("danmu-startup-animation");
    return saved
      ? JSON.parse(saved)
      : { enabled: true, type: "link-start", customText: "" };
  } catch (e) {
    console.error(
      "[loadStartupAnimationSettings] Corrupted data, clearing:",
      sanitizeLog(e.message)
    );
    try { localStorage.removeItem("danmu-startup-animation"); } catch (_) {}
    return { enabled: true, type: "link-start", customText: "" };
  }
}

module.exports = {
  saveSettings,
  loadSettings,
  saveStartupAnimationSettings,
  loadStartupAnimationSettings,
};
