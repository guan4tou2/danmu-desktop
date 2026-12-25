// Track WSS hosts the user has configured via the connection panel.
// main.js's `certificate-error` handler consults this set to decide
// whether to accept self-signed certs for those hosts only — not
// globally.
//
// v5.0.0+: with public VPS deployment we recommend wss:// + token. The
// nginx reverse-proxy uses a self-signed cert by default (until the
// user configures a Let's Encrypt cert via DOMAIN env). Electron's
// default behaviour is to reject self-signed; we narrow the bypass to
// `host:port` pairs the user has explicitly typed in.

const _hosts = new Set();

// 主機名稱不分大小寫：`Example.com` 與 `example.com` 是同一個信任項目。
function _key(host, port) {
  return `${host.trim().toLowerCase()}:${Number(port)}`;
}

function add(host, port) {
  if (typeof host !== "string" || !host.trim()) return;
  const p = Number(port);
  if (!Number.isInteger(p) || p < 1 || p > 65535) return;
  _hosts.add(_key(host, p));
}

function has(host, port) {
  if (typeof host !== "string") return false;
  return _hosts.has(_key(host, port));
}

// Remove a single host:port entry. Used by `conn:test` to revert temporary
// trust extension when the test was negative — keeps the set scoped to the
// currently active configuration.
function remove(host, port) {
  if (typeof host !== "string") return;
  _hosts.delete(_key(host, port));
}

function clear() {
  _hosts.clear();
}

function snapshot() {
  return Array.from(_hosts);
}

module.exports = { add, remove, has, clear, snapshot };
