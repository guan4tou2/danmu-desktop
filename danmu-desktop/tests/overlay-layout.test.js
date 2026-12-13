const { reserve } = require("../../server/static/js/overlay-layout");

const defaults = {
  start: 54, span: 972, size: 72, maxTracks: 10, width: 320,
  duration: 5600, distance: 1800, collisionDetection: true, now: 0,
};

test("a burst is staggered across all lanes instead of stacking on lane zero", () => {
  const tracks = [];
  for (let i = 0; i < 100; i++) reserve(tracks, defaults);
  expect(tracks.slice(0, 10).every(t => t.startTime === 0)).toBe(true);
  expect(tracks.slice(10).every(t => t.startTime > 0)).toBe(true);
  for (const t of tracks.slice(10)) {
    const previous = tracks[tracks.indexOf(t) - 10];
    expect(t.trackIndex).toBe(previous.trackIndex);
    const moved = (t.startTime - previous.startTime) * (defaults.distance + t.width) / t.duration;
    expect(moved).toBeGreaterThan(previous.width);
  }
});

test("a fast follower does not catch a slower message before it exits", () => {
  const tracks = [];
  const lane = { ...defaults, maxTracks: 1 };
  reserve(tracks, { ...lane, duration: 8000, width: 120 });
  reserve(tracks, { ...lane, duration: 2400, width: 600, now: 1500 });
  const [leader, follower] = tracks;
  const leftAtExit = lane.distance - (leader.endTime - follower.startTime) *
    (lane.distance + follower.width) / follower.duration;
  expect(leftAtExit).toBeGreaterThan(0);
});

test("different font heights and opposing fixed messages share physical bands", () => {
  const tracks = [];
  const fixed = { ...defaults, distance: 0, span: 180 };
  const top = reserve(tracks, { ...fixed, size: 84 });
  const bottom = reserve(tracks, { ...fixed, reverse: true, size: 60 });
  expect(bottom.top).toBeGreaterThanOrEqual(top.top + 84);
  expect(reserve(tracks, { ...fixed, size: 110 }).delay).toBe(fixed.duration);
});

test("single-band overload is bounded, and disabled collision checks add no wait", () => {
  const tracks = [];
  const lane = { ...defaults, span: 50, distance: 0, duration: 20000 };
  reserve(tracks, lane);
  expect(reserve(tracks, lane).delay).toBe(12000);
  expect(reserve(tracks, { ...lane, collisionDetection: false }).delay).toBe(0);
});

test.each([0, 1125])("random placement samples every immediately safe lane evenly (distance %i)", distance => {
  const options = { ...defaults, distance };
  const busy = [];
  for (let i = 0; i < 5; i++) reserve(busy, options);
  const counts = Array(10).fill(0);
  const random = jest.spyOn(Math, "random");
  try {
    for (let i = 0; i < 100; i++) {
      random.mockReturnValue((i + 0.5) / 100);
      const slot = reserve([...busy], { ...options, random: true });
      expect(slot.delay).toBe(0);
      counts[slot.trackIndex]++;
    }
  } finally {
    random.mockRestore();
  }
  expect(counts).toEqual([0, 0, 0, 0, 0, 20, 20, 20, 20, 20]);
});

test("a rising follower may reuse a safe column but cannot catch a slow leader", () => {
  const options = { ...defaults, maxTracks: 2, distance: 1125, width: 50 };
  const tracks = [];
  reserve(tracks, { ...options, duration: 9000 });
  reserve(tracks, { ...options, duration: 4000 });
  const follower = { ...options, now: 1200, duration: 4000, random: true };
  expect(reserve([...tracks], follower)).toMatchObject({ trackIndex: 1, delay: 0 });
  const fast = reserve(tracks, { ...follower, duration: 2000 });
  expect(fast.trackIndex).toBe(1);
  expect(fast.delay).toBeGreaterThan(0);
});

test("random placement preserves the earliest opening and the wait limit when full", () => {
  const options = { ...defaults, maxTracks: 2, distance: 0, random: true };
  const tracks = [];
  const slow = reserve(tracks, { ...options, duration: 20000 });
  const other = reserve(tracks, { ...options, duration: 3000 });
  expect(other.trackIndex).not.toBe(slow.trackIndex);
  expect(reserve(tracks, { ...options, duration: 20000 })).toMatchObject({
    trackIndex: other.trackIndex, delay: 3000,
  });
  expect(reserve(tracks, options).delay).toBe(12000);
});

test.each([false, true])("ordered placement fills bands in order (reverse %s)", reverse => {
  const tracks = [];
  const options = { ...defaults, distance: 0, reverse };
  const positions = Array.from({ length: 3 }, () => reserve(tracks, options).top);
  const sorted = [...positions].sort((a, b) => a - b);
  expect(positions).toEqual(reverse ? sorted.reverse() : sorted);
});

test("fully occupied random lanes prefer fewer reservations, then draw among exact ties", () => {
  const options = { ...defaults, maxTracks: 3, distance: 0 };
  const busy = [];
  for (let i = 0; i < 3; i++) reserve(busy, options);
  busy.push({ ...busy[0], endTime: 1000 });
  const random = jest.spyOn(Math, "random");
  try {
    for (const [draw, trackIndex] of [[0, 1], [0.999, 2]]) {
      random.mockReturnValue(draw);
      expect(reserve([...busy], { ...options, random: true })).toMatchObject({
        trackIndex, delay: options.duration,
      });
    }
  } finally {
    random.mockRestore();
  }
});

test("mixed fixed sizes keep their original order at a fractional band boundary", () => {
  // Six lanes of 724 / 6 px. Rounding the fifth lane differently would
  // let it slip in ahead of the fourth as the bottom message expires.
  const tracks = [
    { top: 32, size: 370, endTime: 3000 },
    { top: 409, size: 20, endTime: 1000 },
    { top: 627, size: 77, endTime: 3000 },
  ];
  const options = { ...defaults, start: 32, span: 724, size: 104, distance: 0 };
  expect(reserve(tracks, options)).toMatchObject({ trackIndex: 3, delay: 1000 });
});
