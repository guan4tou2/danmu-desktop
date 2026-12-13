# Deployment Guide

For an event-day check after deployment, follow the [operator quick start](docs/wiki/Quick-Start.md) and [projection checklist](docs/wiki/Display.md). For a local source checkout, use the [development setup](CONTRIBUTING.md).

## Quick Start

The fastest and safest path is the interactive wizard. It picks defaults
that match your environment, generates a SECRET_KEY, and writes `.env`:

```bash
git clone https://github.com/guan4tou2/danmu-desktop.git
cd danmu-desktop
./setup.sh init               # wizard: mode, password, ports, desktop client
./setup.sh init --advanced    # + rate limits, logging, resource caps

# Wizard prints the exact start command. Typically:
docker compose --profile https up -d        # HTTPS self-signed (LAN / VPS) — recommended
docker compose --profile traefik up -d      # HTTPS + Let's Encrypt (public domain)
docker compose --profile http up -d         # local HTTP (dev only — no desktop client)
```

> **v5.0.0+:** the Electron desktop client connects via `wss://` only.
> `--profile http` no longer supports the desktop overlay. Use
> `--profile https` for any setup that includes the desktop client.

Additional wizard commands:

- `./setup.sh check` — validate an existing `.env` (flags missing
  `SECRET_KEY`, weak passwords, CORS + credentials conflicts, etc.)
- `./setup.sh gen-secret` — generate a SECRET_KEY and inject it into `.env`

### Skip the wizard (not recommended)

```bash
cp .env.example .env
./setup.sh gen-secret         # at minimum, generate SECRET_KEY
# Manually edit: ADMIN_PASSWORD, and any mode-specific vars below
docker compose --profile <http|https|traefik> up -d
```

The rest of this doc covers mode-specific details, data persistence,
backup/restore, and troubleshooting. For most deployments the wizard
output + `./setup.sh check` is enough.

---

## Decision Tree

```
Need only local/IP HTTP for dev, without Electron desktop client?
  └─ IP/localhost + HTTP dev only  (--profile http)

Need Desktop on a LAN or VPS IP, no domain?
  └─ IP + HTTPS self-signed  (--profile https)        ← default

Have a domain but do not want Let's Encrypt?
  └─ Domain + HTTPS self-signed  (--profile https)

Have a public domain pointed at this host?
  └─ Domain + HTTPS Let's Encrypt  (--profile traefik)

High traffic or multi-instance?
  └─ Yes → Add Redis  (--profile redis)
```

The desktop client is wss-only since v5.0.0; TLS must be terminated
somewhere — by a compose profile (`https` / `traefik`) or by your
existing reverse proxy.

---

## Modes

### IP + HTTPS Self-Signed Certificate (default)

Suitable for LAN access or a VPS without a domain. **Default since
v5.0.0** — the desktop client requires a TLS-terminating profile. A self-signed certificate is
auto-generated on first start (valid 365 days).

Set in `.env`:

```
SERVER_IP=1.2.3.4        # Optional: your public IP (included in cert SAN)
SERVER_DOMAIN=my.lan     # Optional: hostname (included in cert SAN)
```

`./setup.sh init` exposes this as two scenarios:
- `IP + HTTPS self-signed`: requires `SERVER_IP`, with an optional extra hostname.
- `Domain + HTTPS self-signed`: requires `SERVER_DOMAIN`, with an optional extra IP.

By default, nginx listens on **port 443** (HTTPS/WSS). The formal
desktop/viewer endpoint is `https://<host>` plus `wss://<host>/ws` on that
same listener. If 443 is unavailable in the self-signed `https` profile, set a
single custom `HTTPS_PORT`; desktop/viewer/admin still share that same port.

```bash
docker compose --profile https up -d
```

Or: `make docker-up-https`

Clients will see a browser warning about the self-signed cert. Add the cert to your
browser's trust store to suppress it. The cert is at `nginx/certs/fullchain.pem`.

**Port exposed in https profile:**
- `${HTTPS_PORT:-443}` → HTTPS/WSS (web admin / viewer / WebSocket `/ws`)

The Electron desktop client connects via `wss://<IP-or-host>/ws`, or
`wss://<IP-or-host>:<HTTPS_PORT>/ws` when you intentionally use a custom
self-signed HTTPS port.
The self-signed cert is auto-trusted in the client by `trusted-wss-hosts`
(registered when user types host:port into the Conn panel). No manual cert
pinning required.

### Domain + HTTPS Let's Encrypt (Traefik)

Requires a public domain pointed at this host. Traefik uses TLS-ALPN on port
443 for certificate issuance, so this mode does not support custom
`HTTPS_PORT`.

Set in `.env`:

```
DOMAIN=danmu.example.com
ACME_EMAIL=admin@example.com
```

```bash
mkdir -p traefik && touch traefik/acme.json && chmod 600 traefik/acme.json
docker compose --profile traefik up -d
```

Or: `make docker-up-traefik`

Traefik handles HTTP→HTTPS redirect automatically. WebSocket is available at
`wss://danmu.example.com/ws`.

---

## Add-ons

### Redis Rate Limiting

Enables distributed rate limiting across multiple server instances. Add
`--profile redis` to any mode:

```bash
docker compose --profile https --profile redis up -d
docker compose --profile traefik --profile redis up -d
```

Set in `.env`:

```
RATE_LIMIT_BACKEND=redis
REDIS_PASSWORD=your-redis-password    # change from default!
REDIS_URL=redis://:your-redis-password@redis:6379/0
```

Redis data is persisted in a Docker volume (`redis-data`).

### Development Mode

Mounts source code for hot-reload. Requires the `http` profile:

```bash
docker compose --profile http -f docker-compose.yml -f docker-compose.dev.yml up -d
```

Or: `make docker-up-dev`

### Desktop Client (Electron — wss-only since v5.0.0)

The Danmu Fire desktop client connects via the same HTTPS/web entrypoint as
admin/viewer: `wss://<host>/ws`, or `wss://<host>:<HTTPS_PORT>/ws` for a
custom self-signed HTTPS port.

1. Start the stack normally:

   ```bash
   docker compose --profile https up -d
   ```

2. Open the HTTPS/WSS port on the host:

   ```bash
   sudo ufw allow 443/tcp
   ```

3. Configure WS token auth (recommended for any public-facing deploy):

   - **Preferred: Admin UI.** Log in at `https://<host>/admin` or
     `https://<host>:<HTTPS_PORT>/admin` when using a custom self-signed port
     → **Security → Connection password**. For an existing deployment with
     authentication off, keep it off while preparing clients. If no password
     is configured, click **Regenerate**; this persists a token without
     enabling authentication. Click **Copy**, paste it into every desktop
     app's **WS Token** field and save the desktop settings. Only then enable
     **Require a password to connect a display** and click **Save**. State persists to
     `server/runtime/ws_auth.json` (bind-mounted, survives image upgrade).
     Changes apply to the next WS connection — no container restart, and
     existing overlay connections stay up. At a suitable time, reconnect each
     desktop and verify a test danmu. If it cannot authenticate, first check
     that the desktop password matches the saved server password. Rotating a
     token also preserves the authentication toggle and requires updating
     each desktop for its next connection. Keep tokens out of public URLs,
     screenshots, logs, and shared configuration exports.
   - **Fresh installs** (no `server/runtime/ws_auth.json` yet, and
     `WS_REQUIRE_TOKEN` / `WS_AUTH_TOKEN` unset or blank — blank is what
     `docker-compose.yml` passes when `.env` leaves them empty) boot with
     `require_token=true` + a random token already generated, so `/ws` is
     not publicly open-access by default. Go to the admin UI to copy it
     into the Electron client. If the runtime directory is not writable
     (see Troubleshooting), the token could not survive a restart, so the
     server starts with authentication off and logs a warning instead.
   - **Opting out on first boot:** set `WS_REQUIRE_TOKEN=false`
     in `.env` before first boot. Explicit env values are respected and
     never silently flipped on by the secure-by-default seeding.
   - **Existing deployments:** once `server/runtime/ws_auth.json` exists,
     that saved state is authoritative. Updates and restarts do not enable
     authentication automatically; changing the environment variables does
     not override it. A state file that exists but cannot be read is not
     treated as a fresh install either: it is left untouched, a copy is kept
     as `ws_auth.json.corrupt-<UTC time>`, and authentication follows the
     environment (off when unset) in memory only — the log says
     `CONNECTION AUTHENTICATION IS OFF` — until you save the setting in
     Admin → Security, which writes a new file. Manage the setting in Admin → Security. If authentication
     remains off, anyone who can reach `/ws` can connect a display and receive
     danmu; this does not grant admin access.

4. In the Danmu Fire app, enter the server host, then paste the admin-issued
   token into the **WS Token** field. The first connection registers the host
   with `trusted-wss-hosts` so the self-signed cert is auto-accepted for that
   exact host only (no global `ignore-certificate-errors`). The admin panel
   uses the same origin at `https://<host>/admin`.

> **Why wss-only:** plain `ws://` over the public internet leaks danmu
> content (text, nicknames, fingerprints) and exfiltrates the WS token
> on the handshake. TLS encrypts both. The desktop client used to have
> a "Use WSS" checkbox; it was removed in v5.0.0 since every supported
> deployment terminates TLS.

### External Reverse Proxy (Caddy / nginx / Cloudflare Tunnel)

If your VPS already runs a reverse proxy that terminates TLS, run the
server container alone — no compose profile needed:

```bash
docker compose up -d server          # just the app, no nginx/traefik sidecar
```

Or: `make docker-up-server`

The public listener remains port `443`. Keep the app container private behind
your reverse proxy; normal HTTP and WebSocket upgrade requests both forward to
the same private upstream. Do not publish the app container as a public port.

Set in `.env`:

```
TRUST_X_FORWARDED_FOR=true   # required — so rate limiting sees real client IPs
TRUSTED_HOSTS=localhost,127.0.0.1,danmu.example.com   # include your public domain
SESSION_COOKIE_SECURE=true
```

If Caddy runs outside the danmu compose stack, connect it to the danmu
network so it can reach the private app container:

```bash
docker network connect danmu-desktop_default caddy
```

Use your proxy's Docker service-discovery target for the private app
container. The public side still stays `https://<host>` and
`wss://<host>/ws` on port `443`.

### Local Plain HTTP (dev only — no desktop client)

```bash
docker compose --profile http up -d
```

Or with make:

```bash
make docker-up
```

Plain HTTP mode is for backend development only. **The Electron desktop client
will not connect — wss-only since v5.0.0.** Formal deployments should use the
HTTPS/WSS entrypoint on port `443`.

---

## Data persistence

Runtime state files that MUST survive container recreate. All are bind-mounted
to the host by the default `docker-compose.yml`:

| Host path | In-container path | Content |
|---|---|---|
| `./server/runtime/filter_rules.json` | `/app/server/runtime/filter_rules.json` | Blacklist + filter rules |
| `./server/runtime/settings.json` | `/app/server/runtime/settings.json` | Admin UI setting state (color / speed / etc.) |
| `./server/runtime/webhooks.json` | `/app/server/runtime/webhooks.json` | Registered webhooks |
| `./server/runtime/plugins_state.json` | `/app/server/runtime/plugins_state.json` | Enabled/disabled plugins |
| `./server/runtime/ws_auth.json` | `/app/server/runtime/ws_auth.json` | WS token auth state (chmod 0o600, v4.8.0+) |
| `./server/runtime/admin_password.hash` | `/app/server/runtime/admin_password.hash` | Changed admin password, bcrypt hash (chmod 0o600) |
| `./server/user_plugins/` | `/app/server/user_plugins/` | Custom user plugins (upload from the admin UI, or drop `.py` files here) |
| `./server/user_fonts/` | `/app/server/user_fonts/` | Uploaded user fonts |
| `./server/static/` | `/app/server/static/` | Uploaded stickers / emojis (plus bundled assets) |
| `./server/logs/` | `/app/server/logs/` | Server logs (optional for backup) |

**Bundled example plugins** (`server/plugins/example_*.py`) are NOT mounted —
they live inside the image so upstream fixes arrive with each image upgrade.
Put custom plugins in `server/user_plugins/` instead.

**Legacy migration:** Upgrading from v4.6.2 or earlier? On first run, the plugin
manager detects `server/plugins/plugins_state.json` and copies it to the new
`server/runtime/plugins_state.json` automatically — no manual action needed.

The paths for filter / settings / webhooks are redirected into `./server/runtime/`
via `FILTER_RULES_FILE`, `SETTINGS_FILE`, `WEBHOOKS_PATH` env vars in compose.
This keeps all new state in one dir for easy backup.

Admin password changes take priority over `ADMIN_PASSWORD_HASHED` and
`ADMIN_PASSWORD` and are saved atomically in `runtime/admin_password.hash`.
Standalone deployments can override its path with `ADMIN_PASSWORD_HASH_FILE`;
keep that path on persistent storage. Remembered admin logins last 30 days
from sign-in and are revoked when the password changes. Leave the sign-in
checkbox unchecked on shared devices to use a browser-session cookie.

**Password migration:** if `server/.admin_password.hash` from an older install
still exists when the server starts, it is copied into the new runtime
location automatically. Before replacing an older Docker container, copy
its `/app/server/.admin_password.hash`, if present, into the host's
`server/runtime/admin_password.hash` with mode `0600` and ownership matching
UID `1000`; preserve any existing runtime hash instead of overwriting it.
The old file belongs to the container layer and cannot be recovered by the
new container after replacement. Include the runtime hash in host backups;
the admin UI's settings export does not include password credentials.

## Backup & restore

The user-generated bind-mounted paths in the table above are the source of
truth. `server/logs/` is bind-mounted for operational access but can be
omitted from backups unless you need audit / debug history.

### Backup from the admin UI

Admin → Backup downloads the runtime settings, effects and plugins. By
default it leaves out the connection credentials: the /fire integration
token, the display WebSocket token, and each webhook's secret and URL.
Restoring such a backup keeps the credentials the target server already
has; webhooks the target server does not have are not restored. Tick
"Include connection passwords and tokens" when moving a whole site, and
store that file like a password. The admin password is never included.
The webhook list is always stored in the backup as `runtime/webhooks.json`
and restored to the file `WEBHOOKS_PATH` points at on the restoring server.

**Restart after restoring.** The three connection credentials — the /fire
token, the display WebSocket token and the webhook list — and the block rules
take effect the moment they are restored: each service swaps the new state in
as it writes the file, under its own lock. Every other restored file is read
into memory when the server starts (settings, the session state, the display
layer, widgets, theme overrides, plugin state, rate-limit rules, the
uploaded-image index), so the running server keeps serving the old copy until
you restart it. After restoring anything other than those four, restart the
server (`docker compose restart server`, or your process manager). The restore
result says so (`restart_required`, shown in the admin page and recorded in
the audit log). Until the restart, changing one of those settings in the admin
page writes the pre-restore copy back over the restored file. Restart before
opening a session, too: block rules that last "until the session ends" belong
to the session recorded in the backup, and a session opened before the restart
is a different one, so those rules are not loaded after it.

### Backup (scripts/backup.sh)

```bash
./scripts/backup.sh                        # writes danmu-backup-YYYY-MM-DD.tar.gz
./scripts/backup.sh /path/to/output.tgz    # custom filename
./scripts/backup.sh --include-env          # also include .env (or BACKUP_INCLUDE_ENV=1)
BACKUP_SKIP_STATIC=1 ./scripts/backup.sh   # skip bundled static assets
```

Snapshots: `server/runtime/`, `server/user_plugins/`, `server/user_fonts/`
and `server/static/`. `.env` is only included with `--include-env` (or
`BACKUP_INCLUDE_ENV=1`), because it holds `SECRET_KEY` and possibly the
plain-text admin password; keep a copy of it some other way.

The archive is not encrypted and is written with mode `0600`. Even without
`.env` it contains the admin password hash and the connection tokens, so
anyone who has the file effectively has admin access: store it like the
admin password and do not hand it out as a "settings template".

The output must be a file path, not a directory. The archive is written to
a temporary file next to it and moved into place when complete; an output
inside one of the snapshotted directories is left out of the archive.


### Restore

Reuse the same `--profile` (and any `-f` override files) you used to start
this deployment, or the restore will bring up the wrong stack:

```bash
# Match the profile used at deploy time (http/https/traefik, optionally redis).
COMPOSE_ARGS="--profile https"

docker compose $COMPOSE_ARGS down
tar -xzf danmu-backup-2026-04-20.tar.gz
docker compose $COMPOSE_ARGS up -d
```

### Upgrade (pull new image, keep data)

```bash
COMPOSE_ARGS="--profile https"   # same as deploy time

docker compose $COMPOSE_ARGS pull             # fetch new image
docker compose $COMPOSE_ARGS down
docker compose $COMPOSE_ARGS up -d            # recreate, runtime data survives
```

Because runtime state is bind-mounted on the host, `docker compose up --force-recreate`
will NOT delete your filter rules / webhooks / settings.

For the VPS wrapper, use `DANMU_VPS_HOST=oracle-e2 ./scripts/deploy-vps.sh --verify`.
The remote checkout explicitly uses `umask 022` so newly checked-out public
assets remain readable by the container user, even when the SSH shell starts
with `umask 077`. It does not change existing `.env` or runtime file permissions.
Verification requires both a healthy server and nonempty HTTP 200 responses
for `admin.bundle.js`, `style.css`, `tokens.css`, `viewer-base.css`, and
`overlay-render-confirmation.js` through the server inside the container,
using its configured user. A health response alone does not confirm that
bind-mounted public assets can be served; a failed asset check exits nonzero.

### Moving between machines

Copy `.env` + the bind-mounted directories listed above to the new host,
then `docker compose $COMPOSE_ARGS up -d` with the same profile + override
files used by that deployment. No database migration needed.

---

## Security Checklist

Before exposing to the internet:

- [ ] `ADMIN_PASSWORD` — set a strong unique password (not `changeme`)
- [ ] `SECRET_KEY` — set a random 32+ char secret (never leave blank in production)
- [ ] `ENV=production` — enables stricter session/HSTS defaults
- [ ] `SESSION_COOKIE_SECURE=true` — required when serving over HTTPS
- [ ] `TRUSTED_HOSTS` — set to your domain/IP, not just `localhost`
- [ ] `REDIS_PASSWORD` — change from default if using Redis
- [ ] **WS token auth on `/ws`** — Admin → **Security → Connection password**.
  For a disabled existing deployment, copy the token into every desktop's
  **WS Token** setting first, then enable authentication and save in Admin.
  Reconnect each desktop and verify a test danmu. Fresh installs without
  explicit WS environment settings are secure by default since v4.8.0;
  verify the persisted runtime setting on every existing deployment.
- [ ] `ALLOW_PLUGIN_UPLOAD` — blank means on; set `false` if the admin login
  is shared with people who should not be able to install code on this server

Run `./setup.sh check` to validate your `.env` against these rules.

---

## Environment Variable Reference

See `.env.example` for the full annotated list of available variables.

Key variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `ADMIN_PASSWORD` | — | Required. Plain-text admin password |
| `ADMIN_PASSWORD_HASHED` | — | Bcrypt hash (preferred for production) |
| `SECRET_KEY` | auto | Flask secret key. Must be set explicitly in production |
| `ENV` | `production` | `production` enables stricter security checks |
| `DOMAIN` | — | Required for Traefik mode |
| `ACME_EMAIL` | — | Required for Traefik mode |
| `SERVER_IP` | — | VPS public IP for self-signed cert SAN |
| `SERVER_DOMAIN` | — | Hostname for self-signed cert SAN |
| `TRUSTED_HOSTS` | `localhost,127.0.0.1` | Comma-separated hostnames the server accepts. Add your public domain when behind a reverse proxy |
| `TRUST_X_FORWARDED_FOR` | `false` | Set `true` ONLY when behind a trusted reverse proxy (Caddy/nginx/Traefik). Enables `ProxyFix` so rate limiting uses real client IPs. **Security risk if `true` without a proxy — clients can spoof IPs** |
| `SESSION_COOKIE_SECURE` | — | Must be `true` in production (HTTPS). Server refuses to start in production without it |
| `REDIS_PASSWORD` | `changeme` | Redis auth password |
| `WS_REQUIRE_TOKEN` | see note | **First-boot seed only since v4.8.0.** After first boot, authoritative state lives in `server/runtime/ws_auth.json` and is controlled from the admin UI. If this env var and `WS_AUTH_TOKEN` are unset or blank on a fresh install, the server seeds secure-on with a generated token. Explicit `false` is respected and never flipped back on. |
| `WS_AUTH_TOKEN` | — | Same as above — first-boot seed only. The admin UI is authoritative after the runtime file exists. |
| `ALLOW_PLUGIN_UPLOAD` | on | Whether the admin UI may write Python plugins onto the server: plugin upload, and the plugin files inside a backup restore. Plugins run inside the server process with its permissions, so whoever can log in as admin can run code on the server; set `false` when that login is shared or handed to someone else. Blank means the default. Plugins already in `server/user_plugins/` keep loading and can still be enabled, disabled, reloaded and uninstalled. To install one while it is off, copy the `.py` file into `server/user_plugins/` on the host and press Reload on the admin plugins page. |

---

## Troubleshooting

**Port already in use**
```bash
docker compose down
```

**Certificate not trusted**
Add `nginx/certs/fullchain.pem` to your browser or OS trust store.

**Traefik not issuing certificate**
- Ensure port 443 is publicly accessible
- Check `DOMAIN` and `ACME_EMAIL` are set correctly
- Check `traefik/acme.json` has permissions `600`
- Check Traefik logs: `docker logs danmu-traefik`

**Redis connection refused**
- Ensure `--profile redis` is included in your compose command
- Check `REDIS_URL` matches `REDIS_PASSWORD` in `.env`

**Server not starting**
```bash
docker compose logs server
```

**`Permission denied` writing `runtime/ws_auth.json` (or other runtime files)**

The container runs as UID `1000` (`appuser`). If the host's `server/runtime/`
or `server/user_plugins/` is owned by a different UID, the bind-mounted dir
overrides the image ownership and the container can't write. Common on
Oracle Cloud images where the default human user is UID `1001`, not `1000`.

Symptom: log lines like
```text
ERROR | ... | Failed to write /app/server/runtime/ws_auth.json: [Errno 13] Permission denied
```
or (v4.8.2+)
```text
WARNING | ... | Cannot persist ... State will live in memory for this process only
```

Fix (run on host, from the repo root):
```bash
sudo chown -R 1000:1000 server/runtime server/user_plugins
docker compose --profile https up -d --force-recreate server
```

v4.8.2+ `setup.sh init` detects this at install time and prints the chown
command when `id -u` ≠ 1000.

**Nginx config change not taking effect after `git pull`**

Docker bind-mounts a *file* (e.g. `nginx/nginx-https.conf`) by inode. `git pull`
replaces the file on disk with a new inode, so the running container still reads
the old content even after `nginx -s reload` or `docker compose restart`.

Fix: recreate the container after any `git pull` that touches an nginx config:

```bash
git pull origin <branch>
docker compose stop reverse-proxy-https
docker compose up -d reverse-proxy-https
```

`up -d` (not `restart`) forces Docker to re-open the bind-mount path, picking up
the new inode. Runtime state (certs, logs) is unaffected.

**SSL certificate auto-generation fails (`openssl: not found`)**

The nginx entrypoint runs `apk add openssl` inside the container to generate a
self-signed cert. If Alpine's package registry is unreachable (e.g. no outbound
internet from the VPS), the container exits with
`[danmu] ERROR: Failed to generate certificate.`

Workaround — generate the cert on the host first, then start the container:

```bash
openssl req -x509 -nodes -newkey rsa:2048 \
  -keyout nginx/certs/privkey.pem \
  -out nginx/certs/fullchain.pem \
  -days 365 -subj "/CN=${SERVER_IP:-localhost}" \
  -addext "subjectAltName=IP:${SERVER_IP:-127.0.0.1},IP:127.0.0.1,DNS:localhost"
docker compose --profile https up -d
```

The entrypoint skips generation when `fullchain.pem` + `privkey.pem` already exist.

**Cloud firewall blocking the HTTPS/WSS port (Oracle Cloud / AWS / GCP)**

Host-level `iptables` usually allows only 22/443 by default on cloud
images; docker publishing a port opens the host socket but NOT the cloud
ingress. Both must allow inbound.

- **Host iptables** (Ubuntu/Oracle images, default HTTPS profile):
  ```bash
  sudo iptables -I INPUT 10 -p tcp --dport 443 -j ACCEPT
  sudo netfilter-persistent save
  ```
- **Cloud security list / NSG**: add TCP ingress for the web/HTTPS port from `0.0.0.0/0`
  via your cloud provider's console, CLI, or terraform.

Symptom: external `curl https://YOUR_IP/health` times out (not refused). If
cloud ingress is the cause, even a `dev laptop → VPS` test fails.
