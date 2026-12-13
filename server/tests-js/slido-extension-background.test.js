const fs = require("node:fs");
const path = require("node:path");
const Core = require("../../slido-extension/core.js");

// Exercise the worker's real message queue with an in-memory chrome.storage.session.
const source = fs.readFileSync(path.join(__dirname, "../../slido-extension/background.js"), "utf8")
  .replace('import "./core.js";', "");
const listUrl = "https://app.sli.do/api/events/demo/questions";
const streamUrl = "wss://app.sli.do/stream-sio/";
const item = { event_question_id: 1, text: "Old", date_published: "2026-11-14T10:00:00Z", is_public: true };
const next = { ...item, event_question_id: 2, text: "New", date_published: "2026-11-14T10:00:01Z" };

function start(state, post, readSettings = async () => ({ settings: { fireToken: "test" } })) {
  let receive, close, change;
  const write = jest.fn(async changes => Object.assign(state, changes));
  const chrome = {
    runtime: { onMessage: { addListener: fn => { receive = fn; } } },
    tabs: { onRemoved: { addListener: fn => { close = fn; } } },
    storage: {
      local: { get: readSettings },
      session: { get: async () => state, set: write },
      onChanged: { addListener: fn => { change = fn; } },
    },
  };
  const fetch = url => url.endsWith("/fire") ? post() : Promise.resolve({ status: 200 });
  const flush = new Function("chrome", "fetch", "globalThis",
    source + "\nreturn async () => { await chain; await bridge.idle(); await chain; };"
  )(chrome, fetch, { SlidoDanmuCore: Core });
  function send(body, url = listUrl) {
    receive({ type: "slido_body", body: JSON.stringify(body), url }, { tab: { id: 7 } }, () => {});
  }
  return { send, close, flush, write, configure: newValue => change({ settings: { newValue } }, "local") };
}

test("repeated feeds skip storage and a worker restart retains sent IDs", async () => {
  const state = {};
  const post = jest.fn(async () => ({ status: 200, text: async () => '{"status":"sent"}' }));
  const w = start(state, post);
  w.send([item]);
  await w.flush();
  expect(w.write).toHaveBeenCalledTimes(1);
  for (let i = 0; i < 100; i++) {
    w.send([item]);
    w.send(2, streamUrl);
  }
  w.close(55);
  await w.flush();
  expect(w.write).toHaveBeenCalledTimes(1);
  w.send([item, next]);
  await w.flush();
  expect(w.write).toHaveBeenCalledTimes(2);
  expect(Object.keys(w.write.mock.calls[1][0])).toEqual(["handled"]);
  const restored = start(state, post);
  restored.send([next]);
  await restored.flush();
  expect(post).toHaveBeenCalledTimes(1);
  expect(restored.write).not.toHaveBeenCalled();
  restored.close(7);
  await restored.flush();
  expect(restored.write).toHaveBeenCalledWith({ tabs: {} });
});

test("a failed storage write is retried on the next identical list", async () => {
  const w = start({}, jest.fn());
  const warning = jest.spyOn(console, "warn").mockImplementation(() => {});
  try {
    w.write.mockRejectedValueOnce(new Error("storage unavailable"));
    w.send([item]);
    w.send([item]);
    await w.flush();
    expect(w.write).toHaveBeenCalledTimes(2);
    expect(w.write.mock.calls[1]).toEqual(w.write.mock.calls[0]);
  } finally {
    warning.mockRestore();
  }
});

test("disabling during a slow startup wins over stale settings and does not replay", async () => {
  let finish;
  const read = new Promise(resolve => { finish = resolve; });
  const post = jest.fn(async () => ({ status: 200, text: async () => '{"status":"sent"}' }));
  const w = start({}, post, () => read);
  w.send([item]);
  await Promise.resolve();
  w.configure({ enabled: false, fireToken: "test" });
  finish({ settings: { enabled: true, fireToken: "test" } });
  await w.flush();
  w.send([item, next]);
  await w.flush();
  expect(post).not.toHaveBeenCalled();
  w.configure({ enabled: true, fireToken: "test" });
  w.send([item, next, { ...next, event_question_id: 3, date_published: "2026-11-14T10:00:02Z" }]);
  await w.flush();
  expect(post).toHaveBeenCalledTimes(1);
});
