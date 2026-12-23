"""觀眾頁 §5 收尾（2026-12-24）：語言、寫死的字、死開關、斷點。"""

import json
import re
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CJK = re.compile(r"[぀-ヿ㐀-鿿가-힯]")


def _read(rel: str) -> str:
    return (ROOT / rel).read_text(encoding="utf-8")


def _code_strings(src: str):
    """去掉註解後，所有字串常值（含模板字串）。"""
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    lines = []
    for line in src.split("\n"):
        if line.strip().startswith("//"):
            continue
        lines.append(re.sub(r"\s//\s.*$", "", line))
    code = "\n".join(lines)
    return [m.group(2) for m in re.finditer(r"([\"'`])((?:(?!\1).)*)\1", code)]


# main.js 裡仍允許的中文字串：比對伺服器回應用的關鍵字，不是顯示給觀眾看的字。
_ALLOWED = {"禁言", "封鎖"}


@pytest.mark.parametrize("rel", ["static/js/main.js", "static/js/viewer-states.js"])
def test_viewer_scripts_have_no_hardcoded_cjk_display_text(rel):
    leaks = [s for s in _code_strings(_read(rel)) if CJK.search(s) and s not in _ALLOWED]
    assert not leaks, f"{rel} 還有寫死的字：{leaks[:5]}"


def test_new_viewer_keys_exist_in_all_four_languages():
    keys = [
        "fxParamBrightness",
        "fxParamRate",
        "fxUnitPerTurn",
        "viewerActivePoll",
        "durSeconds",
        "durMinSec",
        "eoffTitle",
        "eoffOffline",
        "eoffDesc",
        "eoffRetry",
        "eoffHome",
        "skipToMain",
        "viewerListSep",
        "viewerStyleSummary",
    ]
    for lang in ("zh", "en", "ja", "ko"):
        data = json.loads(_read(f"static/locales/{lang}/translation.json"))
        missing = [k for k in keys if not data.get(k)]
        assert not missing, (lang, missing)


def test_main_js_redraws_scripted_text_on_language_change():
    main = _read("static/js/main.js")
    i = main.index('addEventListener("i18n:changed"')
    block = main[i : main.index("\n  });\n", i)]
    for call in ("_refreshParamsPanel()", "_renderPollPane()", "_refreshSendButtonGate()"):
        assert call in block, call
    assert "_DEFAULT_PLACEHOLDER" not in main, "冷卻結束要用當下語言的 placeholder"


def test_desktop_language_chip_shares_choice_buttons_with_menu():
    html = _read("templates/index.html")
    start = html.index('id="viewerLangChip"')
    chip = html[start : html.index("</div>", start)]
    for lang in ("zh", "en", "ja", "ko"):
        assert f'data-lang-choice="{lang}"' in chip
    main = _read("static/js/main.js")
    assert 'document.querySelectorAll("[data-lang-choice]")' in main
    assert 'getElementById("viewerLangChip")' in main, "後台強制語言時要藏桌面那組"


def test_viewer_breakpoints_do_not_overlap_at_768():
    css = _read("static/css/viewer-v2.css")
    assert "(max-width: 768px)" not in css
    assert "(min-width: 769px)" not in css


def test_dead_nickname_switch_and_ops_contact_are_gone():
    from server.config import Config

    assert "Nickname" not in Config.SETTABLE_OPTION_KEYS
    assert "options.get('Nickname'" not in _read("templates/index.html")
    assert 'options.get("Nickname"' not in _read("routes/api.py")
    assert "OpsContact" not in _read("static/js/main.js")
    assert "OpsContact" not in _read("static/js/admin-login.js")


def test_style_summary_waits_for_main_js_redraw_and_uses_locale_separators():
    sheet = _read("static/js/viewer-style-sheet.js")
    assert 'addEventListener("i18n:changed", () => setTimeout(boot, 0))' in sheet
    assert "・" not in sheet.split("function refreshSummary", 1)[1].split("function ", 1)[0]
    html = _read("templates/index.html")
    assert 'data-size-seg aria-label="大小" data-i18n-aria="viewerSizeLabel"' in html
    assert (
        'id="layoutButtons" role="radiogroup" aria-label="位置" data-i18n-aria="viewerPosition"'
        in html
    )


@pytest.mark.parametrize(
    "cookie,expected", [("en", "en"), ("ja", "ja"), ("ko", "ko"), ("zh", "zh-Hant")]
)
def test_html_lang_matches_served_language_on_first_paint(client, cookie, expected):
    client.set_cookie("danmu-server-lang", cookie)
    html = client.get("/").get_data(as_text=True)
    assert f'<html lang="{expected}">' in html
    assert f"i18n.{cookie}.js" in html


def test_sent_list_redraws_on_language_change():
    """「我送過的」的相對時間由 JS 寫入，切換語言時要跟著重畫（2026-12-24 正式站實測發現）。"""
    sheet = _read("static/js/viewer-style-sheet.js")
    boot = sheet[sheet.index("function boot()") :]
    boot = boot[: boot.index("\n  }\n")]
    assert "renderSent()" in boot
