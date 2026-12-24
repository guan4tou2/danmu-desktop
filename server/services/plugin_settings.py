"""Plugin settings: the form a plugin declares, and the values the admin saved.

A plugin declares its settings as a class attribute::

    settings_schema = [
        {"key": "reply", "type": "text", "default": "Welcome!",
         "label": {"zh": "回覆內容", "en": "Reply text"}},
        {"key": "delay", "type": "number", "default": 1, "min": 0, "max": 10},
    ]

and reads the current values with ``self.settings`` (a plain dict, defaults
filled in). The admin edits them on the Plugins page; nothing else changes
when a plugin has no schema.

Field types: text, textarea, number, bool, select, color. ``label`` and
``help`` are a string or a dict of language code to string (zh, en, ja, ko);
the admin picks the interface language and falls back to en, then any.

The schema comes from plugin code, so it is checked here: a malformed field
is dropped with a log line instead of breaking the page. Values are checked
against the schema on save; a stored value that no longer fits (the plugin
changed its schema) is ignored and the default used, without touching the
file.

Values live in ``runtime/plugin_settings.json`` (JsonState), which backups
already include with the rest of ``runtime/*.json``.
"""

import logging
import math
import re
from typing import Any, Dict, List, Optional

from .json_state import JsonState

logger = logging.getLogger(__name__)

MAX_FIELDS = 30
MAX_OPTIONS = 50
TEXT_MAX_DEFAULT = 500
TEXT_MAX_CAP = 5000
_LABEL_MAX = 200
_HELP_MAX = 500
_LANGS = ("zh", "en", "ja", "ko")
_TYPES = ("text", "textarea", "number", "bool", "select", "color")
_KEY_RE = re.compile(r"^[A-Za-z_][A-Za-z0-9_]{0,39}\Z")
_COLOR_RE = re.compile(r"^#?([0-9A-Fa-f]{6})\Z")
# Control characters other than tab/newline; a textarea may keep newlines.
_CTRL_RE = re.compile(r"[\x00-\x08\x0b-\x1f\x7f]")
_NAME_MAX = 100


class SettingError(ValueError):
    """A submitted value does not fit its field. ``code`` is for the admin UI."""

    def __init__(self, key: str, code: str, message: str):
        super().__init__(message)
        self.key = key
        self.code = code


# ---------------------------------------------------------------------------
# Schema
# ---------------------------------------------------------------------------


def _text(raw: Any, limit: int) -> Any:
    """A label/help value: a string, or {lang: string} for known languages."""
    if isinstance(raw, str):
        return raw.strip()[:limit] or None
    if isinstance(raw, dict):
        out = {
            lang: val.strip()[:limit]
            for lang, val in raw.items()
            if lang in _LANGS and isinstance(val, str) and val.strip()
        }
        return out or None
    return None


def _finite(raw: Any) -> Optional[float]:
    if isinstance(raw, bool) or not isinstance(raw, (int, float)):
        return None
    try:
        num = float(raw)  # an int too large for a float raises OverflowError
    except OverflowError:
        return None
    return num if math.isfinite(num) else None


def _fallback_default(field: Dict[str, Any]) -> Any:
    kind = field["type"]
    if kind in ("text", "textarea"):
        return ""
    if kind == "number":
        low = field.get("min")
        value = low if low is not None and low > 0 else 0
        high = field.get("max")
        if high is not None and value > high:
            value = high
        return int(value) if field.get("integer") else value
    if kind == "bool":
        return False
    if kind == "select":
        return field["options"][0]["value"]
    return "FFFFFF"


def _normalize_field(item: Any) -> Dict[str, Any]:
    if not isinstance(item, dict):
        raise ValueError("field is not a dict")
    key = item.get("key")
    if not isinstance(key, str) or not _KEY_RE.match(key):
        raise ValueError(f"bad key {key!r}")
    kind = item.get("type", "text")
    if kind not in _TYPES:
        raise ValueError(f"{key}: unknown type {kind!r}")

    field: Dict[str, Any] = {
        "key": key,
        "type": kind,
        "label": _text(item.get("label"), _LABEL_MAX) or key,
    }
    help_text = _text(item.get("help"), _HELP_MAX)
    if help_text:
        field["help"] = help_text

    if kind in ("text", "textarea"):
        limit = item.get("max_length", TEXT_MAX_DEFAULT)
        if isinstance(limit, bool) or not isinstance(limit, int) or limit < 1:
            limit = TEXT_MAX_DEFAULT
        field["max_length"] = min(limit, TEXT_MAX_CAP)
    elif kind == "number":
        integer = bool(item.get("integer", False))
        low, high = _finite(item.get("min")), _finite(item.get("max"))
        if low is not None and high is not None and low > high:
            raise ValueError(f"{key}: min > max")
        if integer:
            low = math.ceil(low) if low is not None else None
            high = math.floor(high) if high is not None else None
            if low is not None and high is not None and low > high:
                raise ValueError(f"{key}: no whole number between min and max")
        field["integer"] = integer
        if low is not None:
            field["min"] = low
        if high is not None:
            field["max"] = high
        step = _finite(item.get("step"))
        if step is not None and step > 0:
            field["step"] = step
    elif kind == "select":
        raw_opts = item.get("options")
        if not isinstance(raw_opts, (list, tuple)) or not raw_opts:
            raise ValueError(f"{key}: select needs options")
        options, seen = [], set()
        for opt in raw_opts[:MAX_OPTIONS]:
            if isinstance(opt, str):
                value, label = opt, opt
            elif isinstance(opt, dict) and isinstance(opt.get("value"), str):
                value, label = opt["value"], _text(opt.get("label"), _LABEL_MAX) or opt["value"]
            else:
                continue
            if not value or len(value) > _LABEL_MAX or value in seen:
                continue
            seen.add(value)
            options.append({"value": value, "label": label})
        if not options:
            raise ValueError(f"{key}: no usable options")
        field["options"] = options

    try:
        field["default"] = coerce_value(field, item.get("default"))
    except SettingError:
        field["default"] = _fallback_default(field)
    return field


def normalize_schema(raw: Any, plugin_name: str = "?") -> List[Dict[str, Any]]:
    """Check a plugin's ``settings_schema``; drop (and log) what does not fit."""
    if raw is None or raw == []:
        return []
    if not isinstance(raw, (list, tuple)):
        logger.warning("[plugin_settings] %s: settings_schema is not a list", plugin_name)
        return []
    fields: List[Dict[str, Any]] = []
    seen = set()
    for item in list(raw)[:MAX_FIELDS]:
        try:
            field = _normalize_field(item)
        except Exception as exc:  # plugin-supplied data: never break the page
            logger.warning("[plugin_settings] %s: field dropped: %s", plugin_name, exc)
            continue
        if field["key"] in seen:
            logger.warning("[plugin_settings] %s: duplicate key %s", plugin_name, field["key"])
            continue
        seen.add(field["key"])
        fields.append(field)
    if len(raw) > MAX_FIELDS:
        logger.warning(
            "[plugin_settings] %s: only the first %d fields are used", plugin_name, MAX_FIELDS
        )
    return fields


# ---------------------------------------------------------------------------
# Values
# ---------------------------------------------------------------------------


def coerce_value(field: Dict[str, Any], value: Any) -> Any:
    """Return *value* in the field's canonical form, or raise SettingError."""
    key, kind = field["key"], field["type"]
    if kind in ("text", "textarea"):
        if not isinstance(value, str):
            raise SettingError(key, "type", "expected text")
        if kind == "text":
            value = value.replace("\r", " ").replace("\n", " ")
        else:
            value = value.replace("\r\n", "\n").replace("\r", "\n")
        if _CTRL_RE.search(value):
            raise SettingError(key, "control_chars", "control characters are not allowed")
        if len(value) > field["max_length"]:
            raise SettingError(key, "too_long", f"at most {field['max_length']} characters")
        return value
    if kind == "number":
        if isinstance(value, str) and value.strip():
            try:
                value = float(value.strip())
            except ValueError:
                raise SettingError(key, "type", "expected a number") from None
        num = _finite(value)
        if num is None:
            raise SettingError(key, "type", "expected a number")
        if field.get("integer"):
            if num != int(num):
                raise SettingError(key, "integer", "expected a whole number")
            num = int(num)
        if "min" in field and num < field["min"]:
            raise SettingError(key, "min", f"at least {field['min']}")
        if "max" in field and num > field["max"]:
            raise SettingError(key, "max", f"at most {field['max']}")
        return num
    if kind == "bool":
        if not isinstance(value, bool):
            raise SettingError(key, "type", "expected true or false")
        return value
    if kind == "select":
        if not isinstance(value, str) or value not in {o["value"] for o in field["options"]}:
            raise SettingError(key, "option", "not one of the options")
        return value
    # color
    m = _COLOR_RE.match(value) if isinstance(value, str) else None
    if not m:
        raise SettingError(key, "color", "expected a colour like #FFD700")
    return m.group(1).upper()


def _scalar(value: Any) -> bool:
    if isinstance(value, str):
        return len(value) <= TEXT_MAX_CAP
    return isinstance(value, (bool, int)) or (isinstance(value, float) and math.isfinite(value))


def _normalize_state(raw: Any) -> Dict[str, Any]:
    if not isinstance(raw, dict):
        raise ValueError("plugin settings must be an object")
    plugins = raw.get("plugins", {})
    if not isinstance(plugins, dict):
        raise ValueError("plugins must be an object")
    out: Dict[str, Dict[str, Any]] = {}
    for name, values in plugins.items():
        if (
            not isinstance(name, str)
            or not name
            or len(name) > _NAME_MAX
            or not isinstance(values, dict)
        ):
            continue
        kept = {
            k: v
            for k, v in values.items()
            if isinstance(k, str) and _KEY_RE.match(k) and _scalar(v)
        }
        if kept:
            out[name] = kept
    return {"plugins": out}


_state = JsonState(
    "plugin_settings.json",
    default=lambda: {"plugins": {}},
    normalize=_normalize_state,
    keep_unreadable_file=True,
)


def defaults(schema: List[Dict[str, Any]]) -> Dict[str, Any]:
    return {f["key"]: f["default"] for f in schema}


def effective(name: str, schema: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Defaults overlaid with the saved values that still fit the schema."""
    saved = _state.get()["plugins"].get(name, {})
    values = defaults(schema)
    for field in schema:
        if field["key"] in saved:
            try:
                values[field["key"]] = coerce_value(field, saved[field["key"]])
            except SettingError:
                pass  # schema changed since it was saved: the default stands
    return values


def save(name: str, schema: List[Dict[str, Any]], submitted: Any) -> Dict[str, Any]:
    """Check *submitted* against *schema* and store it. Return the new values.

    Keys the schema does not name are ignored; schema keys missing from
    *submitted* keep their current value. Nothing is stored if any value is
    rejected (SettingError names the first one).
    """
    if not isinstance(submitted, dict):
        raise SettingError("", "type", "values must be an object")
    with _state.lock:
        values = effective(name, schema)
        for field in schema:
            if field["key"] in submitted:
                values[field["key"]] = coerce_value(field, submitted[field["key"]])
        if not name or len(name) > _NAME_MAX:
            raise SettingError("", "name", "plugin name too long to store settings for")
        # Store only what differs from the default: a plugin that later changes
        # a default reaches every install that never touched that field.
        changed = {
            f["key"]: values[f["key"]] for f in schema if not _same(values[f["key"]], f["default"])
        }
        plugins = dict(_state.get()["plugins"])
        if changed:
            plugins[name] = changed
        else:
            plugins.pop(name, None)
        _state.replace(lambda: {"plugins": plugins})
    return values


def _same(a: Any, b: Any) -> bool:
    """Equal and of the same type (True == 1 in Python, but not here)."""
    return type(a) is type(b) and a == b


def reset(name: str) -> None:
    """Forget the saved values; the plugin's defaults apply again."""
    with _state.lock:
        plugins = dict(_state.get()["plugins"])
        if plugins.pop(name, None) is not None:
            _state.replace(lambda: {"plugins": plugins})


def _reset_for_tests(path=None) -> None:
    _state.reset_for_tests(path)
