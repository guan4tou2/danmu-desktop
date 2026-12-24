# Danmu Plugin SDK

Build plugins that react to danmu events, modify messages, auto-reply, filter content, and more.

## Quick Start

Create a `.py` file in `server/plugins/`:

```python
from server.services.plugin_manager import DanmuPlugin

class MyPlugin(DanmuPlugin):
    name = "my_plugin"
    version = "1.0.0"
    description = "Does something cool"

    def on_fire(self, context):
        print(f"Someone sent: {context['text']}")
        return context  # pass through
```

That's it. The server hot-reloads plugins every 5 seconds. No restart needed.

## Plugin Base Class

Every plugin subclasses `DanmuPlugin`:

```python
class DanmuPlugin:
    name: str = "unnamed"       # Unique identifier (required)
    version: str = "1.0.0"     # Semver
    description: str = ""       # Shown in admin panel
    priority: int = 100         # Lower number = runs first
```

## Hooks

### `on_fire(context: dict) -> dict | None`

Called when a danmu is submitted. This is the main hook.

**Context fields:**

| Field | Type | Description |
|-------|------|-------------|
| `text` | str | Danmu text content |
| `color` | str | Hex color (e.g. `"FF3F81"`) |
| `size` | int | Font size in pixels |
| `speed` | int | 1-10, higher = faster |
| `opacity` | int | 0-100 |
| `layout` | str | `"scroll"`, `"top"`, `"bottom"` |
| `effects` | list | Effect configs `[{"name": "spin", "params": {}}]` |
| `fontInfo` | dict | `{"family": "Arial", "source": "system"}` |
| `nickname` | str | Sender's nickname |
| `fingerprint` | str | Client fingerprint for dedup |
| `isImage` | bool | Whether this is a sticker/image |
| `textStyles` | dict | Additional text styling |

**Return values:**
- Return the `context` dict (modified or not) to continue processing
- Return `None` to silently block the danmu
- Raise `StopPropagation()` to block and stop all remaining plugins

```python
from server.services.plugin_manager import DanmuPlugin, StopPropagation

class ContentFilter(DanmuPlugin):
    name = "content_filter"
    priority = 10  # run early

    def on_fire(self, context):
        if "spam" in context["text"].lower():
            raise StopPropagation()  # block + stop chain
        return context
```

### `on_connect(client_info: dict) -> None`

Called when a WebSocket client connects. (Reserved for future use.)

### `on_disconnect(client_info: dict) -> None`

Called when a WebSocket client disconnects. (Reserved for future use.)

### `on_poll_vote(vote_info: dict) -> None`

Called when a poll vote is cast. (Reserved for future use.)

### `on_startup() -> None`

Called once when the plugin is loaded (server start or hot-reload).

```python
def on_startup(self):
    self._counter = 0
    print(f"{self.name} initialized")
```

### `on_shutdown() -> None`

Called when the plugin is unloaded (server stop or hot-reload cycle).

```python
def on_shutdown(self):
    print(f"{self.name} shutting down, processed {self._counter} messages")
```

## Settings Form

A plugin can declare settings that the admin edits on the Plugins page
(System › Extensions › Plugins, **Settings** on the plugin's row), so
nobody has to edit the `.py` file to change a reply text or a threshold.

```python
class AutoReply(DanmuPlugin):
    name = "auto_reply"
    settings_schema = [
        {"key": "reply", "type": "text", "default": "Welcome!", "max_length": 100,
         "label": {"zh": "回覆內容", "en": "Reply text"}},
        {"key": "delay", "type": "number", "default": 1, "min": 0, "max": 10, "step": 0.5,
         "label": "Delay (seconds)"},
    ]

    def on_fire(self, context):
        if context["text"].lower() == "hello":
            print(self.settings["reply"], self.settings["delay"])
        return context

    def on_settings_changed(self, settings):
        # Optional: called after the admin saves or restores defaults.
        print("new settings:", settings)
```

`self.settings` is a plain dict: every key of the schema, with the saved
value or the default. Read it inside the hook (it is cheap); do not copy
it in `on_startup`, or later changes will not reach the plugin.

| `type` | Value in `self.settings` | Extra keys |
|--------|--------------------------|------------|
| `text` | `str`, one line | `max_length` (default 500, at most 5000) |
| `textarea` | `str`, may contain `\n` | `max_length` |
| `number` | `int` if `integer: True`, else `float`/`int` | `min`, `max`, `step`, `integer` |
| `bool` | `bool` | — |
| `select` | `str`, one of the option values | `options`: list of strings or `{"value", "label"}` |
| `color` | `str`, six hex digits without `#` (e.g. `"FFD700"`), the same format as a danmu's `color` | — |

- `key`: letters, digits and `_`, starting with a letter or `_`, at most 40 characters.
- `label` and `help`: a string, or a dict with any of `zh`, `en`, `ja`, `ko`. The
  admin shows the interface language, else `en`, else the first one given.
- A field that does not fit these rules is left out of the form and logged;
  a `default` that does not fit falls back to empty text, the number 0 (or
  `min` when `min` is above 0), `False`, the first option, or `FFFFFF`.
  At most 30 fields.
- Values are saved in `server/runtime/plugin_settings.json` (included in backups).
  Only values that differ from the default are saved, so a default you change
  in a later version reaches every install that never touched that field. If
  you change the schema later, a saved value that no longer fits is ignored
  and the default used.
- Do not define your own `settings` attribute (or assign `self.settings`) in a
  plugin that has `settings_schema`: the plugin would never see the form's
  values, so the admin does not offer the form for it.
- The admin's save is checked against the schema first; a value that does not
  fit is refused with the field named, and nothing is saved.
- `on_settings_changed` runs like a hook: 3-second limit, output goes to the
  plugin console, an exception is logged and does not undo the save. It runs
  even while the plugin is disabled, so the plugin starts with the new values
  when it is turned on.
- Saves are written to the audit log with the keys that changed, not the values.

## Sending Danmu from Plugins

Use `messaging.forward_to_ws_server()` to inject danmu:

```python
from server.services import messaging

messaging.forward_to_ws_server({
    "text": "Hello from plugin!",
    "color": "FFD700",
    "size": 50,
    "speed": 4,
    "opacity": 100,
})
```

Use `threading.Timer` if you want a delay (don't block the hook):

```python
import threading

def _delayed_reply():
    messaging.forward_to_ws_server({"text": "Delayed!", ...})

threading.Timer(2.0, _delayed_reply).start()
```

## Priority & Execution Order

Plugins execute in order of `(priority, name)`. Lower priority number runs first.

| Priority | Use Case |
|----------|----------|
| 1-50 | Content filters, blockers |
| 51-100 | Modifiers, transformers |
| 101-200 | Loggers, analytics |
| 201+ | Auto-replies, side effects |

## Hot Reload

Plugins are loaded when the server starts (enabled ones get `on_startup`).
After that, the server re-scans `server/plugins/` and `server/user_plugins/`
at most every 5 seconds, when plugins are used:
- **New files** are loaded automatically
- **Modified files** (by mtime) are reloaded
- **Deleted files** are unloaded
- Files starting with `_` are skipped

You can also trigger a manual reload from the admin panel or via:
```
POST /admin/plugins/reload
```

## Enable / Disable

A plugin you upload (`server/user_plugins/`) starts enabled. The bundled
examples in `server/plugins/` start disabled: turn them on from the Plugins
page. Once a plugin has been switched on or off, that choice is kept in
`server/runtime/plugins_state.json` and wins over these defaults.

Admin API:
```
POST /admin/plugins/enable   {"name": "my_plugin"}
POST /admin/plugins/disable  {"name": "my_plugin"}
GET  /admin/plugins/list
```

## Error Handling

- Each hook runs in its own thread with a **3-second timeout**
- Exceptions in one plugin don't affect others
- Errors are logged but don't crash the server
- If a hook times out, the plugin is skipped for that event

## Constraints

- Plugin file must contain exactly one `DanmuPlugin` subclass
- `name` must be unique across all plugins
- Hooks must complete within 3 seconds
- Don't use `time.sleep()` in hooks (use `threading.Timer` for delays)
- Import heavy dependencies inside methods, not at module level

## Example Plugins

See `server/plugins/` for working examples:

| File | Description |
|------|-------------|
| `example_logger.py` | Logs all danmu to console |
| `example_auto_reply.py` | Replies to greetings with a welcome message (settings form: trigger words, reply, colour, delay) |
| `example_word_counter.py` | Announces every Nth danmu (settings form: interval, text, colour) |
| `example_color_by_mood.py` | Changes danmu color based on sentiment (settings form: the three colours, and whether to recolour colours viewers chose) |
