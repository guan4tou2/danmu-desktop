"""Danmu hotkeys for OBS Studio.

Press an OBS hotkey to put a preset message on the danmu screen.

Install: OBS > Tools > Scripts > Python Settings (pick your Python 3 install),
then "+" and choose this file. Fill in the server address and the Fire Token
(admin > Integrations), then bind "Danmu preset 1..5" under
Settings > Hotkeys.

Messages go through the server's filters and moderation like any other
message. The script needs only the Python standard library.
"""

import json
import queue
import ssl
import threading
import urllib.error
import urllib.request

SOURCE = "obs"
PRESET_COUNT = 5
MAX_TEXT = 100

# ── Sending (no OBS dependency: unit-tested on its own) ───────────────────


def build_request(server, token, text, color="", nickname=""):
    """The POST /fire request for one message. Raises ValueError on bad input."""
    server = (server or "").strip().rstrip("/")
    if not server.startswith(("https://", "http://")):
        raise ValueError("server must start with https:// or http://")
    text = (text or "").strip()[:MAX_TEXT]
    if not text:
        raise ValueError("text is empty")
    body = {"text": text}
    color = (color or "").strip().lstrip("#")
    if color:
        if len(color) != 6 or any(c not in "0123456789abcdefABCDEF" for c in color):
            raise ValueError("color must be 6 hex digits, e.g. FFD700")
        body["color"] = color
    nickname = (nickname or "").strip()[:20]
    if nickname:
        body["nickname"] = nickname
    headers = {
        "Content-Type": "application/json",
        "X-Fire-Token": (token or "").strip(),
        "X-Fire-Source": SOURCE,
        "User-Agent": "danmu-obs/1.0",
    }
    return urllib.request.Request(
        server + "/fire", data=json.dumps(body).encode("utf-8"), headers=headers, method="POST"
    )


def explain(status):
    """A short reason for a /fire status code."""
    return {
        200: "sent",
        202: "held for review",
        400: "blocked by a filter rule or not accepted",
        401: "the Fire Token was rejected (regenerated or revoked?)",
        403: "refused by the server",
        409: "the screen is stopped",
        429: "too many messages, slow down",
        503: "no display is connected",
    }.get(status, "HTTP %s" % status)


QUEUED_STANDBY = "queued: the screen is on standby, it shows once the host starts the display"
QUEUED_FULL = "queued: the screen is full, it shows when there is room"


def describe(status, body=b""):
    """explain(), except that a 200 whose body says "queued" is not on screen yet:
    the display is on standby, or the screen is full and the message waits."""
    if status == 200:
        try:
            data = json.loads(body or b"{}")
        except ValueError:
            data = {}
        if isinstance(data, dict) and data.get("status") == "queued":
            return QUEUED_STANDBY if data.get("reason") == "broadcast_standby" else QUEUED_FULL
    return explain(status)


def send(request, cafile="", timeout=5.0):
    """Send one request. Returns (status, reason). Never raises."""
    context = None
    if request.full_url.startswith("https://"):
        # Self-signed servers: point cafile at the server's certificate
        # instead of switching verification off.
        context = ssl.create_default_context(cafile=cafile.strip() or None)
    try:
        with urllib.request.urlopen(request, timeout=timeout, context=context) as resp:
            return resp.status, describe(resp.status, resp.read(4096))
    except urllib.error.HTTPError as exc:
        return exc.code, explain(exc.code)
    except (urllib.error.URLError, OSError, ValueError) as exc:
        return 0, "could not reach the server (%s)" % getattr(exc, "reason", exc)


# ── OBS glue ──────────────────────────────────────────────────────────────

try:
    import obspython as obs  # only exists inside OBS
except ImportError:  # pragma: no cover - exercised by OBS only
    obs = None

_settings = {"server": "", "token": "", "cafile": "", "nickname": "", "presets": []}
_hotkeys = {}
# Worker threads must not call obs.script_log (it only knows which script is
# logging inside an OBS callback); they queue lines and script_tick logs them.
_log_lines = queue.Queue()


def _log(message):
    _log_lines.put("[danmu] " + message)


def script_tick(seconds):
    while True:
        try:
            line = _log_lines.get_nowait()
        except queue.Empty:
            return
        obs.script_log(obs.LOG_INFO, line)


def _send_async(text, color):
    snapshot = dict(_settings)

    def run():
        try:
            req = build_request(
                snapshot["server"], snapshot["token"], text, color, snapshot["nickname"]
            )
        except ValueError as exc:
            _log("not sent: %s" % exc)
            return
        status, reason = send(req, snapshot["cafile"])
        _log("%s: %s" % (text[:30], reason))

    # Never block OBS's hotkey thread on the network.
    threading.Thread(target=run, daemon=True).start()


def _make_callback(index):
    def callback(pressed):
        if not pressed:
            return
        presets = _settings["presets"]
        if index < len(presets) and presets[index][0]:
            _send_async(*presets[index])

    return callback


def script_description():
    return (
        "Send preset messages to the danmu screen with OBS hotkeys.\n"
        "Fire Token: danmu admin > Integrations. Bind the presets under Settings > Hotkeys."
    )


def script_properties():
    props = obs.obs_properties_create()
    obs.obs_properties_add_text(props, "server", "Server address", obs.OBS_TEXT_DEFAULT)
    obs.obs_properties_add_text(props, "token", "Fire Token", obs.OBS_TEXT_PASSWORD)
    obs.obs_properties_add_path(
        props,
        "cafile",
        "Server certificate (self-signed only)",
        obs.OBS_PATH_FILE,
        "*.pem *.crt",
        None,
    )
    obs.obs_properties_add_text(
        props, "nickname", "Name shown with the message", obs.OBS_TEXT_DEFAULT
    )
    for i in range(PRESET_COUNT):
        obs.obs_properties_add_text(
            props, "text%d" % i, "Preset %d text" % (i + 1), obs.OBS_TEXT_DEFAULT
        )
        obs.obs_properties_add_text(
            props, "color%d" % i, "Preset %d color (hex)" % (i + 1), obs.OBS_TEXT_DEFAULT
        )
    obs.obs_properties_add_button(props, "test", "Send preset 1 now", _on_test)
    return props


def _on_test(props, prop):
    presets = _settings["presets"]
    if presets and presets[0][0]:
        _send_async(*presets[0])
    else:
        _log("preset 1 is empty")
    return False


def script_update(settings):
    get = obs.obs_data_get_string
    _settings.update(
        server=get(settings, "server"),
        token=get(settings, "token"),
        cafile=get(settings, "cafile"),
        nickname=get(settings, "nickname"),
        presets=[
            (get(settings, "text%d" % i), get(settings, "color%d" % i)) for i in range(PRESET_COUNT)
        ],
    )


def script_load(settings):
    for i in range(PRESET_COUNT):
        name = "danmu_preset_%d" % i
        hotkey = obs.obs_hotkey_register_frontend(
            name, "Danmu preset %d" % (i + 1), _make_callback(i)
        )
        _hotkeys[name] = hotkey
        saved = obs.obs_data_get_array(settings, name)
        obs.obs_hotkey_load(hotkey, saved)
        obs.obs_data_array_release(saved)


def script_save(settings):
    for name, hotkey in _hotkeys.items():
        saved = obs.obs_hotkey_save(hotkey)
        obs.obs_data_set_array(settings, name, saved)
        obs.obs_data_array_release(saved)
