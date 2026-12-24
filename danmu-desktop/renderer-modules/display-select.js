const { displayPath } = require("../shared/display-path");
const { initGroups } = require("./display-groups");
const { loadSettings } = require("./settings");

function label(key, fallback) {
  return typeof i18n === "undefined" ? fallback : i18n.t(key);
}

function direction(bounds, primary) {
  if (!bounds || !primary) return "";
  if (bounds.x + bounds.width <= primary.x + 1) return label("screenLeft", "左側");
  if (bounds.x >= primary.x + primary.width - 1) return label("screenRight", "右側");
  if (bounds.y + bounds.height <= primary.y + 1) return label("screenAbove", "上方");
  if (bounds.y >= primary.y + primary.height - 1) return label("screenBelow", "下方");
  return "";
}

/**
 * Build option descriptors from the sanitized display list.
 * Label format "主螢幕 (Built-in, 2560×1600)" is a contract with
 * client-nav.js, which reads the part before " (" as the chip name and the
 * part inside the parentheses as its meta line.
 */
function buildScreenOptions(displays) {
  const primary = displays.find(d => d.primary)?.bounds;
  let secondaryIdx = 0;
  return displays.map((display, index) => {
    const res = `${display.size.width}×${display.size.height}`;
    let chipName;
    let side = "";
    if (display.primary) {
      chipName = label("screenMain", "主螢幕");
    } else {
      secondaryIdx++;
      chipName = label("screenOther", "副螢幕");
      if (displays.length > 2) chipName += " " + secondaryIdx;
      side = direction(display.bounds, primary) || "";
    }
    const connector =
      display.label || (display.primary ? "Built-in" : `Display ${index + 1}`);
    return {
      value: index,
      displayId: display.id,
      primary: !!display.primary,
      label: `${chipName} (${[side, connector, res].filter(Boolean).join(", ")})`,
    };
  });
}

/**
 * Selection restore priority: matching displayId (hotplug-stable — survives
 * index shifts after an unplug) → valid savedIndex (first-populate path) →
 * primary → 0.
 */
function pickSelectionIndex({ options, prevDisplayId, savedIndex }) {
  if (Number.isInteger(prevDisplayId)) {
    const byId = options.findIndex((o) => o.displayId === prevDisplayId);
    if (byId >= 0) return byId;
  }
  if (
    Number.isInteger(savedIndex) &&
    savedIndex >= 0 &&
    savedIndex < options.length
  ) {
    return savedIndex;
  }
  const primaryIndex = options.findIndex((o) => o.primary);
  return primaryIndex >= 0 ? primaryIndex : 0;
}

function initDisplaySelect({ api }) {
  if (!api) return;
  const screenSelect = document.getElementById("screen-select");
  if (!screenSelect) return;

  const saved = loadSettings() || {};
  const sync = document.getElementById("sync-multi-display-checkbox");
  const span = document.getElementById("span-displays");
  if (span && sync) {
    span.checked = saved.spanDisplays === true;
    const toggle = () => { span.closest("label").hidden = !sync.checked; };
    sync.addEventListener("change", toggle);
    toggle();
  }
  let firstPopulate = true;
  let generation = 0;
  const renderGroup = initGroups(api, populate);

  const syncPreferredDisplayId = () => {
    if (typeof api.setOverlayDisplayId !== "function") return;
    const opt = screenSelect.options[screenSelect.selectedIndex];
    if (!opt) return;
    const displayId = Number(opt.dataset.displayId);
    if (!Number.isInteger(displayId)) return;
    api.setOverlayDisplayId(displayId);
  };

  async function populate(payload) {
    const current = ++generation;
    const displays = Array.isArray(payload) ? payload : await api.getDisplays();
    if (current !== generation) return;
    const group = renderGroup?.(displays);
    if (span && sync) {
      const path = displayPath(group?.ids ? displays.filter(d=>group.ids.includes(d.id)) : displays);
      span.dataset.available = String(!!path);
      span.disabled = sync.disabled || !path;
      const key = !path ? "wallUnavailable" : path.vertical ? "wallVertical" : "wallHorizontal";
      document.getElementById("wall-hint").textContent = label(key, "");
    }
    // Read the current selection's displayId BEFORE wiping the options
    const prevOpt = screenSelect.options[screenSelect.selectedIndex];
    const rawPrevId = prevOpt ? Number(prevOpt.dataset.displayId) : NaN;

    const options = buildScreenOptions(displays);
    screenSelect.innerHTML = "";
    options.forEach((o) => {
      const option = document.createElement("option");
      option.value = String(o.value);
      option.dataset.displayId = String(o.displayId);
      if (group?.ids && !group.ids.includes(o.displayId)) option.dataset.excluded = "true";
      option.textContent = o.label;
      screenSelect.appendChild(option);
    });
    if (!options.length) return;

    const prevDisplayId = firstPopulate ? saved.displayId : rawPrevId;
    const idx = pickSelectionIndex({
      options,
      prevDisplayId,
      savedIndex: firstPopulate && !Number.isInteger(prevDisplayId) ? saved.displayIndex : null,
    });
    firstPopulate = false;
    screenSelect.value = String(idx);
    // Bubbling change → client-nav re-renders chip active state. Its
    // MutationObserver already catches the childList swap for the labels.
    screenSelect.dispatchEvent(new Event("change", { bubbles: true }));
  }

  screenSelect.addEventListener("change", syncPreferredDisplayId);
  api.onUpdateDisplayOptions?.(populate);
  return populate();
}

module.exports = { initDisplaySelect, buildScreenOptions, pickSelectionIndex };
