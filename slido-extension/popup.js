const { normalizeSettings } = globalThis.SlidoDanmuCore;

const ERROR_TEXT = {
  settings_unavailable: "Could not read settings. Reopen the extension.",
  token_missing: "Fire token required",
  token_invalid: "Fire token rejected",
  captcha_required: "Captcha required (set a fire token)",
  rate_limited: "Rate-limited by the danmu server",
  screen_full: "Screen full",
  no_overlay: "No overlay connected",
  rejected: "Rejected by the danmu server",
  feed_unrecognized: "Slido format not recognized",
  tracking_full: "Too many questions in this event to track; forwarding stopped",
  server_unreachable: "Danmu server unreachable",
};

const $ = (id) => document.getElementById(id);
const statusEl = $("status");
let revision = 0;

function setStatus(msg, kind) {
  statusEl.textContent = msg;
  statusEl.className = "status" + (kind ? " " + kind : "");
}

async function load() {
  const current = revision;
  const stored = await chrome.storage.local.get(["settings"]);
  if (revision !== current) return;
  const s = normalizeSettings(stored.settings || {});
  $("enabled").checked = !!s.enabled;
  $("serverUrl").value = s.serverUrl;
  $("fireToken").value = s.fireToken || "";
  $("includeAuthor").checked = !!s.includeAuthor;
  $("minIntervalMs").value = s.minIntervalMs;

  setStatus(stored.settings ? "Settings loaded." : "Ready to configure.");
  try {
    const res = await chrome.runtime.sendMessage({ type: "get_stats" });
    if (revision === current && res?.ok && res.stats) {
      const { sent, queued, held, blocked, failed, dropped, error } = res.stats;
      const skipped = res.stats.late_skipped || 0;
      const counts = `Sent ${sent} · Queued ${queued} · Held ${held} · Blocked ${blocked}\nFailed ${failed} · Dropped ${dropped} · Skipped ${skipped}`;
      setStatus(error ? `${ERROR_TEXT[error] || error}\n${counts}` : counts, error ? "err" : "");
    }
  } catch {
    // Service worker might be asleep; no stats yet.
  }
}

async function save() {
  const current = ++revision;
  $("test").disabled = true;
  const settings = normalizeSettings({
    enabled: $("enabled").checked,
    serverUrl: $("serverUrl").value,
    fireToken: $("fireToken").value,
    includeAuthor: $("includeAuthor").checked,
    minIntervalMs: $("minIntervalMs").value,
  });
  await chrome.storage.local.set({ settings });
  if (revision !== current) return;
  $("minIntervalMs").value = settings.minIntervalMs;
  $("test").disabled = false;
  setStatus("Saved.", "ok");
}

async function testFire() {
  const current = ++revision;
  const btn = $("test");
  btn.disabled = true;
  setStatus("Sending…");
  try {
    const res = await chrome.runtime.sendMessage({ type: "test_connection" });
    if (revision !== current) return;
    if (res?.outcome === "queued") {
      setStatus(res.standby
        ? "Test queued. Switch the display from standby to live to show it."
        : "Test queued until space opens on the display.");
    } else if (res?.outcome === "held") {
      setStatus("Test awaiting approval in the moderation queue.");
    } else if (res?.outcome === "blocked") {
      setStatus("The server blocked this test message.", "err");
    } else if (res?.ok) {
      setStatus("Test forwarded. Check the overlay for the message.", "ok");
    } else {
      setStatus(`Failed: ${ERROR_TEXT[res?.error] || res?.error || "unknown error"}`, "err");
    }
  } catch (err) {
    if (revision === current) setStatus(`Failed: ${err.message || err}`, "err");
  } finally {
    if (revision === current) btn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  load().catch(() => setStatus("Could not load settings. Reopen the extension.", "err"));
  document.addEventListener("input", () => {
    revision++;
    $("test").disabled = true;
    setStatus("Save your changes before sending a test message.");
  });
  $("settings").addEventListener("submit", async (event) => {
    event.preventDefault();
    $("save").disabled = true;
    try {
      await save();
    } catch {
      setStatus("Could not save settings. Try again.", "err");
    } finally {
      $("save").disabled = false;
    }
  });
  $("test").addEventListener("click", testFire);
});
