# Architecture / 專案架構

> Working tree reviewed 2026-12-13. See [release history](../CHANGELOG.md) for shipped versions.
> Scope: where things live and how a message travels. For the feature
> inventory see [FEATURES.md](FEATURES.md); for deployment see
> [../DEPLOYMENT.md](../DEPLOYMENT.md).

## The three parts

| Part | Directory | What it is |
|---|---|---|
| Server | [`server/`](../server/) | Flask app. Serves the viewer page, the admin panel, the `/overlay` browser source, the `POST /fire` API and the `/ws` WebSocket, all from one origin. |
| Desktop client | [`danmu-desktop/`](../danmu-desktop/) | Electron app. A control window plus a transparent, click-through overlay window that connects to `/ws` and draws danmu over whatever is on screen. |
| Slido bridge | [`slido-extension/`](../slido-extension/) | Chrome MV3 extension. Forwards new questions from a Slido event page the host has open to `POST /fire`. |

Shared design tokens and effect helpers live in [shared/](../shared/). Browser and desktop displays share [message rendering and removal](../server/static/js/overlay-message.js), [layout and motion](../server/static/js/overlay-layout.js) and [render confirmation](../server/static/js/overlay-render-confirmation.js). The browser loads these scripts directly. Webpack includes those same files in the desktop projection window. See the [display development guide](DEVELOPMENT.md) for build and test commands.

## Process model and scaling

[The server entry point](../server/app.py) runs Flask on gevent. A single application process owns the live session, WebSocket connections, broadcast queue, on-screen reservations and receipt tracking. Keep one process per independent event unless these owners can coordinate. The optional Redis rate limiter shares counters only. If one process accepts a message while the projector is connected to another, their local queues cannot deliver it across processes.

For a larger event, measure request latency, WebSocket delivery, queue depth and render receipts separately with a representative number of senders and displays. The [local measurements](perf/2026-12-13-display.md#單機傳送測試) cover a short burst on loopback. Capacity planning also needs a sustained trial on the target hardware and network.

If multiple processes become necessary, first define who owns a session and how displays receive ordered events and return receipts. Validate reconnects, duplicate suppression and recovery before adding workers. If profiling instead identifies a CPU bottleneck, benchmark the affected operation independently before migrating a service.

## Repository layout

```
.
├── server/                  Flask backend + web front ends
│   ├── app.py               create_app(): config, security headers, blueprints, /ws
│   ├── config.py            every env var and its default; APP_VERSION
│   ├── routes/
│   │   ├── main.py          pages: viewer (/), /overlay, static helpers
│   │   ├── api.py           public API: /fire, /get_settings, polls, fonts
│   │   ├── health.py        health checks
│   │   └── admin/           admin API — a package, one module per domain
│   ├── services/            business logic, one module per concern (filtering,
│   │                        polls, history, bans, rate limits, backup, …)
│   ├── managers/            in-process singletons: viewer settings, WS connections
│   ├── ws/flask_ws.py       the /ws endpoint and its broadcast loop
│   ├── templates/           Jinja pages (viewer, admin, overlay)
│   ├── static/
│   │   ├── js/              viewer (main.js …) and admin (admin-*.js) scripts
│   │   ├── css/             style.css (admin), viewer-v2.css, tailwind.css
│   │   └── locales/         en / zh / ja / ko source strings
│   ├── effects/             built-in .dme effects (hot-reloaded)
│   ├── themes/              built-in danmu themes (YAML)
│   ├── plugins/             example server plugins
│   ├── user_plugins/        plugins uploaded from the admin panel
│   ├── user_fonts/          fonts uploaded from the admin panel
│   ├── runtime/             everything the admin panel saves (git-ignored)
│   ├── scripts/             front-end build scripts (i18n, admin bundle, viewer CSS)
│   ├── tests/               pytest
│   └── tests-js/            jest (admin and viewer scripts)
├── danmu-desktop/           Electron client
│   ├── main.js, main-modules/      main process
│   ├── renderer.js, renderer-modules/   control window
│   ├── child.html, overlay-entry.js     overlay window
│   ├── locales/             en / zh / ja / ko source strings
│   ├── tests/, e2e/         jest; Playwright (Electron)
│   └── webpack.config.js    builds dist/*.bundle.js
├── slido-extension/         Chrome extension (Slido → /fire)
├── shared/                  tokens.css, danmu-effects.js, particle-bg.js
├── scripts/                 repo tooling: CSS token lint, version bump, backup, deploy
├── nginx/, traefik/         reverse-proxy configs for the compose profiles
├── docs/                    this folder — see README.md for the index
├── img/                     README screenshots
├── docker-compose.yml       profiles: http, https, traefik, redis
├── setup.sh                 interactive setup: init, check, gen-secret
└── Makefile                 `make help` lists every target
```

### Find the implementation for an operator task

| Task | Entry point | Follow the action |
|---|---|---|
| Compose and send | [Viewer template](../server/templates/index.html) | [Send button, polling and draft state](../server/static/js/main.js) → [public API](../server/routes/api.py) |
| Moderate held messages | [Moderation queue UI](../server/static/js/admin-modqueue.js) | [Admin routes](../server/routes/admin/modqueue.py) → [queue decisions](../server/services/mod_queue.py) → [message forwarding](../server/services/messaging.py) |
| Connect a projector | [Desktop control window](../danmu-desktop/index.html) | [Connection controls](../danmu-desktop/renderer-modules/ws-manager.js) → [projection window](../danmu-desktop/child.html) and its [WebSocket client](../danmu-desktop/renderer-modules/overlay-ws.js) |
| Trace a delivery | [Server-side delivery tracker](../server/services/delivery_tracking.py) | Compare the message's recorded status with the display acknowledgement. See [event-day workflows](product/user-flows.md) for the operator-facing checks. |

## How a message travels

```
viewer page ──POST /fire──▶ server ──/ws──▶ desktop overlay / OBS browser source
Slido bridge ─POST /fire──▶   │
webhook ──────────────────▶   └──▶ admin live feed, history
```

`POST /fire` ([`server/routes/api.py`](../server/routes/api.py)) runs these
checks in order; the first one that fails ends the request:

1. No display connected → `503`. Nothing else runs.
2. IP deny list and request size limit.
3. Fire Token, if the request carries one. A wrong token is refused (`401`);
   a valid one marks the sender as an integration and skips steps 4 and 5's
   public limits in favour of a separate, higher ceiling.
4. Captcha, when configured.
5. Rate limits — per IP, per device fingerprint, and an optional global cap
   ([`services/security.py`](../server/services/security.py)).
6. Bans by fingerprint or IP ([`services/moderation_bans.py`](../server/services/moderation_bans.py)).
7. Block rules — keyword, regex (with a per-message time limit), frequency and
   device rules; a hit is rejected, rewritten, or held for review. While a poll
   is open, a message that is exactly an option key skips this step.
8. External image policy for messages that carry an image URL.
9. Plugins (`on_fire`) may change or drop the message.
10. Poll votes: that option-key message is counted as a vote.
11. [Messaging](../server/services/messaging.py) holds messages in the [standby queue](../server/services/broadcast.py) while the display is paused. Live messages go through the [on-screen limiter](../server/services/onscreen_limiter.py). Each active slot has one entry in a deadline heap. A single worker expires reservations and drains the FIFO queue. Transport calls run outside the lock. The overflow queue holds up to 50 messages for up to 60 seconds.
12. The [WebSocket queue](../server/services/ws_queue.py) wakes the broadcaster on an empty-to-nonempty transition. The [broadcast loop](../server/ws/flask_ws.py) serializes the payload once and passes it to per-connection outboxes. A 500 ms maintenance pass handles state changes and pending receipts.
13. Each display measures the message plus its nickname and reserves a position. Local spacing may delay the entrance. The server estimates slot usage from the configured animation duration and does not observe that local delay.
14. The display checks for two visible observations before sending `render_ack`. [Delivery tracking](../server/services/delivery_tracking.py) accepts the first valid receipt for a forwarded message within 30 seconds. A rendered status identifies a client report. Only the operator can verify the final projector or stream.

[History](../server/services/history.py) merges status updates by message ID on restart. The default read window contains up to 10,000 records. The [admin live feed](../server/services/live_feed_buffer.py) has a separate 200-entry buffer and a sequence cursor.

## Where state lives

- **Environment variables** ([`server/config.py`](../server/config.py),
  [`.env.example`](../.env.example)) set the defaults at startup.
- **`server/runtime/`** holds everything saved from the admin panel: viewer
  settings (`settings.json`), block rules, bans, display settings, on-screen
  limit, request rate limits, sessions, history, audit log, webhooks, API
  tokens, WS auth. New
  admin-editable JSON state goes through
  [`services/json_state.py`](../server/services/json_state.py).
- **In memory only**: scheduled jobs, rate-limit counters and the
  blocked-request history (counters move to Redis with
  `RATE_LIMIT_BACKEND=redis`).

Request rate limits follow one rule
([`services/rate_limits.py`](../server/services/rate_limits.py)): the value
saved in the admin panel (`runtime/rate_limits.json`) wins, then the
environment variable, then the built-in default. "Reset all" in the admin
panel deletes the saved values. Saving and resetting both report `persisted`:
when the file cannot be written the change still applies to the running
server, but what is on disk — and so what a restart brings back — is unchanged.

## Admin panel

One page ([`server/templates/admin.html`](../server/templates/admin.html))
with hash routes. The sidebar has ten rows in three groups; the source of
truth is `ADMIN_ROUTES` in [`admin.js`](../server/static/js/admin.js), the
tab definitions in [`admin-tabs.js`](../server/static/js/admin-tabs.js), and
the contract test
[`test_admin_sidebar_ia.py`](../server/tests/test_admin_sidebar_ia.py).

| Group | Rows |
|---|---|
| In session | Dashboard · Display · Polls · Moderation |
| Look & assets | Danmu style · Effects · Assets · Widgets |
| System | System · Records & export |

Each admin feature is one `admin-<name>.js` script (global IIFEs, no module
system). The page loads a single built file, `admin.bundle.js`; the list and
order of scripts is
[`admin-bundle.manifest.json`](../server/static/js/admin-bundle.manifest.json).

The admin shell loads the bundle once. It creates page content and requests
page data as needed. Use these events from [admin.js](../server/static/js/admin.js).

| Event | When to use it |
|---|---|
| `admin-panel-rendered` | Bind controls shared across pages after a shell rebuild. |
| `admin-route-mount` | Insert missing sections synchronously before tab visibility, ordering and deep links are applied. Check `detail.route` and `detail.leaf`. Repeated navigation should preserve existing form controls. |
| `admin-route-applied` | Reconcile visible controls after layout. Late content can trigger this event again on the same route. Avoid fetching on every event. |

For periodic updates, use `AdminUtils.pollWhileVisible` with an element lookup
so the poller follows a rebuilt panel. The four asset lists load together
when the Assets page first opens because each tab displays its own count.

## Generated files (commit them with the source change)

| You edited | Run | Regenerates |
|---|---|---|
| `server/static/js/admin-*.js` | `cd server && npm run build:admin-js` | `server/static/js/admin.bundle.js` |
| `server/static/locales/*/translation.json` | `cd server && npm run build:i18n` | `server/static/js/i18n*.js` |
| `danmu-desktop/locales/*/translation.json` | `cd danmu-desktop && npm run build:i18n` | `danmu-desktop/i18n.js` |
| Tailwind classes in server templates/scripts | `cd server && npm run build:css` | `server/static/css/tailwind.css` |
| Viewer base styles drawn from server CSS | `cd server && npm run build:viewer-css` | `server/static/css/viewer-base.css` |
| Slido extension files, including its README | `cd server && uv run python scripts/build_slido_extension_zip.py` | `server/static/extensions/danmu-slido-extension-<version>.zip` |

CI checks each i18n generator independently. Electron bundles in `danmu-desktop/dist/` are local build outputs. Run `cd danmu-desktop && npm run build:webpack` after changing the desktop sources or any shared overlay script.

## Things that bite

- Version lives in two places and they must match:
  `danmu-desktop/package.json` and `APP_VERSION` in `server/config.py`.
- Inside webpack bundles `__dirname` is `dist/` at run time.
- `index.html` loads one shared `i18n.js` dictionary before `renderer.bundle.js`. Each `child.html` loads `child.bundle.js` from [overlay-entry.js](../danmu-desktop/overlay-entry.js). Only projection windows initialize tracks, rendering and effects.
- Webpack bundles the QR encoder and updater into the main process. The [packaging rules](../danmu-desktop/package.json) retain dependency metadata and licenses. Check the packaged app whenever adding native modules, external dependencies or runtime assets.
- `server/routes/admin/` is a package, not a single `admin.py`.
- The desktop client connects over `wss://` only; the `http` compose profile
  serves the web pages but not the desktop overlay.

## Tests

| What | Command |
|---|---|
| Server | `make test` (or `cd server && PYTHONPATH=.. uv run python -m pytest`) |
| Server, excluding the isolated browser runner | `cd server && PYTHONPATH=.. uv run python -m pytest tests/ --ignore=tests/test_browser_isolated.py -q` |
| Admin / viewer scripts | `cd server && npm run test:js -- --runInBand` |
| Desktop client | `cd danmu-desktop && npm test -- --runInBand` |
| Browser overlay | `cd server && PYTHONPATH=.. uv run python -m pytest -q tests/test_browser_overlay_render.py` |
| CSS token lint | `make lint-css` |
