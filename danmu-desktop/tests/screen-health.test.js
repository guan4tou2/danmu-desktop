const { EventEmitter } = require("events");
const { monitor, selected } = require("../main-modules/screen-health");

function setup() {
  const screens = [{ id: 4 }, { id: 7 }, { id: 9 }];
  const send = jest.fn();
  const create = jest.fn();
  const win = Object.assign(new EventEmitter(), {
    overlayDisplayId: 7,
    online: true,
    isDestroyed: () => false,
    webContents: Object.assign(new EventEmitter(), { send: jest.fn() }),
  });
  const children = [win];
  const session = {
    active: true,
    ids: [7, 9],
    wall: { path: null, update: jest.fn(() => true) },
  };
  const health = monitor(session, {
    screen: { getAllDisplays: () => screens },
    childWindows: children,
    createOverlayForDisplay: create,
    getMainWindow: () => ({ isDestroyed: () => false, webContents: { send } }),
  });
  health.watch(win);
  return { session, health, children, win, send, screens, create };
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

test("a group never picks the operator screen as a substitute", () => {
  const { session, health, send, screens } = setup();
  expect(selected(screens, session)).toEqual([{ id: 7 }, { id: 9 }]);
  expect(health.check()).toBe(1);
  expect(session.wall.update).toHaveBeenCalledWith([{ id: 7 }]);
  expect(send).toHaveBeenCalledWith("overlay:health", {
    expected: [7, 9], connected: [7], spanning: false,
  });
  expect(selected([screens[0]], session)).toEqual([]);
});

test("repair only a closed window whose monitor is still selected", () => {
  const { session, children, win, create } = setup();
  children.pop();
  win.emit("closed");
  jest.advanceTimersByTime(1200);
  expect(create).toHaveBeenCalledWith({ id: 7 }, session);
  win.emit("closed");
  session.active = false;
  jest.advanceTimersByTime(1200);
  expect(create).toHaveBeenCalledTimes(1);
});

test("unplug during restart does not open another window", () => {
  const { screens, win, children, create } = setup();
  children.pop();
  win.emit("closed");
  screens.splice(1, 1);
  jest.advanceTimersByTime(1200);
  expect(create).not.toHaveBeenCalled();
});
