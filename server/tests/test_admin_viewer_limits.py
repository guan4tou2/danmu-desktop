"""後台「內容限制」卡寫的數字，必須等於觀眾頁真正的限制。

2026-12-23 以前這張卡的暱稱上限與重複偵測永遠顯示「—」，敏感字寫死「遮罩」
（實際是擋下），重複偵測的說明（同指紋、靜默丟棄）也與實作不符。
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def test_message_length_matches_viewer_input_and_server_schema():
    admin = _read("static/js/admin-display.js")
    assert "<span data-vc-msg-len>100</span>" in admin
    assert re.search(
        r"text = fields\.Str\([^)]*Length\(min=1, max=100\)", _read("services/validation.py")
    )
    assert 'maxlength="100"' in _read("templates/index.html")


def test_nickname_length_matches_every_viewer_nickname_input():
    admin = _read("static/js/admin-display.js")
    assert "<span data-vc-nick-len>12</span>" in admin
    html = _read("templates/index.html")
    nick_inputs = [
        tag
        for tag in re.findall(r"<input[^>]*>", html, re.S)
        if 'type="text"' in tag and "nicknameInput" in tag
    ]
    # 首次暱稱卡 2026-12-24 拿掉（D14），只剩樣式抽層裡那一個暱稱欄位。
    assert len(nick_inputs) == 1, nick_inputs
    for tag in nick_inputs:
        assert 'maxlength="12"' in tag, tag


def test_limits_card_has_no_placeholder_or_coming_soon_rows():
    admin = _read("static/js/admin-display.js")
    for gone in (
        "data-vc-dedup",
        "data-vc-deduped",
        "displayComingSoonTag",
        "displayAttachmentLimitLabel",
    ):
        assert gone not in admin, gone
    zh = json.loads(_read("static/locales/zh/translation.json"))
    # 封鎖字命中時觀眾被擋下，不是遮罩
    assert zh["displayProfanityDefaultValue"] == "擋下"


def test_viewer_size_medium_step_is_the_admin_default():
    sheet = _read("static/js/viewer-style-sheet.js")
    assert "sizeInput.defaultValue" in sheet
    assert "medium: Math.round((min + max) / 2)" not in sheet
