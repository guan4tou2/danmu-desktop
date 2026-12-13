const { displayPath, commonBand } = require("../shared/display-path");
const { createDisplayWall } = require("../main-modules/display-wall");

function display(id, x, y, width, height, scaleFactor = 1) {
  return { id, bounds: { x, y, width, height }, scaleFactor };
}
const primary = display(1, 0, 0, 1800, 1125, 2);
const above = display(2, -56, -1080, 1920, 1080);
const left = display(3, -1920, -150, 1920, 1080);
const right = display(4, 1800, 150, 1024, 768);
const message = { id: "one", width: 500, height: 72, duration: 8000,
  top: 5, range: 90, maxTracks: 1, collisionDetection: true, vertical: false };

afterEach(() => jest.restoreAllMocks());

test.each([
  [primary], [primary, display(2, 0, 0, 1800, 1125)], [primary, left, above],
  [primary, display(2, 1810, 0, 1000, 700)], [primary, display(2, 1800, 1125, 900, 800)],
  [primary, display(2, 1800, 800, 1200, 900), display(3, 3000, 1200, 800, 500)],
])("no route for a single, mirrored, gapped, corner-only or bent desktop %#", (...screens) => {
  expect(displayPath(screens)).toBeNull();
});

test("three unequal panels use the intersection of each configured area in desktop coordinates", () => {
  const wall = createDisplayWall([primary, right, left]);
  expect(wall.path.vertical).toBe(false);
  expect(wall.path.panels.map(p => p.id)).toEqual([3, 1, 4]);
  expect(commonBand(wall.path.panels, 5, 90)).toEqual({ start: 188.4, span: 687.6 });
  const pieces = [right, primary, left].map(d => wall.place(d.id, message));
  const speed = (1800 + 1920 + 1024 + message.width) / message.duration;
  const [first, middle, last] = pieces;
  expect(first.at).toBe(first.origin);
  expect(first.cross + 150).toBeCloseTo(middle.cross);
  expect(last.cross - 150).toBeCloseTo(middle.cross);
  expect((middle.at - first.at) * speed).toBeCloseTo(1024);
  expect((last.at - first.at) * speed).toBeCloseTo(2824);
  expect(last.at + last.duration - first.at).toBeCloseTo(message.duration);
  expect(middle.at).toBeLessThan(first.at + first.duration);
});

test("upper display can receive first without changing the shared start, column or speed", () => {
  const clock = jest.spyOn(Date, "now").mockReturnValue(1500);
  const wall = createDisplayWall([primary, above]);
  const request = { ...message, vertical: true };
  const upper = wall.place(2, request);
  clock.mockReturnValue(1850);
  const lower = wall.place(1, request);
  expect(upper.origin).toBe(lower.at);
  expect(upper.cross - 56).toBeCloseTo(lower.cross);
  expect(lower.cross).toBeGreaterThanOrEqual(90);
  expect(lower.cross + request.width).toBeLessThanOrEqual(1710);
  expect(upper.to).toBe(-request.height);
  const speed = (1125 + request.height) / lower.duration;
  expect((upper.at - lower.at) * speed).toBeCloseTo(1125);
  expect((lower.at + lower.duration - upper.at) * speed).toBeCloseTo(request.height);
});

test("shared queue survives display enumeration changes, clears on stop or a new arrangement", () => {
  jest.spyOn(Date, "now").mockReturnValue(5000);
  const wall = createDisplayWall([primary, left]);
  const first = wall.place(1, message);
  expect(wall.update([left, primary])).toBe(false);
  const next = wall.place(1, { ...message, id: "two" });
  expect(next.at).toBeGreaterThan(first.at);
  wall.clear();
  expect(wall.place(1, { ...message, id: "two" }).at).toBe(first.at);
  expect(wall.update([primary])).toBe(true);
  expect(wall.place(1, message)).toBeNull();
  expect(wall.update([primary, above])).toBe(true);
  expect(wall.place(1, message)).toBeNull();
  expect(wall.place(1, { ...message, vertical: true }).vertical).toBe(true);
});

test("fall back locally when the common band cannot fit a message or the panel has vanished", () => {
  const wall = createDisplayWall([primary, right]);
  expect(wall.place(1, { ...message, height: 750 })).toBeNull();
  expect(wall.place(5, message)).toBeNull();
  expect(wall.place(1, { ...message, id: "" })).toBeNull();
  expect(wall.place(1, { ...message, width: NaN })).toBeNull();
});
