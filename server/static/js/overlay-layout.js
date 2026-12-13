// Shared by the web overlay and the Electron child bundle.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.OverlayLayout = factory();
})(typeof window !== "undefined" ? window : this, function () {
  "use strict";

  // Leave time for visible-frame confirmation (15 s deadline). If the
  // projector is saturated, prefer a bounded wait over an endless backlog.
  const MAX_WAIT = 12000;
  const GAP = 28;

  // Travel is horizontal for scrolling text, vertical for rising text.
  // Compare actual occupied bands: a nickname or a larger font can change
  // the number of lanes between consecutive messages.
  function reserve(tracks, { start, span, size, distance, width, duration,
    maxTracks, collisionDetection, reverse = false, random = false, now = Date.now() }) {
    const capacity = Math.max(1, Math.floor(span / Math.max(1, size)));
    const count = maxTracks > 0 ? Math.min(maxTracks, capacity) : capacity;
    const pitch = span / count;
    for (let i = tracks.length - 1; i >= 0; i--) {
      if (tracks[i].endTime <= now) tracks.splice(i, 1);
    }
    // A random starting point followed by a forward scan favors the lane
    // immediately after a busy group. Sample the safe lanes themselves.
    const direct = !collisionDetection || (random && tracks.length === 0);
    const choices = random && !direct ? [] : null;
    // Keep the original addition order at fractional lane boundaries.
    const inset = Math.max(0, pitch - size) / 2;
    const position = index => start + (reverse ? count - 1 - index : index) * pitch + inset;
    let trackIndex = direct ? Math.floor(Math.random() * count) : 0;
    if (!collisionDetection) return { top: position(trackIndex), trackIndex, delay: 0 };
    let bestReady = direct ? now : Infinity;
    let bestOccupied = Infinity;
    for (let index = 0; !direct && index < count; index++) {
      const top = position(index);
      let ready = now;
      let occupied = 0;
      for (const t of tracks) {
        if (t.top == null ? t.trackIndex !== index : top >= t.top + t.size || top + size <= t.top) continue;
        occupied++;
        if (!distance) {
          ready = Math.max(ready, t.endTime);
          continue;
        }
        // The gap between two constant-speed messages is linear. Check
        // both endpoints: entry of the follower and exit of the leader.
        const entered = t.startTime + (t.width + GAP) * t.duration / (distance + t.width);
        const catchUp = t.endTime - (distance - GAP) * duration / (distance + width);
        ready = Math.max(ready, entered, catchUp);
      }
      // A moving lane can be safe even while its previous message is visible.
      // Use occupancy as a tie-breaker only when every lane requires a wait.
      if (ready === now) occupied = 0;
      if (ready < bestReady || (ready === bestReady && occupied < bestOccupied)) {
        bestReady = ready;
        bestOccupied = occupied;
        trackIndex = index;
        if (choices) choices.length = 0;
      }
      if (choices && ready === bestReady && occupied === bestOccupied) choices.push(index);
      if (!choices && ready === now) break;
    }
    if (choices) trackIndex = choices[Math.floor(Math.random() * choices.length)];
    const top = position(trackIndex);
    const delay = Math.min(MAX_WAIT, Math.ceil(bestReady - now));
    const startTime = now + delay;
    tracks.push({ top, trackIndex, size, width, duration, startTime, endTime: startTime + duration });
    return { top, trackIndex, delay };
  }

  // Measure a frame's messages together before positioning any of them.
  // The timer also drains the batch when a background window stops painting.
  const measurements = [];
  function measure(wrapper) {
    wrapper.style.visibility = "hidden";
    return new Promise(resolve => {
      measurements.push({ wrapper, resolve });
      if (measurements.length > 1) return;
      function flush() {
        cancelAnimationFrame(frame);
        clearTimeout(fallback);
        for (const item of measurements) {
          item.resolve(item.wrapper.isConnected ? item.wrapper.getBoundingClientRect() : null);
        }
        measurements.length = 0;
      }
      const frame = requestAnimationFrame(flush);
      const fallback = setTimeout(flush, 50);
    });
  }

  async function animate(wrapper, danmu, { layout, layoutConfig, duration, opacity, effectCss,
    area, screenWidth, screenHeight, safe, wall, tracks, fixedTracks, maxTracks, collisionDetection }) {
    const fixed = layout === "top_fixed" || layout === "bottom_fixed";
    const floating = layout === "float";
    const rising = layout === "rise";
    const margin = screenWidth * safe / 100;
    const available = Math.max(1, screenWidth - 2 * margin);
    // Classify the actual parsed CSS color, including short hex colors.
    const rgb = danmu.style.color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (rgb && 0.2126 * rgb[1] + 0.7152 * rgb[2] + 0.0722 * rgb[3] < 125) {
      danmu.classList.add("is-dark-ink");
      wrapper.querySelector("span")?.classList.add("is-dark-ink");
    }
    if (fixed || floating || rising || wall?.wrapWidth) {
      Object.assign(wrapper.style, {
        width: "max-content", maxWidth: (wall?.wrapWidth || available) + "px", whiteSpace: "normal", overflowWrap: "anywhere",
      });
      for (const child of wrapper.children) {
        child.style.maxWidth = child.style.maxWidth || "100%";
        if (wall?.wrapWidth) {
          child.style.boxSizing = "border-box";
          child.style.whiteSpace = "normal";
        }
      }
    }
    // Measure the whole block, including the nickname, before applying effects.
    const rect = await measure(wrapper);
    if (!rect || !wrapper.isConnected) return null;
    const width = rect.width;
    const height = rect.height;
    const vertical = {
      start: area.top * screenHeight / 100, span: area.height * screenHeight / 100,
      size: height + 6, maxTracks, collisionDetection,
    };
    wrapper.style.opacity = String(opacity);
    const options = { duration, easing: "linear", fill: "both" };
    let frames;
    const segment = wall && await wall.place(width, height, maxTracks, collisionDetection);
    if (!wrapper.isConnected) return null;
    if (segment) {
      const axis = segment.vertical ? "translateY" : "translateX";
      wrapper.dataset.wall = axis;
      wrapper.style.left = (segment.vertical ? segment.cross : 0) + "px";
      wrapper.style.top = (segment.vertical ? 0 : segment.cross) + "px";
      options.duration = segment.duration;
      options.delay = segment.at - segment.origin;
      frames = [segment.from, segment.to].map(px => ({ transform: axis + "(" + px + "px)" }));
    } else if (fixed || floating) {
      options.duration = Number(layoutConfig?.duration) || (fixed ? 3000 : 4000);
      const slot = reserve(fixedTracks, { ...vertical, duration: options.duration,
        reverse: layout === "bottom_fixed", random: floating });
      options.delay = slot.delay;
      wrapper.style.top = slot.top + "px";
      if (fixed) {
        wrapper.style.left = "50%";
        wrapper.style.transform = "translateX(-50%)";
        // Keep fixed messages transparent until their animation really starts.
        wrapper.style.opacity = "0";
        options.fill = "forwards";
        options.easing = "ease-out";
        frames = [{ opacity }, { opacity, offset: 0.8 }, { opacity: 0 }];
      } else {
        wrapper.style.left = margin + Math.random() * Math.max(0, available - width) + "px";
        options.easing = "ease-in-out";
        frames = [
          { opacity: 0, transform: "scale(0.8)" },
          { opacity, transform: "scale(1)", offset: 0.15 },
          { opacity, transform: "scale(1)", offset: 0.85 },
          { opacity: 0, transform: "scale(0.8)" },
        ];
      }
    } else if (rising) {
      const slot = reserve(tracks, { start: margin, span: available, size: width + 6,
        width: height, distance: screenHeight, duration, maxTracks, collisionDetection, random: true });
      wrapper.style.left = slot.top + "px";
      wrapper.style.top = "0px";
      options.delay = slot.delay;
      frames = [{ transform: "translateY(100vh)" }, { transform: "translateY(-100%)" }];
    } else {
      const slot = reserve(tracks, { ...vertical, distance: screenWidth, width, duration });
      wrapper.style.top = slot.top + "px";
      wrapper.style.left = "0px";
      options.delay = slot.delay;
      frames = [{ transform: "translateX(100vw)" }, { transform: "translateX(-" + width + "px)" }];
    }
    if (effectCss?.animation) {
      danmu.style.display = "inline-block";
      danmu.style.animation = effectCss.animation;
      const effectDelay = segment ? segment.origin - Date.now() : options.delay;
      if (effectDelay) danmu.style.animationDelay = effectDelay + "ms";
      if (effectCss.animationComposition) danmu.style.animationComposition = effectCss.animationComposition;
    }
    const animation = wrapper.animate(frames, options);
    // Every window has a different document time origin. Anchor to the
    // shared start even when this window received the WS message late.
    if (segment) animation.startTime = segment.origin - performance.timeOrigin;
    const wait = segment ? segment.at - Date.now() - 32 : options.delay;
    if (wait > 0) {
      // Hidden wrappers need no painted layer while waiting. Leave the motion
      // on the compositor instead of interpolating visibility on every frame.
      const reveal = setTimeout(() => {
        if (wrapper.isConnected) wrapper.style.visibility = "";
      }, wait);
      animation.oncancel = () => clearTimeout(reveal);
    } else {
      wrapper.style.visibility = "";
    }
    return animation;
  }

  return { reserve, animate };
});
