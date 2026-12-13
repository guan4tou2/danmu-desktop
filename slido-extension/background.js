// Service worker: glue between the Slido tabs, chrome.storage and the
// danmu server. All decisions (what counts as a question, what is new,
// pacing, outcome mapping) live in core.js so they can be tested offline.
import "./core.js";

const Core = globalThis.SlidoDanmuCore;

const HEARTBEAT_MS = 30_000;

let settings;
let bridge = null;
let lastHeartbeatAt = 0;
let lastReportedState = "";

function bridgeOptions() {
  return {
    minIntervalMs: settings.minIntervalMs,
    includeAuthor: settings.includeAuthor,
    tokenSet: !!settings.fireToken,
    active: settings.enabled,
  };
}

async function loadSettings() {
  if (!settings) {
    const stored = await chrome.storage.local.get(["settings"]);
    // An onChanged notification during the read has the newer value.
    settings ??= Core.normalizeSettings(stored.settings || {});
  }
}

function serverBase() {
  return settings.serverUrl.replace(/\/+$/, "");
}

function headers() {
  const h = { "Content-Type": "application/json", "X-Fire-Source": Core.SOURCE };
  if (settings.fireToken) h["X-Fire-Token"] = settings.fireToken;
  return h;
}

// Reads the *current* settings on every call, so changing the server URL
// or token never needs a new bridge (which would lose its queue).
async function postFire(payload) {
  const resp = await fetch(serverBase() + "/fire", {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(payload),
  });
  const body = await resp.text().catch(() => "");
  return { status: resp.status, body: body.slice(0, 300) };
}

// chrome.storage.session survives service-worker restarts (MV3 kills idle
// workers after ~30 s); without it a restart would forget which questions
// were already handled and each event's start point (armedAt).
async function getBridge() {
  if (bridge) return bridge;
  await loadSettings();
  const s = await chrome.storage.session.get(["handled", "tabs"]);
  bridge = Core.createBridge({
    post: postFire,
    ...bridgeOptions(),
    handled: s.handled && typeof s.handled === "object" ? s.handled : {},
    tabs: s.tabs && typeof s.tabs === "object" ? s.tabs : {},
  });
  return bridge;
}

let saved = { handled: 0, tabs: 0 };
async function persist(b) {
  // Called through serial(). A failed write leaves the revisions dirty
  // and a concurrent send finishing during set() is saved on the next pass.
  const current = b.revisions();
  if (current.handled === saved.handled && current.tabs === saved.tabs) return;
  const changed = {};
  if (current.handled !== saved.handled) changed.handled = b.handled();
  if (current.tabs !== saved.tabs) changed.tabs = b.tabs();
  await chrome.storage.session.set(changed);
  saved = current;
}

async function heartbeat(force) {
  if (!bridge || !settings.fireToken || settings.enabled === false) return;
  const snap = bridge.snapshot();
  const due = Date.now() - lastHeartbeatAt >= HEARTBEAT_MS;
  if (!force && !due && snap.state === lastReportedState) return;
  lastHeartbeatAt = Date.now();
  lastReportedState = snap.state;
  try {
    const resp = await fetch(serverBase() + "/integrations/slido/status", {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(snap),
    });
    if (resp.status === 401) bridge.noteError("token_invalid");
  } catch (err) {
    console.warn("[slido-danmu] status report failed", err);
  }
}

// Messages are handled one at a time: a page's "opened" mark must land
// before that page's first question list is used as its baseline.
let chain = Promise.resolve();
function serial(fn) {
  chain = chain.then(fn, fn);
  return chain;
}

// A burst can generate hundreds of updates while the same queue drains.
// Keep one completion handler for that queue, independent of status I/O.
let watched = null;
function watchQueue(b) {
  const idle = b.idle();
  if (watched === idle) return;
  watched = idle;
  idle.then(() => serial(() => persist(b)))
    .then(() => heartbeat(false))
    .catch((err) => console.warn("[slido-danmu] queue update failed", err));
}

async function handleBody(msg, tabId) {
  const kind = Core.classifyUrl(msg.url);
  if (!kind) return;
  const b = await getBridge();
  // Ingested even while switched off: ids are learned, nothing is queued.
  const added = b.ingest(kind, String(msg.body || ""), String(tabId), msg.url, typeof msg.date === "string" ? msg.date : "");
  if (added) watchQueue(b);
  await persist(b);
  void heartbeat(false);
}

async function handlePageOpen(tabId) {
  const b = await getBridge();
  b.openPage(String(tabId));
  await persist(b);
  void heartbeat(true);
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.settings) return;
  settings = Core.normalizeSettings(changes.settings.newValue || {});
  if (!bridge) return;
  bridge.configure(bridgeOptions());
  // Switching off marks pending IDs as handled, even if no more events arrive.
  serial(() => persist(bridge)).catch((err) => console.warn("[slido-danmu] settings update failed", err));
});

// A closed tab's state would otherwise keep its last status (e.g. a
// feed_unrecognized) alive for the rest of the browser session.
if (chrome.tabs && chrome.tabs.onRemoved) {
  chrome.tabs.onRemoved.addListener((tabId) => {
    serial(async () => {
      const b = await getBridge();
      b.closeTab(String(tabId));
      await persist(b);
    }).catch(() => {});
  });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  const tabId = sender && sender.tab ? sender.tab.id : -1;
  if (msg && msg.type === "slido_body") {
    serial(() => handleBody(msg, tabId)).catch((err) => console.warn("[slido-danmu] handler error", err));
    sendResponse({ ok: true });
    return false;
  }
  if (msg && msg.type === "slido_page_open") {
    serial(() => handlePageOpen(tabId)).catch((err) => console.warn("[slido-danmu] page-open error", err));
    sendResponse({ ok: true });
    return false;
  }
  if (msg && msg.type === "slido_ping") {
    // The worker may have been restarted since the last event; rebuild the
    // bridge from session storage so the open tab keeps reporting.
    serial(getBridge)
      .then(() => heartbeat(false))
      .catch(() => {});
    sendResponse({ ok: true });
    return false;
  }
  if (msg && msg.type === "get_stats") {
    sendResponse({ ok: true, stats: bridge ? bridge.snapshot() : null });
    return false;
  }
  if (msg && msg.type === "test_connection") {
    loadSettings().then(async () => {
      if (!settings.fireToken) {
        sendResponse({ ok: false, error: "token_missing" });
        return;
      }
      try {
        const res = await postFire({ text: "Slido → Danmu connected ✓", fingerprint: "slido:test" });
        const verdict = Core.classifyFireResponse(res.status, res.body);
        sendResponse({ ok: verdict.outcome !== "failed" && verdict.outcome !== "blocked", ...verdict });
      } catch (err) {
        sendResponse({ ok: false, error: String(err.message || err) });
      }
    }).catch(() => sendResponse({ ok: false, error: "settings_unavailable" }));
    return true;
  }
  return false;
});
