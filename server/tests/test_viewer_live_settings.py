"""觀眾頁 §5 收尾（2026-12-24）：後台設定即時生效、位置允許清單、圖片預覽、字級描述。"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _read(rel: str) -> str:
    return (ROOT / rel).read_text(encoding="utf-8")


def test_locked_controls_still_render_hidden_so_they_can_turn_on_live(client):
    from server.services.settings import set_toggle

    for key in ("FontSize", "Opacity", "Speed", "Layout"):
        set_toggle(key, False)
    html = client.get("/").get_data(as_text=True)
    for gid in ("fontSizeControl", "opacityControl", "speedControl", "layoutControl"):
        assert f'id="{gid}" class="viewer-sheet-group" hidden' in html, gid
    assert "data-viewer-sheet-more hidden" in html


def test_layout_allowlist_hides_buttons_on_first_paint(client):
    from server.services.settings import set_allowlist

    set_allowlist("Layout", ["scroll", "bottom_fixed"])
    html = client.get("/").get_data(as_text=True)
    assert 'data-layout="top_fixed" hidden' in html
    assert 'data-layout="scroll" role=' in html
    assert 'data-layout="bottom_fixed" role=' in html


def test_fire_ignores_layout_outside_allowlist(app):
    from server.routes.api import _resolve_danmu_style
    from server.services.settings import set_allowlist

    set_allowlist("Layout", ["scroll", "bottom_fixed"])
    with app.test_request_context():
        assert _resolve_danmu_style({"text": "a", "layout": "top_fixed"})["layout"] == "scroll"
        assert _resolve_danmu_style({"text": "a", "layout": "bottom_fixed"})["layout"] == (
            "bottom_fixed"
        )


def test_public_state_carries_viewer_image_policy_and_get_settings_stays_options_only(client):
    from server.services import viewer_images
    from server.services.settings import get_options

    viewer_images.set_state({"enabled": True, "hosts": ["i.example.com"], "extensions": ["png"]})
    state = json.loads(client.get("/session/public-state").data)
    assert state["viewer_images"] == {
        "enabled": True,
        "hosts": ["i.example.com"],
        "extensions": ["png"],
    }
    # /get_settings 是設定備份的來源：多一個非選項的鍵會讓還原整包失敗。
    assert set(json.loads(client.get("/get_settings").data)) == set(get_options())


def test_settings_snapshot_round_trips_through_restore(client):
    client.post("/login", data={"password": "test"}, follow_redirects=True)
    with client.session_transaction() as sess:
        token = sess["csrf_token"]
    snapshot = client.get("/get_settings").get_json()
    res = client.post("/admin/settings/restore", json=snapshot, headers={"X-CSRF-Token": token})
    assert res.status_code == 200, res.get_data(as_text=True)


def test_viewer_preview_follows_image_policy_and_settings_poll_reapplies_controls():
    main = _read("static/js/main.js")
    i = main.index("const parseSafeImageUrl")
    block = main[i : main.index("const isImageUrl", i)]
    for needle in ("_viewerImagePolicy", "policy.enabled", '"https:"', "policy.hosts", "_IMG_EXT"):
        assert needle in block, needle
    assert "svg" not in block, "伺服器不收 SVG，預覽也不該畫"
    calls = main.count("applyViewerOptionControls(") - main.count(
        "function applyViewerOptionControls("
    )
    assert calls >= 2, "開機與每次設定變化都要套用"


def test_admin_font_size_presets_stay_inside_server_range():
    admin = _read("static/js/admin-display.js")
    assert "const FONT_SIZE_PRESETS = [16, 20, 32, 44, 64];" in admin
    assert "displaySizeBandNote" in admin
    for lang in ("zh", "en", "ja", "ko"):
        data = json.loads(_read(f"static/locales/{lang}/translation.json"))
        assert data.get("displaySizeBandNote"), lang


def test_server_matches_the_shared_viewer_image_table():
    """tests-js/viewer-image-preview.test.js 用同一份表驗觀眾頁的預覽判斷。"""
    from server.services import viewer_images

    table = json.loads(_read("tests/fixtures/viewer_image_cases.json"))
    for case in table["cases"]:
        ok, reason = viewer_images.evaluate_url(case["url"].strip(), table["policy"])
        assert ok is case["image"], (case["url"], reason)
