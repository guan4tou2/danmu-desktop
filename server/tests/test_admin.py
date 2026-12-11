"""Tests for admin routes: blacklist, history, settings toggle, auth."""

import json

from server.services.blacklist import add_keyword, list_keywords, remove_keyword

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def login(client):
    return client.post("/login", data={"password": "test"}, follow_redirects=True)


def csrf_token(client):
    login(client)
    with client.session_transaction() as sess:
        return sess["csrf_token"]


def authed_post(client, url, payload):
    """POST with CSRF token sent as header (avoids polluting JSON schema validation)."""
    token = csrf_token(client)
    return client.post(url, json=payload, headers={"X-CSRF-Token": token})


# ---------------------------------------------------------------------------
# Auth: login / logout
# ---------------------------------------------------------------------------


def test_login_correct_password(client):
    res = login(client)
    assert res.status_code == 200
    with client.session_transaction() as sess:
        assert sess.get("logged_in") is True
        assert "csrf_token" in sess


def test_login_wrong_password(client):
    res = client.post("/login", data={"password": "wrong"}, follow_redirects=True)
    assert res.status_code == 200
    with client.session_transaction() as sess:
        assert not sess.get("logged_in")


def test_logout_clears_session(client):
    token = csrf_token(client)
    res = client.post("/logout", json={"csrf_token": token})
    assert res.status_code in (200, 302)
    with client.session_transaction() as sess:
        assert not sess.get("logged_in")


def test_login_json_returns_fresh_csrf_token(client):
    """設計稿 15 · EX1：登入過期對話框就地重新登入，不 reload 頁面。

    /login 成功時 server 會 session.clear() 再發一顆新的 CSRF token；對話框
    必須拿得到它才能把 meta 標籤換掉，否則之後每個 csrfFetch 都會 403。
    """
    res = client.post(
        "/login",
        data={"password": "test"},
        headers={"X-Requested-With": "fetch", "Accept": "application/json"},
    )
    assert res.status_code == 200
    body = res.get_json()
    assert body["ok"] is True
    with client.session_transaction() as sess:
        assert body["csrf_token"] == sess["csrf_token"]


def test_login_json_wrong_password_is_401(client):
    """密碼錯要能和「session 又過期了」區分開，否則對話框會遞迴開自己。"""
    res = client.post(
        "/login",
        data={"password": "wrong"},
        headers={"X-Requested-With": "fetch", "Accept": "application/json"},
    )
    assert res.status_code == 401
    assert res.get_json()["ok"] is False
    with client.session_transaction() as sess:
        assert not sess.get("logged_in")


def test_login_form_post_still_redirects(client):
    """一般表單送出的路徑不能被 JSON 協商弄壞。"""
    res = client.post("/login", data={"password": "test"})
    assert res.status_code == 302


def test_login_rate_limit(client):
    """Login endpoint should be rate-limited (default 5 attempts per window)."""
    for _ in range(5):
        client.post("/login", data={"password": "bad"})
    res = client.post("/login", data={"password": "bad"})
    assert res.status_code == 429


# ---------------------------------------------------------------------------
# Blacklist
# ---------------------------------------------------------------------------


def test_blacklist_add_and_list(client):
    res = authed_post(client, "/admin/blacklist/add", {"keyword": "spam"})
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["message"] == "Keyword added"
    assert "spam" in list_keywords()


def test_blacklist_add_duplicate(client):
    authed_post(client, "/admin/blacklist/add", {"keyword": "dup"})
    res = authed_post(client, "/admin/blacklist/add", {"keyword": "dup"})
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["message"] == "Keyword already exists"


def test_blacklist_add_validates_keyword(client):
    # empty keyword
    res = authed_post(client, "/admin/blacklist/add", {"keyword": ""})
    assert res.status_code == 400

    # keyword too long (> 200 chars)
    res = authed_post(client, "/admin/blacklist/add", {"keyword": "x" * 201})
    assert res.status_code == 400

    # keyword with control characters
    res = authed_post(client, "/admin/blacklist/add", {"keyword": "bad\x00word"})
    assert res.status_code == 400


def test_blacklist_remove(client):
    add_keyword("remove-me")
    res = authed_post(client, "/admin/blacklist/remove", {"keyword": "remove-me"})
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["message"] == "Keyword removed"
    assert "remove-me" not in list_keywords()


def test_blacklist_remove_not_found(client):
    res = authed_post(client, "/admin/blacklist/remove", {"keyword": "nonexistent"})
    assert res.status_code == 404
    data = json.loads(res.data)
    assert "error" in data


def test_blacklist_get(client):
    add_keyword("word1")
    add_keyword("word2")
    login(client)
    res = client.get("/admin/blacklist/get")
    assert res.status_code == 200
    keywords = json.loads(res.data)
    assert "word1" in keywords
    assert "word2" in keywords


def test_blacklist_requires_auth(client):
    res = client.get("/admin/blacklist/get")
    assert res.status_code == 401


# ---------------------------------------------------------------------------
# Settings toggle (/admin/Set)
# ---------------------------------------------------------------------------


def test_set_option_toggle(client):
    token = csrf_token(client)
    res = client.post(
        "/admin/Set",
        json={"key": "Color", "enabled": False},
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["message"] == "OK"


def test_set_option_unknown_key(client):
    token = csrf_token(client)
    res = client.post(
        "/admin/Set",
        json={"key": "NonExistentKey", "enabled": True},
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 400
    data = json.loads(res.data)
    assert "error" in data


def test_set_option_requires_auth(client):
    # CSRF check runs before auth check → 403 (no CSRF token provided)
    res = client.post("/admin/Set", json={"key": "Color", "enabled": True})
    assert res.status_code == 403


# ---------------------------------------------------------------------------
# Admin settings update (/admin/update)
# ---------------------------------------------------------------------------


def test_update_invalid_setting_type(client):
    token = csrf_token(client)
    payload = {"type": "HackerField", "index": 0, "value": 99, "csrf_token": token}
    res = client.post("/admin/update", json=payload)
    assert res.status_code == 400


def test_update_speed_out_of_range(client):
    res = authed_post(client, "/admin/update", {"type": "Speed", "index": 3, "value": 99})
    # Should fail validation (Speed max is 3.0)
    assert res.status_code == 400


def test_update_speed_valid(client):
    token = csrf_token(client)
    res = client.post(
        "/admin/update",
        json={"type": "Speed", "index": 3, "value": 2.0},
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 200


# ---------------------------------------------------------------------------
# Danmu history
# ---------------------------------------------------------------------------


def test_history_get_empty(client):
    login(client)
    res = client.get("/admin/history")
    assert res.status_code == 200
    data = json.loads(res.data)
    assert "records" in data
    assert "stats" in data
    assert "query" in data


def test_history_get_with_params(client):
    login(client)
    res = client.get("/admin/history?hours=12&limit=50")
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["query"]["hours"] == 12
    assert data["query"]["limit"] == 50


def test_history_get_clamps_params(client):
    login(client)
    # hours > 168 and limit > 5000 should be clamped
    res = client.get("/admin/history?hours=9999&limit=99999")
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["query"]["hours"] == 168
    assert data["query"]["limit"] == 5000


def test_history_clear(client):
    token = csrf_token(client)
    res = client.post("/admin/history/clear", json={"csrf_token": token})
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["message"] == "History cleared"


def test_history_requires_auth(client):
    res = client.get("/admin/history")
    assert res.status_code == 401


# ---------------------------------------------------------------------------
# History Export
# ---------------------------------------------------------------------------


def test_export_session_omits_pii_by_default(client):
    """設計稿 08 · H1：匯出面板的個資開關預設關。

    匯出檔會被丟進群組、貼進簡報。IP 與裝置識別要主持人明確勾選才帶出去。
    """
    login(client)
    from server.services import history as history_service

    history_service.danmu_history.add(
        {"text": "hi", "color": "ffffff", "clientIp": "10.1.2.3", "fingerprint": "fp_abc"}
    )
    sessions = json.loads(client.get("/admin/sessions").data)["sessions"]
    assert sessions, "一則彈幕就該切出一場"
    sid = sessions[0]["id"]

    plain = client.get(f"/admin/sessions/{sid}/export?format=csv")
    assert plain.status_code == 200
    body = plain.data.decode("utf-8")
    original_fields = ["timestamp", "text", "color", "size", "speed", "opacity", "isImage"]
    delivery_fields = ["message_id", "status", "delivery_updated_at", "delivery_reason"]
    assert body.splitlines()[0].split(",") == original_fields + delivery_fields
    assert "10.1.2.3" not in body and "fp_abc" not in body
    assert "clientIp" not in body

    with_pii = client.get(f"/admin/sessions/{sid}/export?format=csv&include_pii=1")
    assert with_pii.status_code == 200
    pii_body = with_pii.data.decode("utf-8")
    assert pii_body.splitlines()[0].split(",") == (
        original_fields + ["clientIp", "fingerprint"] + delivery_fields
    )
    assert "10.1.2.3" in pii_body and "fp_abc" in pii_body


def test_export_session_formats_and_404(client):
    login(client)
    from server.services import history as history_service

    history_service.danmu_history.add({"text": "hi", "color": "ffffff"})
    sid = json.loads(client.get("/admin/sessions").data)["sessions"][0]["id"]

    for fmt, ctype in (
        ("csv", "text/csv"),
        ("json", "application/json"),
        ("srt", "application/x-subrip"),
    ):
        res = client.get(f"/admin/sessions/{sid}/export?format={fmt}")
        assert res.status_code == 200, fmt
        assert ctype in res.headers["Content-Type"], fmt
        assert "attachment" in res.headers.get("Content-Disposition", ""), fmt

    assert client.get(f"/admin/sessions/{sid}/export?format=xlsx").status_code == 400
    assert client.get("/admin/sessions/sess_nope/export").status_code == 404


def test_export_history_empty(client):
    login(client)
    res = client.get("/admin/history/export?hours=1")
    assert res.status_code == 200
    data = json.loads(res.data)
    assert data["version"] == 1
    assert data["duration_ms"] == 0
    assert data["records"] == []


def test_export_history_returns_json_timeline(client):
    login(client)
    # Add some danmu records via the history service
    from server.services import history as history_service

    history_service.danmu_history.add(
        {"text": "hello", "color": "ff0000", "size": "40", "speed": "5", "opacity": "100"}
    )
    history_service.danmu_history.add(
        {"text": "world", "color": "00ff00", "size": "60", "speed": "3", "opacity": "80"}
    )

    res = client.get("/admin/history/export?hours=24")
    assert res.status_code == 200
    assert res.headers["Content-Type"] == "application/json"
    assert "attachment" in res.headers.get("Content-Disposition", "")

    data = json.loads(res.data)
    assert data["version"] == 1
    assert "duration_ms" in data
    assert "count" in data
    assert data["count"] == 2
    assert len(data["records"]) == 2

    # First record should have offset_ms == 0
    assert data["records"][0]["offset_ms"] == 0
    assert data["records"][0]["text"] in ("hello", "world")

    # Each record should have required fields
    for rec in data["records"]:
        assert "offset_ms" in rec
        assert "text" in rec
        assert "color" in rec
        assert "size" in rec
        assert "speed" in rec
        assert "opacity" in rec
        assert "isImage" in rec


def test_export_history_returns_csv(client):
    login(client)
    from server.services import history as history_service

    history_service.danmu_history.clear()
    history_service.danmu_history.add(
        {"text": "hello,csv", "color": "ff0000", "size": "40", "speed": "5", "opacity": "100"}
    )

    res = client.get("/admin/history/export?hours=24&format=csv")
    assert res.status_code == 200
    assert res.headers["Content-Type"].startswith("text/csv")
    assert "danmu-timeline-24h.csv" in res.headers.get("Content-Disposition", "")

    body = res.data.decode("utf-8")
    assert "offset_ms,text,color,size,speed,opacity,isImage" in body
    assert '"hello,csv"' in body


def test_export_history_returns_srt(client):
    login(client)
    from server.services import history as history_service

    history_service.danmu_history.clear()
    history_service.danmu_history.add(
        {"text": "hello srt", "color": "ffffff", "size": "50", "speed": "5", "opacity": "100"}
    )

    res = client.get("/admin/history/export?hours=24&format=srt")
    assert res.status_code == 200
    assert res.headers["Content-Type"].startswith("application/x-subrip")
    assert "danmu-timeline-24h.srt" in res.headers.get("Content-Disposition", "")

    body = res.data.decode("utf-8")
    assert "1\n" in body
    assert "-->" in body
    assert "hello srt" in body


def test_export_history_requires_auth(client):
    res = client.get("/admin/history/export")
    assert res.status_code == 401


def test_export_history_clamps_hours(client):
    login(client)
    # hours > 168 should be clamped
    res = client.get("/admin/history/export?hours=9999")
    assert res.status_code == 200
    # Should not error out even with extreme hours value
    data = json.loads(res.data)
    assert data["version"] == 1


# ---------------------------------------------------------------------------
# Effects Management
# ---------------------------------------------------------------------------


def test_effects_list_requires_auth(client):
    res = client.get("/admin/effects")
    assert res.status_code == 401


def test_effects_list_returns_effects(client):
    login(client)
    res = client.get("/admin/effects")
    assert res.status_code == 200
    data = json.loads(res.data)
    assert "effects" in data
    assert isinstance(data["effects"], list)


def test_effects_list_has_file_info(client):
    """Each effect entry must include filename and label."""
    import time

    from server.services import effects as eff_svc

    eff_svc._cache["testfx"] = {
        "name": "testfx",
        "label": "Test",
        "description": "",
        "params": {},
        "keyframes": "",
        "animation": "dme-test 1s",
    }
    eff_svc._path_to_name["/tmp/testfx.dme"] = "testfx"
    eff_svc._last_scan = time.monotonic()  # 防止 list_with_file_info 觸發掃描覆蓋注入資料
    login(client)
    res = client.get("/admin/effects")
    assert res.status_code == 200
    data = json.loads(res.data)
    names = [e["name"] for e in data["effects"]]
    assert "testfx" in names
    entry = next(e for e in data["effects"] if e["name"] == "testfx")
    assert "filename" in entry
    assert "label" in entry
    # Cleanup
    eff_svc._cache.pop("testfx", None)
    eff_svc._path_to_name.pop("/tmp/testfx.dme", None)


def test_effects_reload_requires_auth(client):
    res = client.post("/admin/effects/reload", json={})
    assert res.status_code == 403  # CSRF before auth


def test_effects_reload_ok(client):
    token = csrf_token(client)
    res = client.post(
        "/admin/effects/reload",
        json={},
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 200
    data = json.loads(res.data)
    assert "count" in data


def test_effects_delete_not_found(client):
    res = authed_post(client, "/admin/effects/delete", {"name": "nonexistent_xyz"})
    assert res.status_code == 404


def test_effects_delete_invalid_name(client):
    res = authed_post(client, "/admin/effects/delete", {"name": "../etc/passwd"})
    assert res.status_code == 404  # invalid name → delete_by_name returns False → 404


def test_effects_delete_ok(client, tmp_path):
    from server.services import effects as eff_svc

    # Write a real .dme file to tmp dir so delete_by_name can unlink it
    dme_file = tmp_path / "tmpfx.dme"
    dme_file.write_text(
        "name: tmpfx\nlabel: TmpFx\nanimation: dme-tmp 1s\nkeyframes: '@keyframes dme-tmp {}'\n"
    )
    # Inject into cache as if it were loaded
    eff_svc._cache["tmpfx"] = {
        "name": "tmpfx",
        "label": "TmpFx",
        "description": "",
        "params": {},
        "keyframes": "",
        "animation": "dme-tmp 1s",
    }
    eff_svc._mtime_map[str(dme_file)] = dme_file.stat().st_mtime
    eff_svc._path_to_name[str(dme_file)] = "tmpfx"
    res = authed_post(client, "/admin/effects/delete", {"name": "tmpfx"})
    assert res.status_code == 200
    assert "tmpfx" not in eff_svc._cache


def test_effects_upload_invalid_extension(client):
    from io import BytesIO

    token = csrf_token(client)
    data = {"effectfile": (BytesIO(b"content"), "bad.txt")}
    res = client.post(
        "/admin/effects/upload",
        data=data,
        content_type="multipart/form-data",
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 400


def test_effects_upload_invalid_yaml(client):
    from io import BytesIO

    token = csrf_token(client)
    data = {"effectfile": (BytesIO(b": broken: yaml: ["), "bad.dme")}
    res = client.post(
        "/admin/effects/upload",
        data=data,
        content_type="multipart/form-data",
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 400


def test_effects_upload_missing_name(client):
    from io import BytesIO

    token = csrf_token(client)
    content = b"label: No Name\nanimation: dme-x 1s\n"
    data = {"effectfile": (BytesIO(content), "noname.dme")}
    res = client.post(
        "/admin/effects/upload",
        data=data,
        content_type="multipart/form-data",
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 400


def test_effects_upload_ok(client, tmp_path, monkeypatch):
    """Uploading a valid .dme file saves it and returns 200."""
    from io import BytesIO

    from server.services import effects as eff_svc

    # Point _EFFECTS_DIR to a tmp directory for this test
    monkeypatch.setattr(eff_svc, "_EFFECTS_DIR", tmp_path)
    token = csrf_token(client)
    content = (
        b"name: myfx\nlabel: My Fx\ndescription: Test\nparams: {}\n"
        b"keyframes: '@keyframes dme-myfx {}'\nanimation: dme-myfx 1s linear infinite\n"
    )
    data = {"effectfile": (BytesIO(content), "myfx.dme")}
    res = client.post(
        "/admin/effects/upload",
        data=data,
        content_type="multipart/form-data",
        headers={"X-CSRF-Token": token},
    )
    assert res.status_code == 200
    result = json.loads(res.data)
    assert result["filename"] == "myfx.dme"
    # Cleanup
    eff_svc._cache.pop("myfx", None)


def test_effects_get_content_not_found(client):
    login(client)
    res = client.get("/admin/effects/nonexistent_xyz/content")
    assert res.status_code == 404


def test_effects_get_content_requires_auth(client):
    res = client.get("/admin/effects/rainbow/content")
    assert res.status_code == 401


def test_effects_save_requires_csrf(client):
    res = client.post("/admin/effects/save", json={"name": "rainbow", "content": "name: rainbow\n"})
    assert res.status_code == 403


def test_effects_save_validation_failure_missing_content(client):
    res = authed_post(client, "/admin/effects/save", {"name": "rainbow"})
    assert res.status_code == 400
    data = json.loads(res.data)
    assert data["error"] == "Validation failed"


def test_effects_delete_validation_failure_missing_name(client):
    res = authed_post(client, "/admin/effects/delete", {})
    assert res.status_code == 400
    data = json.loads(res.data)
    assert data["error"] == "Validation failed"


def test_effects_save_not_found(client, tmp_path, monkeypatch):
    from server.services import effects as eff_svc

    monkeypatch.setattr(eff_svc, "_EFFECTS_DIR", tmp_path)
    # Reset cache so the effect is not in the path map
    eff_svc._cache.clear()
    eff_svc._path_to_name.clear()
    eff_svc._mtime_map.clear()
    res = authed_post(
        client,
        "/admin/effects/save",
        {"name": "notexist", "content": "name: notexist\nanimation: dme-x 1s\n"},
    )
    assert res.status_code == 400
    data = json.loads(res.data)
    assert "error" in data


def test_effects_save_ok(client, tmp_path, monkeypatch):
    from server.services import effects as eff_svc

    monkeypatch.setattr(eff_svc, "_EFFECTS_DIR", tmp_path)
    # Create a real .dme file and inject into cache
    dme_file = tmp_path / "editable.dme"
    original = (
        b"name: editable\nlabel: Editable\nanimation: dme-edit 1s\n"
        b"keyframes: '@keyframes dme-edit {}'\n"
    )
    dme_file.write_bytes(original)
    eff_svc._cache["editable"] = {
        "name": "editable",
        "label": "Editable",
        "description": "",
        "params": {},
        "keyframes": "",
        "animation": "dme-edit 1s",
    }
    eff_svc._mtime_map[str(dme_file)] = dme_file.stat().st_mtime
    eff_svc._path_to_name[str(dme_file)] = "editable"

    new_content = (
        "name: editable\nlabel: Edited\nanimation: dme-edit 2s\n"
        "keyframes: '@keyframes dme-edit {}'\n"
    )
    res = authed_post(client, "/admin/effects/save", {"name": "editable", "content": new_content})
    assert res.status_code == 200
    data = json.loads(res.data)
    assert "filename" in data
    # Verify file was actually written
    assert dme_file.read_text() == new_content
    # Cleanup
    eff_svc._cache.pop("editable", None)
    eff_svc._path_to_name.pop(str(dme_file), None)
    eff_svc._mtime_map.pop(str(dme_file), None)


# ---------------------------------------------------------------------------
# Change password (/admin/change_password)
# ---------------------------------------------------------------------------


def _change_pw(client, token, current, new_pw, confirm):
    return client.post(
        "/admin/change_password",
        json={"current_password": current, "new_password": new_pw, "confirm_password": confirm},
        headers={"X-CSRF-Token": token},
    )


def test_change_password_requires_login(client):
    with client.session_transaction() as sess:
        sess["csrf_token"] = "t"
    resp = client.post(
        "/admin/change_password",
        json={
            "current_password": "test",
            "new_password": "newpass1!",
            "confirm_password": "newpass1!",
        },
        headers={"X-CSRF-Token": "t"},
    )
    assert resp.status_code == 401


def test_change_password_requires_csrf(client):
    resp = client.post(
        "/admin/change_password",
        json={
            "current_password": "test",
            "new_password": "newpass1!",
            "confirm_password": "newpass1!",
        },
    )
    assert resp.status_code == 403


def test_change_password_wrong_current(client):
    token = csrf_token(client)
    resp = _change_pw(client, token, "wrong", "newpass123", "newpass123")
    assert resp.status_code == 403
    assert "incorrect" in json.loads(resp.data)["error"]


def test_change_password_mismatch(client):
    token = csrf_token(client)
    resp = _change_pw(client, token, "test", "newpass123", "different")
    assert resp.status_code == 400
    assert "match" in json.loads(resp.data)["error"]


def test_change_password_too_short(client):
    token = csrf_token(client)
    resp = _change_pw(client, token, "test", "short", "short")
    assert resp.status_code == 400
    assert "8 characters" in json.loads(resp.data)["error"]


def test_change_password_missing_fields(client):
    token = csrf_token(client)
    resp = client.post(
        "/admin/change_password",
        json={"current_password": "test"},
        headers={"X-CSRF-Token": token},
    )
    assert resp.status_code == 400
    assert "required" in json.loads(resp.data)["error"]


def test_change_password_success(client, monkeypatch):
    import server.routes.main as main_module

    monkeypatch.setattr(main_module, "save_runtime_hash", lambda h: None)
    token = csrf_token(client)
    resp = _change_pw(client, token, "test", "newpassword1!", "newpassword1!")
    assert resp.status_code == 200
    assert "success" in json.loads(resp.data)["message"].lower()


# ── Live Feed (/admin/live/block) ─────────────────────────────────────────


def test_live_block_keyword_unauthenticated(client):
    """Unauthenticated request is rejected."""
    with client.session_transaction() as sess:
        sess["csrf_token"] = "fake-token"
    resp = client.post(
        "/admin/live/block",
        json={"type": "keyword", "value": "spam"},
        headers={"X-CSRF-Token": "fake-token"},
    )
    assert resp.status_code in {401, 403}


def test_live_block_keyword_success(client):
    """Blocking a keyword adds it to the blacklist and returns 200."""
    resp = authed_post(
        client, "/admin/live/block", {"type": "keyword", "value": "badword_live_test"}
    )
    assert resp.status_code == 200
    data = json.loads(resp.data)
    assert "blocked" in data.get("message", "").lower() or "badword_live_test" in data.get(
        "message", ""
    )


def test_live_block_empty_value_rejected(client):
    """Empty value returns 400."""
    resp = authed_post(client, "/admin/live/block", {"type": "keyword", "value": ""})
    assert resp.status_code == 400


def test_live_block_unknown_type_rejected(client):
    """Unknown block type returns 400."""
    resp = authed_post(client, "/admin/live/block", {"type": "unknown", "value": "foo"})
    assert resp.status_code == 400


def test_live_block_fingerprint_success(client):
    """Blocking a fingerprint returns 200 and actually blocks that fingerprint."""
    resp = authed_post(client, "/admin/live/block", {"type": "fingerprint", "value": "fp_abc123"})
    assert resp.status_code == 200

    # Verify the fingerprint is actually blocked in the filter engine
    from server.services.filter_engine import filter_engine

    result = filter_engine.check("any text", fingerprint="fp_abc123")
    assert result.action == "block"
    assert "Fingerprint blocked" in result.reason

    # Different fingerprint should pass
    result = filter_engine.check("any text", fingerprint="fp_other")
    assert result.action == "pass"


def test_emoji_list_reports_usage_counts(client):
    """設計稿 08 · T2：表情卡寫的是「用過 N 次」，不是「64×64 · 12KB」。

    次數掃歷史算出來，沒有另一份計數器要維護、也不會跟歷史對不起來。
    """
    login(client)
    from server.services import history as history_service

    history_service.danmu_history.add({"text": "太強了 :fire: :fire:", "color": "ffffff"})
    history_service.danmu_history.add({"text": "推 :fire:", "color": "ffffff"})
    history_service.danmu_history.add({"text": "沒有表情", "color": "ffffff"})

    from server.routes.admin.emojis import _usage_counts

    counts = _usage_counts()
    assert counts["fire"] == 3
    assert counts["never_used_one"] == 0

    res = client.get("/admin/emojis/list")
    assert res.status_code == 200
    for emoji in json.loads(res.data)["emojis"]:
        assert "used" in emoji, emoji


def test_poll_vote_timeline_buckets_by_ten_seconds(client):
    """設計稿 08 · P1 的「投票時序 · 每 10 秒」折線圖需要真的時間資料。

    只留時間、不留是誰投的——那條線要回答的是「大家什麼時候在投」。
    """
    login(client)
    from server.services.poll import poll_service

    poll_service.reset()
    poll_service.create("要玩哪個？", ["A 選項", "B 選項"])

    status = poll_service.get_status()
    assert status["state"] == "active"
    started = status["started_at"]

    # 兩票落在第 0 桶，一票落在第 2 桶（20-30 秒）
    poll_service.vote("A", "voter-1")
    poll_service.vote("A", "voter-2")
    with poll_service._lock:
        poll_service._poll["vote_times"][-1] = started + 25

    timeline = poll_service.get_status()["vote_timeline"]
    assert timeline[0] == {"t": 0, "n": 1}
    assert timeline[-1] == {"t": 20, "n": 1}
    assert [b["t"] for b in timeline] == [0, 10, 20]


def test_poll_timeline_never_reaches_viewers(client):
    """觀眾永遠看不到票數，時序也一樣——public-status 是白名單組出來的。"""
    login(client)
    from server.services.poll import poll_service

    poll_service.reset()
    poll_service.create("要玩哪個？", ["A 選項", "B 選項"])
    poll_service.vote("A", "voter-1")

    assert "vote_timeline" in poll_service.get_status()
    public = json.loads(client.get("/poll/public-status").data)
    assert "vote_timeline" not in public
    assert "total_votes" not in public


def test_blocked_danmu_is_recorded_with_the_rule_that_caught_it(client):
    """設計稿 10 · G2：場次詳情要列出「被擋下 N」並標出是哪條規則擋的。

    在這之前被擋的彈幕直接消失——主持人事後完全查不到自己擋掉了什麼。
    """
    login(client)
    from server.services import history as history_service
    from server.services.ws_state import update_ws_client_count

    # 沒有顯示層連著的話 /fire 一律 503，根本走不到過濾那一段。
    update_ws_client_count(1)
    history_service.danmu_history.clear()
    add_keyword("加line")
    try:
        client.post("/fire", json={"text": "今天好熱鬧", "color": "ffffff", "fingerprint": "fp_a"})
        blocked = client.post(
            "/fire", json={"text": "加line 給你折扣", "color": "ffffff", "fingerprint": "fp_b"}
        )
        assert blocked.status_code == 400
    finally:
        remove_keyword("加line")
        update_ws_client_count(0)

    records = history_service.danmu_history.get_recent(hours=1, limit=100)
    by_text = {r["text"]: r for r in records}
    assert by_text["今天好熱鬧"]["status"] == "forwarded"
    assert by_text["加line 給你折扣"]["status"] == "blocked"
    # 標出**是哪個字**擋的，不只是「有沒有被擋」
    assert by_text["加line 給你折扣"]["blockedBy"] == "加line"

    sessions = json.loads(client.get("/admin/sessions").data)["sessions"]
    assert sessions[0]["blocked_count"] == 1
    # 「訊息」算的是真的播出去的，被擋的另外算一欄
    assert sessions[0]["msg_count"] == 1


def test_filtered_history_downloads(client, monkeypatch):
    from datetime import datetime, timedelta, timezone

    from server.services import history, session_service

    login(client)
    store = history.DanmuHistory(persist=False)
    monkeypatch.setattr(history, "danmu_history", store)
    since = "2026-01-01T00:00:00+00:00"
    until = "2026-01-02T00:00:00+00:00"
    for timestamp, message, fields in [
        (since, "first", {}),
        ("2026-01-01T00:01:00+00:00", "reviewed", {"status": "blocked", "blockedBy": "rule"}),
        ("2026-01-01T00:02:00+00:00", "B", {"is_poll": True}),
        (until, "next day", {}),
    ]:
        store.add({"text": message, "fingerprint": "example-fp", "clientIp": "192.0.2.1", **fields})
        store._records[-1]["timestamp"] = timestamp

    def get(**query):
        return client.get(
            "/admin/history/selection", query_string={"since": since, "until": until, **query}
        )

    assert get(preview="1").get_json() == {
        "count": 2,
        "first": since,
        "last": "2026-01-01T00:02:00+00:00",
    }
    rows = get().get_json()
    assert [r["text"] for r in rows] == ["B", "first"]
    assert all("fingerprint" not in r and "clientIp" not in r for r in rows)
    assert "reviewed" in get(masked="1").get_data(as_text=True)
    csv = get(format="csv", polls="0").get_data(as_text=True)
    assert "first" in csv and "fingerprint" not in csv and "192.0.2.1" not in csv
    assert "example-fp" in get(format="csv", metadata="1").get_data(as_text=True)
    assert [r["text"] for r in get(rawText="0").get_json()] == ["B"]
    srt = get(format="srt").get_data(as_text=True)
    assert "00:00:00,000 --> 00:02:00,000\nfirst" in srt
    assert "00:02:00,000 --> 00:02:03,000\nB" in srt
    assert get(until=since).status_code == 400
    monkeypatch.setattr(session_service, "get_state", lambda: {"status": "idle"})
    assert get(range="live").status_code == 409
    now = datetime.now(timezone.utc)
    store.clear()
    for seconds_ago, text in [(20, "previous session"), (5, "live session")]:
        store.add({"text": text})
        store._records[-1]["timestamp"] = (now - timedelta(seconds=seconds_ago)).isoformat()
    monkeypatch.setattr(
        session_service, "get_state", lambda: {"status": "live", "started_at": now.timestamp() - 10}
    )
    assert [r["text"] for r in get(range="live").get_json()] == ["live session"]
    monkeypatch.setattr(history, "danmu_history", None)
    assert get(preview="1").get_json()["error"] == "historyV2Unavailable"


def test_filtered_history_includes_more_than_list_limit(client, monkeypatch):
    from server.services import history

    login(client)
    store = history.DanmuHistory(persist=False)
    monkeypatch.setattr(history, "danmu_history", store)
    timestamp = "2026-01-01T01:00:00+00:00"
    store._records.extend([{"timestamp": timestamp, "text": "x"}] * 5001)
    params = {"since": "2026-01-01T00:00:00Z", "until": "2026-01-02T00:00:00Z"}
    response = client.get("/admin/history/selection", query_string=params)
    assert len(response.get_json()) == int(response.headers["X-Record-Count"]) == 5001
