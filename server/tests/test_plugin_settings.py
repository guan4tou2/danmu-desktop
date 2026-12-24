"""插件設定表單：schema 檢查、值的檢查與保存、插件讀值、後台 API。"""

import json
import logging
import shutil
import textwrap
import time
from pathlib import Path

import pytest

import server.routes.admin.plugins as plugins_route
from server.services import plugin_settings as ps
from server.services.plugin_manager import DanmuPlugin, PluginManager

SERVER_DIR = Path(__file__).resolve().parent.parent


# ---------------------------------------------------------------------------
# schema
# ---------------------------------------------------------------------------


def test_schema_keeps_good_fields_and_drops_bad_ones(caplog):
    raw = [
        {
            "key": "reply",
            "type": "text",
            "default": "hi",
            "label": {"zh": "回覆", "fr": "x", "en": ""},
        },
        {"key": "bad key", "type": "text"},
        {"key": "x", "type": "slider"},
        {"key": "n", "type": "number", "min": 5, "max": 1},
        {"key": "reply", "type": "bool"},
        "not a dict",
        {
            "key": "mode",
            "type": "select",
            "options": ["a", {"value": "b", "label": "B"}, {"value": "a"}, 3],
        },
    ]
    with caplog.at_level(logging.WARNING):
        fields = ps.normalize_schema(raw, "probe")
    assert [f["key"] for f in fields] == ["reply", "mode"]
    assert fields[0]["label"] == {"zh": "回覆"}  # unknown languages and blanks dropped
    assert fields[0]["max_length"] == ps.TEXT_MAX_DEFAULT
    assert fields[1]["options"] == [{"value": "a", "label": "a"}, {"value": "b", "label": "B"}]
    assert fields[1]["default"] == "a"  # no default given: the first option
    assert "probe" in caplog.text


def test_schema_that_is_not_a_list_gives_no_form():
    assert ps.normalize_schema({"key": "x"}, "probe") == []
    assert ps.normalize_schema(None) == []


def test_schema_caps_fields_and_text_length():
    raw = [{"key": f"k{i}", "type": "text", "max_length": 10**9} for i in range(ps.MAX_FIELDS + 5)]
    fields = ps.normalize_schema(raw)
    assert len(fields) == ps.MAX_FIELDS
    assert fields[0]["max_length"] == ps.TEXT_MAX_CAP


@pytest.mark.parametrize(
    "field, expected",
    [
        ({"key": "n", "type": "number", "min": 3, "max": 9, "default": 50}, 3),
        ({"key": "n", "type": "number", "integer": True, "min": 0.5, "default": "x"}, 1),
        ({"key": "c", "type": "color", "default": "red"}, "FFFFFF"),
        ({"key": "b", "type": "bool", "default": "yes"}, False),
        ({"key": "t", "type": "text", "default": 7}, ""),
    ],
)
def test_a_default_that_does_not_fit_falls_back(field, expected):
    assert ps.normalize_schema([field])[0]["default"] == expected


# ---------------------------------------------------------------------------
# values
# ---------------------------------------------------------------------------


def _f(**kw):
    return ps.normalize_schema([kw])[0]


@pytest.mark.parametrize(
    "field, value, out",
    [
        (_f(key="t", type="text"), "a\r\nb", "a  b"),
        (_f(key="t", type="textarea"), "a\r\nb", "a\nb"),
        (_f(key="n", type="number", integer=True), 4.0, 4),
        (_f(key="n", type="number"), "2.5", 2.5),
        (_f(key="c", type="color"), "#ffd700", "FFD700"),
        (_f(key="s", type="select", options=["x", "y"]), "y", "y"),
        (_f(key="b", type="bool"), True, True),
    ],
)
def test_values_are_brought_to_canonical_form(field, value, out):
    assert ps.coerce_value(field, value) == out


@pytest.mark.parametrize(
    "field, value, reason",
    [
        (_f(key="t", type="text", max_length=3), "abcd", "too_long"),
        (_f(key="t", type="text"), "a\x00b", "control_chars"),
        (_f(key="t", type="text"), 5, "type"),
        (_f(key="n", type="number", min=1), 0, "min"),
        (_f(key="n", type="number", max=1), 2, "max"),
        (_f(key="n", type="number", integer=True), 1.5, "integer"),
        (_f(key="n", type="number"), True, "type"),
        (_f(key="n", type="number"), None, "type"),
        (_f(key="n", type="number"), float("nan"), "type"),
        (_f(key="b", type="bool"), "true", "type"),
        (_f(key="s", type="select", options=["x"]), "z", "option"),
        (_f(key="c", type="color"), "#fff", "color"),
    ],
)
def test_values_that_do_not_fit_are_rejected(field, value, reason):
    with pytest.raises(ps.SettingError) as exc:
        ps.coerce_value(field, value)
    assert exc.value.code == reason
    assert exc.value.key == field["key"]


SCHEMA = ps.normalize_schema(
    [
        {"key": "reply", "type": "text", "default": "hi", "max_length": 10},
        {"key": "delay", "type": "number", "default": 1, "min": 0, "max": 10},
    ]
)


def test_save_keeps_missing_keys_ignores_unknown_and_persists():
    assert ps.effective("p", SCHEMA) == {"reply": "hi", "delay": 1}
    assert ps.save("p", SCHEMA, {"reply": "yo", "junk": 1}) == {"reply": "yo", "delay": 1}
    assert ps.save("p", SCHEMA, {"delay": 3}) == {"reply": "yo", "delay": 3}
    on_disk = json.loads(ps._state.path.read_text(encoding="utf-8"))
    assert on_disk == {"plugins": {"p": {"reply": "yo", "delay": 3}}}


def test_a_rejected_value_stores_nothing():
    ps.save("p", SCHEMA, {"reply": "yo"})
    with pytest.raises(ps.SettingError):
        ps.save("p", SCHEMA, {"reply": "ok", "delay": 99})
    assert ps.effective("p", SCHEMA) == {"reply": "yo", "delay": 1}


def test_a_saved_value_the_schema_no_longer_accepts_gives_the_default():
    ps.save("p", SCHEMA, {"reply": "longer!!"})
    tighter = ps.normalize_schema(
        [{"key": "reply", "type": "text", "default": "hi", "max_length": 3}]
    )
    assert ps.effective("p", tighter) == {"reply": "hi"}


def test_reset_forgets_the_saved_values():
    ps.save("p", SCHEMA, {"reply": "yo"})
    ps.save("q", SCHEMA, {"reply": "q"})
    ps.reset("p")
    assert ps.effective("p", SCHEMA)["reply"] == "hi"
    assert ps.effective("q", SCHEMA)["reply"] == "q"


def test_a_hand_edited_file_with_junk_is_cleaned_on_load(tmp_path):
    path = tmp_path / "hand.json"
    path.write_text(
        json.dumps(
            {
                "plugins": {
                    "p": {"reply": "ok", "nested": {"a": 1}, "bad key": 1},
                    "": {"x": 1},
                    "q": [],
                }
            }
        ),
        encoding="utf-8",
    )
    ps._reset_for_tests(path)
    assert ps._state.get() == {"plugins": {"p": {"reply": "ok"}}}


# ---------------------------------------------------------------------------
# plugins read their settings
# ---------------------------------------------------------------------------


class _Probe(DanmuPlugin):
    name = "probe"
    settings_schema = [{"key": "reply", "type": "text", "default": "hi"}]


def test_plugin_reads_defaults_then_saved_values():
    p = _Probe()
    assert p.settings == {"reply": "hi"}
    ps.save("probe", ps.normalize_schema(_Probe.settings_schema), {"reply": "yo"})
    assert p.settings == {"reply": "yo"}


def test_older_plugins_that_assign_self_settings_keep_working():
    class Old(DanmuPlugin):
        name = "old"

        def on_startup(self):
            self.settings = {"mine": 1}

    p = Old()
    p.on_startup()
    assert p.settings == {"mine": 1}


# ---------------------------------------------------------------------------
# manager
# ---------------------------------------------------------------------------

_SETTINGS_PLUGIN = """\
    from server.services.plugin_manager import DanmuPlugin

    SEEN = []

    class WithSettings(DanmuPlugin):
        name = "with_settings"
        settings_schema = [
            {"key": "reply", "type": "text", "default": "hi", "max_length": 10},
            {"key": "loud", "type": "bool", "default": False},
        ]

        def on_settings_changed(self, settings):
            SEEN.append(dict(settings))
            if settings.get("reply") == "boom":
                raise RuntimeError("plugin bug")
"""

_PLAIN_PLUGIN = """\
    from server.services.plugin_manager import DanmuPlugin

    class Plain(DanmuPlugin):
        name = "plain"
"""

_SLOW_PLUGIN = """\
    import time
    from server.services.plugin_manager import DanmuPlugin

    class Slow(DanmuPlugin):
        name = "slow"
        settings_schema = [{"key": "x", "type": "text"}]

        def on_settings_changed(self, settings):
            time.sleep(10)
"""


@pytest.fixture()
def plugin_dirs(tmp_path, monkeypatch):
    import server.services.plugin_manager as pm_module

    bundled = tmp_path / "plugins"
    user = tmp_path / "user_plugins"
    bundled.mkdir()
    user.mkdir()
    monkeypatch.setattr(pm_module, "_BUNDLED_PLUGINS_DIR", bundled)
    monkeypatch.setattr(pm_module, "_USER_PLUGINS_DIR", user)
    monkeypatch.setattr(pm_module, "_STATE_FILE", tmp_path / "plugins_state.json")
    mgr = pm_module.PluginManager()
    monkeypatch.setattr(pm_module, "plugin_manager", mgr)
    monkeypatch.setattr(plugins_route, "_user_plugins_dir", lambda: user)
    for fname, src in (("with_settings.py", _SETTINGS_PLUGIN), ("plain.py", _PLAIN_PLUGIN)):
        (bundled / fname).write_text(textwrap.dedent(src), encoding="utf-8")
    mgr.load_all()
    return mgr, bundled


def _seen(mgr):
    inst = mgr._plugins["with_settings"].instance
    return type(inst).on_settings_changed.__globals__["SEEN"]


def test_list_says_which_plugins_have_a_form(plugin_dirs):
    mgr, _ = plugin_dirs
    flags = {p["name"]: p["has_settings"] for p in mgr.list_plugins()}
    assert flags == {"with_settings": True, "plain": False}


def test_saving_tells_the_plugin(plugin_dirs):
    mgr, _ = plugin_dirs
    assert mgr.save_settings("with_settings", {"reply": "yo"}) == {"reply": "yo", "loud": False}
    assert _seen(mgr)[-1] == {"reply": "yo", "loud": False}
    assert mgr.save_settings("with_settings", None) == {"reply": "hi", "loud": False}
    assert _seen(mgr)[-1] == {"reply": "hi", "loud": False}
    assert mgr.save_settings("nope", {}) is None


def test_a_failing_on_settings_changed_does_not_undo_the_save(plugin_dirs):
    mgr, _ = plugin_dirs
    mgr.save_settings("with_settings", {"reply": "boom"})
    assert mgr.get_settings("with_settings")["values"]["reply"] == "boom"


def test_a_slow_on_settings_changed_is_cut_off(plugin_dirs, monkeypatch):
    import server.services.plugin_manager as pm_module

    mgr, bundled = plugin_dirs
    (bundled / "slow.py").write_text(textwrap.dedent(_SLOW_PLUGIN), encoding="utf-8")
    mgr.reload()
    monkeypatch.setattr(pm_module, "_HOOK_TIMEOUT", 0.2)
    start = time.monotonic()
    assert mgr.save_settings("slow", {"x": "a"}) == {"x": "a"}
    assert time.monotonic() - start < 2


# ---------------------------------------------------------------------------
# admin API
# ---------------------------------------------------------------------------


def _login(client):
    client.post("/login", data={"password": "test"}, follow_redirects=True)
    with client.session_transaction() as sess:
        return sess["csrf_token"]


def _post(client, token, name, body):
    return client.post(
        f"/admin/plugins/{name}/settings",
        json=body,
        headers={"X-CSRF-Token": token},
    )


def test_api_needs_login(client, plugin_dirs):
    assert client.get("/admin/plugins/with_settings/settings").status_code in (302, 401)


def test_api_get_and_save(client, plugin_dirs):
    token = _login(client)
    r = client.get("/admin/plugins/with_settings/settings")
    assert r.status_code == 200
    body = r.get_json()
    assert [f["key"] for f in body["schema"]] == ["reply", "loud"]
    assert body["values"] == body["defaults"] == {"reply": "hi", "loud": False}

    r = _post(client, token, "with_settings", {"values": {"loud": True}})
    assert r.status_code == 200
    assert r.get_json()["values"] == {"reply": "hi", "loud": True}

    r = _post(client, token, "with_settings", {"reset": True})
    assert r.get_json()["values"] == {"reply": "hi", "loud": False}


def test_api_names_the_field_that_does_not_fit(client, plugin_dirs):
    token = _login(client)
    r = _post(client, token, "with_settings", {"values": {"reply": "x" * 11}})
    assert r.status_code == 400
    body = r.get_json()
    assert (body["code"], body["field"], body["reason"]) == ("invalid_setting", "reply", "too_long")
    r = _post(client, token, "with_settings", {"values": "nope"})
    assert r.status_code == 400


def test_api_unknown_plugin_and_missing_csrf(client, plugin_dirs):
    token = _login(client)
    assert client.get("/admin/plugins/nope/settings").status_code == 404
    assert _post(client, token, "nope", {"values": {}}).status_code == 404
    r = client.post("/admin/plugins/with_settings/settings", json={"values": {"loud": True}})
    assert r.status_code in (400, 403)
    assert plugin_dirs[0].get_settings("with_settings")["values"]["loud"] is False


def test_api_save_is_audited_with_keys_not_values(client, plugin_dirs, monkeypatch):
    calls = []
    monkeypatch.setattr(plugins_route.audit_log, "append", lambda *a, **kw: calls.append((a, kw)))
    token = _login(client)
    _post(client, token, "with_settings", {"values": {"reply": "secret", "loud": False}})
    (area, action), kw = calls[-1]
    assert (area, action) == ("plugins", "settings")
    assert kw["meta"] == {"name": "with_settings", "keys": ["reply"]}


# ---------------------------------------------------------------------------
# bundled examples
# ---------------------------------------------------------------------------


@pytest.mark.parametrize(
    "filename, keys",
    [
        ("example_auto_reply.py", ["triggers", "reply", "color", "delay"]),
        ("example_word_counter.py", ["every", "message", "color"]),
        ("example_color_by_mood.py", ["excited", "positive", "negative", "override_chosen"]),
    ],
)
def test_bundled_examples_declare_a_clean_form(tmp_path, filename, keys, caplog):
    shutil.copy(SERVER_DIR / "plugins" / filename, tmp_path / filename)
    mgr = PluginManager()
    with caplog.at_level(logging.WARNING):
        mgr.load_all(str(tmp_path))
        name = next(iter(mgr._plugins))
        data = mgr.get_settings(name)
    assert [f["key"] for f in data["schema"]] == keys
    assert "field dropped" not in caplog.text
    for f in data["schema"]:
        assert set(f["label"]) == {"zh", "en", "ja", "ko"}


def test_auto_reply_uses_its_settings(tmp_path, monkeypatch):
    shutil.copy(
        SERVER_DIR / "plugins" / "example_auto_reply.py", tmp_path / "example_auto_reply.py"
    )
    mgr = PluginManager()
    mgr.load_all(str(tmp_path))
    inst = mgr._plugins["example_auto_reply"].instance
    started = []

    class _Timer:
        def __init__(self, delay, fn):
            started.append(delay)

        def start(self):
            pass

    import threading

    monkeypatch.setattr(threading, "Timer", _Timer)
    mgr.save_settings("example_auto_reply", {"triggers": "早安, Hello", "delay": 2})
    inst.on_fire({"text": " hello "})
    inst.on_fire({"text": "早安"})
    inst.on_fire({"text": "hi"})  # no longer a trigger
    assert started == [2, 2]


# ---------------------------------------------------------------------------
# loading at start, and which plugins start enabled (owner decision 2026-12-24)
# ---------------------------------------------------------------------------


def test_bundled_examples_start_disabled_uploaded_plugins_enabled(plugin_dirs, tmp_path):
    mgr, bundled = plugin_dirs
    user = tmp_path / "user_plugins"
    (user / "mine.py").write_text(
        textwrap.dedent(_PLAIN_PLUGIN).replace('"plain"', '"mine"'), encoding="utf-8"
    )
    mgr.load_all()
    enabled = {p["name"]: p["enabled"] for p in mgr.list_plugins()}
    assert enabled == {"with_settings": False, "plain": False, "mine": True}


def test_a_saved_on_off_state_wins_over_the_default(plugin_dirs):
    mgr, _ = plugin_dirs
    assert mgr.enable("plain")
    fresh = PluginManager()
    fresh.load_all()
    assert {p["name"]: p["enabled"] for p in fresh.list_plugins()}["plain"] is True


def test_a_bundled_plugin_added_while_running_starts_disabled(plugin_dirs, monkeypatch):
    import server.services.plugin_manager as pm_module

    mgr, bundled = plugin_dirs
    (bundled / "later.py").write_text(
        textwrap.dedent(_PLAIN_PLUGIN).replace('"plain"', '"later"'), encoding="utf-8"
    )
    monkeypatch.setattr(pm_module, "_SCAN_INTERVAL", 0)
    names = {p["name"]: p["enabled"] for p in mgr.list_plugins()}
    assert names["later"] is False


def test_server_start_loads_plugins_and_runs_on_startup(plugin_dirs, monkeypatch):
    import server.app as app_module
    import server.services.plugin_manager as pm_module

    mgr, bundled = plugin_dirs
    (bundled / "starter.py").write_text(
        textwrap.dedent("""\
            from server.services.plugin_manager import DanmuPlugin

            STARTED = []

            class Starter(DanmuPlugin):
                name = "starter"

                def on_startup(self):
                    STARTED.append(1)
            """),
        encoding="utf-8",
    )
    (pm_module._STATE_FILE).write_text(json.dumps({"starter": True}), encoding="utf-8")
    fresh = pm_module.PluginManager()
    monkeypatch.setattr(pm_module, "plugin_manager", fresh)
    assert fresh.list_plugins() == []  # nothing loads by itself
    app_module.load_plugins_at_startup()
    assert [p["name"] for p in fresh.list_plugins() if p["enabled"]] == ["starter"]
    inst = fresh._plugins["starter"].instance
    assert type(inst).on_startup.__globals__["STARTED"] == [1]


def test_a_broken_plugin_does_not_stop_the_server_starting(plugin_dirs, monkeypatch):
    import server.app as app_module
    import server.services.plugin_manager as pm_module

    class Boom(pm_module.PluginManager):
        def reload(self):
            raise RuntimeError("bad plugin dir")

    monkeypatch.setattr(pm_module, "plugin_manager", Boom())
    app_module.load_plugins_at_startup()  # logs, does not raise
