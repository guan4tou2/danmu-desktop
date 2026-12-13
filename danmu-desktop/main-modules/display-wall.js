const { displayPath, commonBand } = require("../shared/display-path");
const { reserve } = require("../../server/static/js/overlay-layout");

// Each overlay receives its own WS copy. Only the first measurement of an ID
// reserves a lane. All windows use the same desktop trajectory and clock.
function createDisplayWall(displays) {
  let path = displayPath(displays);
  const tracks = [];
  const placements = new Map();

  function clear() {
    tracks.length = 0;
    placements.clear();
  }

  function update(next) {
    const candidate = displayPath(next);
    if (JSON.stringify(candidate) === JSON.stringify(path)) return false;
    path = candidate;
    clear();
    return true;
  }

  function place(displayId, request) {
    if (!path || !request) return null;
    const { vertical, panels } = path;
    const panel = panels.find(p => p.id === displayId);
    const { id, width, height, duration, top, range, maxTracks, collisionDetection } = request;
    if (!panel || request.vertical !== vertical || typeof id !== "string" || !id || id.length > 256 ||
        ![width, height, duration, top, range].every(Number.isFinite) ||
        width <= 0 || height <= 0 || duration < 1 || duration > 20000 ||
        top < 0 || range <= 0 || top + range > 100.001) return null;

    const end = panels[panels.length - 1].start + panels[panels.length - 1].length;
    if (!placements.has(id)) {
      const band = commonBand(panels, top, range);
      const size = (vertical ? width : height) + 6;
      let placement = null;
      if (size <= band.span) {
        const distance = end - panels[0].start;
        const along = vertical ? height : width;
        // Give other windows a few frames to measure, even on mixed refresh rates.
        const now = Date.now() + 80;
        const slot = reserve(tracks, { ...band, size, width: along, distance, duration,
          maxTracks: Number.isInteger(maxTracks) ? maxTracks : 0,
          collisionDetection, random: vertical, now });
        placement = { cross: slot.top, at: now + slot.delay, along, speed: (distance + along) / duration };
      }
      // Bound the cache even when a disconnected window misses its copy.
      if (placements.size >= 512) placements.delete(placements.keys().next().value);
      placements.set(id, placement);
    }
    const slot = placements.get(id);
    if (!slot) return null;
    // Overlap adjacent windows by the length of the text, so it straddles
    // the seam instead of disappearing and entering again.
    return {
      vertical, cross: slot.cross - panel.cross, from: panel.length, to: -slot.along,
      at: slot.at + (end - panel.start - panel.length) / slot.speed,
      duration: (panel.length + slot.along) / slot.speed,
      origin: slot.at,
    };
  }
  return { get path() { return path; }, clear, update, place };
}

module.exports = { createDisplayWall };
