"""封鎖規則的後續七項（5.10.0 複核時列為合併後處理，2026-12-24 收尾）。

每一段開頭寫的是原本的情況；測試釘住修好之後的行為。前端的兩項（存好後的空檔打開
編輯、頁面開著時場次開始／結束）在 tests-js/admin-block-rules.test.js。
"""

import io
import json
import logging
import tarfile
from pathlib import Path

import pytest

from server.services import backup as backup_svc
from server.services import filter_engine as engine_module
from server.services import session_service
from server.services.filter_engine import filter_engine
from server.services.ws_state import update_ws_client_count


def _csrf(client):
    client.post("/login", data={"password": "test"}, follow_redirects=True)
    with client.session_transaction() as sess:
        return sess["csrf_token"]


def _post(client, url, payload):
    return client.post(url, json=payload, headers={"X-CSRF-Token": _csrf(client)})


@pytest.fixture()
def overlay():
    update_ws_client_count(1)
    yield
    update_ws_client_count(0)


# ── 快捷封鎖遇到正在生效的限時／本場次封鎖字：改成永久 ─────────────────────
# 原本：停用中的同名字會改成永久，正在生效的限時字卻回 exists 不動，期限一到就放行。


def test_quick_block_makes_an_active_timed_word_permanent(client, overlay):
    rule_id = filter_engine.add_rule(
        {"type": "word", "pattern": "限時字", "lifetime": "timed", "duration_sec": 600}
    )
    res = _post(client, "/admin/live/block", {"type": "keyword", "value": "限時字"}).get_json()
    assert res["status"] == "upgraded"
    assert "permanently" in res["message"]
    rule = filter_engine.get_rule(rule_id)
    assert (rule["enabled"], rule["lifetime"]) == (True, "permanent")
    assert "expires_at" not in rule
    assert len(filter_engine.list_rules()) == 1

    again = _post(client, "/admin/live/block", {"type": "keyword", "value": "限時字"}).get_json()
    assert again["status"] == "exists"


def test_blacklist_add_makes_an_active_session_word_permanent(client):
    session_service.open_session("測試場")
    rule_id = filter_engine.add_rule({"type": "word", "pattern": "場內", "lifetime": "session"})
    res = _post(client, "/admin/blacklist/add", {"keyword": "場內"}).get_json()
    assert res["status"] == "upgraded"
    assert filter_engine.get_rule(rule_id)["lifetime"] == "permanent"
    session_service.close_session()
    assert filter_engine.match_word("場內的話") == "場內"  # 收場後仍然擋


def test_an_active_permanent_word_is_still_left_alone():
    filter_engine.add_rule({"type": "word", "pattern": "永久字"})
    assert filter_engine.add_word("永久字") == "exists"


# ── 替換字串指不到群組：新增時就擋下 ───────────────────────────────────────
# 原本：存得進去，之後每則命中的訊息在替換時都出錯。


@pytest.mark.parametrize(
    "pattern, replacement",
    [("bad", r"\1"), ("(a)", r"\2"), ("(a)", r"\g<name>"), ("a", "\\")],
)
def test_a_replacement_that_refers_to_a_missing_group_is_refused(client, pattern, replacement):
    res = _post(
        client,
        "/admin/filters/add",
        {"type": "replace", "pattern": pattern, "replacement": replacement},
    )
    assert res.status_code == 400
    assert res.get_json()["code"] == "invalid_replacement"
    assert filter_engine.list_rules() == []


def test_valid_backreferences_are_still_accepted(client, overlay):
    res = _post(
        client,
        "/admin/filters/add",
        {"type": "replace", "pattern": r"(貓)咪", "replacement": r"\1狗"},
    )
    assert res.status_code == 200
    assert filter_engine.check("小貓咪").text == "小貓狗"


def test_an_invalid_replacement_already_on_disk_blocks_instead_of_erroring(client, overlay):
    Path(filter_engine.path).write_text(
        json.dumps(
            [
                {
                    "id": "old",
                    "type": "replace",
                    "pattern": "壞",
                    "action": "replace",
                    "replacement": r"\1",
                    "lifetime": "permanent",
                }
            ]
        ),
        encoding="utf-8",
    )
    filter_engine.reload()
    result = filter_engine.check("有壞字")
    assert result.action == "block"
    assert client.post("/fire", json={"text": "有壞字"}).status_code == 400
    assert client.post("/fire", json={"text": "沒事"}).status_code == 200


# ── 備份預覽：講清楚有幾條本場次規則 ─────────────────────────────────────


def _tarball(rules):
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode="w:gz") as tar:
        for name, data in (
            ("manifest.json", b'{"version": "1", "files": []}'),
            ("runtime/filter_rules.json", json.dumps(rules).encode()),
        ):
            info = tarfile.TarInfo(name)
            info.size = len(data)
            tar.addfile(info, io.BytesIO(data))
    return buf.getvalue()


def test_restore_preview_counts_session_rules(tmp_path, monkeypatch):
    runtime = tmp_path / "runtime"
    runtime.mkdir()
    monkeypatch.setattr(
        backup_svc.areas, "_INCLUDE_DIRS", [("runtime", runtime, "runtime", "*.json")]
    )
    monkeypatch.setattr(filter_engine, "_path", str(runtime / "filter_rules.json"))
    filter_engine.reload()
    rules = [
        {"id": "a", "type": "word", "pattern": "一", "lifetime": "session", "session_id": "s1"},
        {"id": "b", "type": "word", "pattern": "二", "lifetime": "session", "session_id": "s1"},
        {"id": "c", "type": "word", "pattern": "三", "lifetime": "permanent"},
    ]
    preview = backup_svc.unpack(_tarball(rules), dry_run=True)
    assert preview["ok"] is True
    assert preview["session_rules"] == 2
    applied = backup_svc.unpack(_tarball(rules), dry_run=False)
    assert applied["session_rules"] == 2

    only_permanent = backup_svc.unpack(_tarball(rules[2:]), dry_run=True)
    assert only_permanent["session_rules"] == 0


# ── 場次狀態檔損毀：不知道有沒有場次，本場次規則照樣載入 ─────────────────────
# 原本：損毀時當作沒有場次，本場次規則被當成上一場的不載入，下一次寫檔就消失。


def _session_rule_file():
    Path(filter_engine.path).write_text(
        json.dumps(
            [
                {
                    "id": "s",
                    "type": "word",
                    "pattern": "場次字",
                    "lifetime": "session",
                    "session_id": "abc",
                },
                {"id": "p", "type": "word", "pattern": "永久字", "lifetime": "permanent"},
            ]
        ),
        encoding="utf-8",
    )


def test_session_rules_survive_an_unreadable_session_state_file():
    session_service._STATE_FILE.write_text("{broken", encoding="utf-8")
    session_service.reset_for_tests()
    _session_rule_file()
    filter_engine.reload()
    assert sorted(filter_engine.list_words()) == ["場次字", "永久字"]

    filter_engine.add_rule({"type": "word", "pattern": "新字"})  # 寫一次檔
    on_disk = [r["pattern"] for r in json.loads(Path(filter_engine.path).read_text("utf-8"))]
    assert "場次字" in on_disk


def test_a_readable_idle_state_still_drops_the_old_session_rules():
    session_service._STATE_FILE.write_text(json.dumps({"status": "idle"}), encoding="utf-8")
    session_service.reset_for_tests()
    _session_rule_file()
    filter_engine.reload()
    assert filter_engine.list_words() == ["永久字"]


def test_the_unreadable_flag_clears_once_the_state_is_written():
    session_service._STATE_FILE.write_text("[]", encoding="utf-8")
    session_service.reset_for_tests()
    assert session_service.state_unreadable() is True
    session_service.open_session("新的一場")
    assert session_service.state_unreadable() is False


# ── 轉換前的副本留不成：第一次寫檔前再試一次 ───────────────────────────────
# 原本：讀檔時留不成副本就只在記憶體轉換，但之後第一次改規則直接把新格式寫回去。

_LEGACY = [{"id": "kb1", "type": "keyword", "pattern": "legacy", "action": "block", "priority": 0}]


def _broken_copy(monkeypatch, state):
    real_copy = engine_module.storage.shutil.copy2

    def copy2(src, dst, *a, **k):
        if state["broken"]:
            raise OSError("disk full")
        return real_copy(src, dst, *a, **k)

    monkeypatch.setattr(engine_module.storage.shutil, "copy2", copy2)


def test_the_legacy_copy_is_retried_before_the_first_write(monkeypatch):
    state = {"broken": True}
    _broken_copy(monkeypatch, state)
    path = Path(filter_engine.path)
    original = json.dumps(_LEGACY)
    path.write_text(original, encoding="utf-8")
    filter_engine.reload()
    backup = Path(filter_engine.path + engine_module.LEGACY_BACKUP_SUFFIX)
    assert not backup.exists()

    state["broken"] = False
    filter_engine.add_rule({"type": "word", "pattern": "新字"})
    assert backup.read_text(encoding="utf-8") == original
    assert "新字" in path.read_text(encoding="utf-8")


def test_when_the_retry_also_fails_the_write_goes_ahead_with_an_error(monkeypatch, caplog):
    state = {"broken": True}
    _broken_copy(monkeypatch, state)
    Path(filter_engine.path).write_text(json.dumps(_LEGACY), encoding="utf-8")
    filter_engine.reload()
    with caplog.at_level(logging.ERROR, logger="server.services.filter_engine"):
        filter_engine.add_rule({"type": "word", "pattern": "新字"})
    assert "downgrading to 5.8" in caplog.text
    assert "新字" in Path(filter_engine.path).read_text(encoding="utf-8")
    caplog.clear()
    with caplog.at_level(logging.ERROR, logger="server.services.filter_engine"):
        filter_engine.add_rule({"type": "word", "pattern": "再一個"})
    assert "downgrading to 5.8" not in caplog.text  # 只講一次


def test_a_failed_retry_and_a_failed_write_keep_the_retry_pending(monkeypatch):
    """複核：副本與寫檔一起失敗（磁碟滿）時原檔還在，下一次寫檔要再試副本。"""
    state = {"broken": True}
    _broken_copy(monkeypatch, state)
    path = Path(filter_engine.path)
    original = json.dumps(_LEGACY)
    path.write_text(original, encoding="utf-8")
    filter_engine.reload()

    calls = {"n": 0}
    original_write_bytes = type(filter_engine)._write_bytes

    def failing_once(self, payload):
        calls["n"] += 1
        if calls["n"] == 1:
            raise engine_module.RuleSaveError("disk full")
        return original_write_bytes(self, payload)

    monkeypatch.setattr(type(filter_engine), "_write_bytes", failing_once)
    with pytest.raises(engine_module.RuleSaveError):
        filter_engine.add_rule({"type": "word", "pattern": "新字"})
    assert path.read_text(encoding="utf-8") == original

    state["broken"] = False  # 空間回來了
    filter_engine.add_rule({"type": "word", "pattern": "新字"})
    backup = Path(filter_engine.path + engine_module.LEGACY_BACKUP_SUFFIX)
    assert backup.read_text(encoding="utf-8") == original


# ── 複核：替換字串的檢查不跑比對 ─────────────────────────────────────────


def test_checking_the_replacement_does_not_run_the_pattern():
    """對空字串比對要跑很久的寫法：替換字串的檢查只解析，不能卡住伺服器。"""
    import time

    from server.services.validation import _check_replacement

    started = time.monotonic()
    _check_replacement(r"\A(?:|){40}\b", "x")
    assert time.monotonic() - started < 1


def test_editing_a_rule_into_an_invalid_replacement_is_refused(client):
    rule_id = filter_engine.add_rule({"type": "replace", "pattern": "(貓)", "replacement": "狗"})
    res = _post(
        client,
        "/admin/filters/update",
        {"rule_id": rule_id, "updates": {"replacement": r"\2"}},
    )
    assert res.status_code == 400
    assert filter_engine.get_rule(rule_id)["replacement"] == "狗"
