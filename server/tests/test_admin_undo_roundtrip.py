"""全域復原（admin-undo.js，D24）：每一區「讀現況 → 改 → 寫回現況」要回到原狀。

admin-undo.js 不改各模組，只在修改前用 GET 讀一份現況、復原時用下面同一支
寫回端點把它送回去。這裡用真的端點走一次，確認每一區的 GET 形狀能被寫回
端點原樣接受。讀與寫的對應要跟 admin-undo.js 的 DOMAINS 一致。
"""

import pytest


def _login(client):
    client.post("/login", data={"password": "test"}, follow_redirects=True)
    with client.session_transaction() as sess:
        return sess["csrf_token"]


def _send(client, token, method, url, body):
    return client.open(url, method=method, json=body, headers={"X-CSRF-Token": token})


def test_style_settings_roundtrip(client):
    token = _login(client)
    before = client.get("/get_settings").get_json()
    assert (
        _send(
            client, token, "POST", "/admin/Set", {"key": "FontSize", "enabled": False}
        ).status_code
        == 200
    )
    assert (
        _send(
            client, token, "POST", "/admin/update", {"type": "Speed", "index": 3, "value": 2}
        ).status_code
        == 200
    )
    assert client.get("/get_settings").get_json() != before

    assert _send(client, token, "POST", "/admin/settings/restore", before).status_code == 200
    assert client.get("/get_settings").get_json() == before


def test_viewer_images_roundtrip(client):
    token = _login(client)
    s = client.get("/admin/viewer-images").get_json()
    before = {"enabled": s["enabled"], "hosts": s["hosts"], "extensions": s["extensions"]}
    changed = {"enabled": True, "hosts": ["192.168.1.20"], "extensions": ["png"]}
    assert _send(client, token, "PATCH", "/admin/viewer-images", changed).status_code == 200

    assert _send(client, token, "PATCH", "/admin/viewer-images", before).status_code == 200
    after = client.get("/admin/viewer-images").get_json()
    assert {k: after[k] for k in before} == before


def test_display_layer_roundtrip(client):
    token = _login(client)
    before = client.get("/admin/display-layer").get_json()
    key = next(k for k, v in before.items() if isinstance(v, bool))
    assert (
        _send(client, token, "PATCH", "/admin/display-layer", {key: not before[key]}).status_code
        == 200
    )
    assert client.get("/admin/display-layer").get_json() != before

    assert _send(client, token, "PATCH", "/admin/display-layer", before).status_code == 200
    assert client.get("/admin/display-layer").get_json() == before


def test_active_theme_roundtrip(client):
    token = _login(client)
    data = client.get("/admin/themes").get_json()
    before = {"name": data["active"]}
    other = next((t["name"] for t in data["themes"] if t["name"] != data["active"]), None)
    if other is None:
        pytest.skip("only one theme installed")
    assert _send(client, token, "POST", "/admin/themes/active", {"name": other}).status_code == 200
    assert client.get("/admin/themes").get_json()["active"] == other

    assert _send(client, token, "POST", "/admin/themes/active", before).status_code == 200
    assert client.get("/admin/themes").get_json()["active"] == before["name"]
