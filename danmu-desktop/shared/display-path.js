// Electron bounds and CSS pixels share logical desktop coordinates. Applying
// scaleFactor here would break the seam between Retina and non-Retina screens.
function displayPath(displays) {
  if (displays.length < 2 || displays.some(d => !d.bounds)) return null;
  for (const vertical of [false, true]) {
    const panels = displays.map(({ id, bounds: { x, y, width, height } }) => vertical
      ? { id, start: y, length: height, cross: x, extent: width }
      : { id, start: x, length: width, cross: y, extent: height }
    ).sort((a, b) => a.start - b.start);
    const contiguous = panels.every((p, i) => !i ||
      Math.abs(p.start - panels[i - 1].start - panels[i - 1].length) <= 1);
    if (contiguous && commonBand(panels, 0, 100).span > 0) return { vertical, panels };
  }
  return null;
}

function commonBand(panels, top, height) {
  const start = Math.max(...panels.map(p => p.cross + p.extent * top / 100));
  const end = Math.min(...panels.map(p => p.cross + p.extent * (top + height) / 100));
  return { start, span: end - start };
}

module.exports = { displayPath, commonBand };
