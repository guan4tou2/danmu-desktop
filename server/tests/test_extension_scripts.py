"""擴充頁的 OBS 熱鍵腳本與 Discord 橋接程式（2026-12-24，D18）。

兩支都是給主持人下載、在伺服器外執行的獨立 Python 檔，所以只測不依賴 OBS／
discord.py 的部分：組出來的請求、狀態碼說明，以及那個請求打到真正的 /fire
時會被當成對應的外掛來源、送上大螢幕。
"""

import http.server
import importlib.util
import json
import sys
import threading
from pathlib import Path

import pytest

from server.services import fire_sources, ws_queue
from server.services.ws_state import update_ws_client_count

EXT_DIR = Path(__file__).resolve().parents[1] / "static" / "extensions"


def _load(name):
    # 不在 static/ 底下留 __pycache__（Flask 會把它當靜態檔提供）
    sys.dont_write_bytecode = True
    spec = importlib.util.spec_from_file_location(name, EXT_DIR / (name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


obs_script = _load("danmu_obs_hotkeys")
discord_bridge = _load("danmu_discord_bridge")


@pytest.fixture()
def overlay_connected():
    update_ws_client_count(1)
    ws_queue.dequeue_all()
    yield
    ws_queue.dequeue_all()
    update_ws_client_count(0)


def _replay(client, req):
    """把腳本組好的 urllib 請求原樣送進 Flask 測試用戶端。"""
    path = req.full_url.split("://", 1)[1].split("/", 1)[1]
    return client.post("/" + path, data=req.data, headers=dict(req.header_items()))


@pytest.mark.parametrize(
    "mod,source,kwargs",
    [
        (obs_script, "obs", {"color": "#FFD700", "nickname": "Stage"}),
        (discord_bridge, "discord", {"nickname": "alice"}),
    ],
)
def test_script_request_is_accepted_by_fire_as_that_integration(
    app, client, overlay_connected, mod, source, kwargs
):
    app.config["FIRE_ADMIN_TOKEN"] = "tok-123"
    req = mod.build_request(
        "https://danmu.example.com/", "tok-123", "  hello   from script ", **kwargs
    )
    assert req.full_url == "https://danmu.example.com/fire"

    resp = _replay(client, req)
    assert resp.status_code == 200, resp.get_data(as_text=True)
    queued = ws_queue.dequeue_all()
    assert len(queued) == 1
    assert queued[0]["text"].strip().startswith("hello")
    assert queued[0].get("nickname") == kwargs["nickname"]
    if "color" in kwargs:
        assert queued[0]["color"].upper().lstrip("#") == "FFD700"
    assert source in {s["source"] for s in fire_sources.recent_sources(60)}


@pytest.mark.parametrize("mod", [obs_script, discord_bridge])
def test_wrong_token_is_reported_as_rejected(app, client, overlay_connected, mod):
    app.config["FIRE_ADMIN_TOKEN"] = "tok-123"
    resp = _replay(client, mod.build_request("http://h", "nope", "hi"))
    assert resp.status_code == 401
    assert "Fire Token" in mod.explain(401)


@pytest.mark.parametrize("mod", [obs_script, discord_bridge])
def test_bad_server_address_is_refused_before_sending(mod):
    with pytest.raises(ValueError):
        mod.build_request("danmu.example.com", "t", "hi")


def test_obs_rejects_empty_text_and_bad_color():
    with pytest.raises(ValueError):
        obs_script.build_request("https://h", "t", "   ")
    with pytest.raises(ValueError):
        obs_script.build_request("https://h", "t", "hi", color="gold")


def test_discord_text_is_flattened_and_capped():
    assert discord_bridge.danmu_text("line one\n\n line   two") == "line one line two"
    assert discord_bridge.danmu_text("   ") == ""
    assert len(discord_bridge.danmu_text("x" * 500)) == 100


@pytest.mark.parametrize(
    "emoji,can_manage,already,expected",
    [
        ("✅", True, False, True),
        ("✅", False, False, False),  # 一般成員按的不算
        ("✅", True, True, False),  # 同一則只送一次
        ("\U0001f44d", True, False, False),  # 別的表情不算
    ],
)
def test_discord_reaction_gate(emoji, can_manage, already, expected):
    assert discord_bridge.should_forward_reaction(emoji, "✅", can_manage, already) is expected


def test_discord_retries_a_message_that_did_not_reach_the_screen():
    src = (EXT_DIR / "danmu_discord_bridge.py").read_text(encoding="utf-8")
    assert "sent_ids.discard(message.id)" in src


def test_discord_defaults_to_reaction_mode():
    args = discord_bridge.parse_args(["--server", "https://h", "--channel", "1", "--channel", "2"])
    assert args.mode == "reaction" and args.channel == [1, 2] and args.emoji == "✅"


@pytest.mark.parametrize("mod", [obs_script, discord_bridge])
def test_send_reports_status_without_raising(mod):
    """send() 對真實的 HTTP 伺服器：成功、被拒、連不上都回 (status, 說明)。"""
    seen = {}

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_POST(self):  # noqa: N802
            seen["source"] = self.headers.get("X-Fire-Source")
            seen["body"] = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            code = 401 if self.headers.get("X-Fire-Token") == "bad" else 200
            # 待機中的伺服器回 200，但訊息只是排隊，還沒上螢幕。
            body = {
                "standby": b'{"status": "queued", "reason": "broadcast_standby"}',
                "full": b'{"status": "queued"}',
            }.get(seen["body"]["text"], b"{}")
            self.send_response(code)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *a):
            pass

    srv = http.server.HTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = "http://127.0.0.1:%d" % srv.server_address[1]
    try:
        assert mod.send(mod.build_request(base, "good", "hi")) == (200, "sent")
        assert seen["source"] == mod.SOURCE and seen["body"]["text"] == "hi"
        assert mod.send(mod.build_request(base, "bad", "hi"))[0] == 401
        status, reason = mod.send(mod.build_request(base, "good", "standby"))
        assert status == 200 and reason == mod.QUEUED_STANDBY
        assert mod.send(mod.build_request(base, "good", "full")) == (200, mod.QUEUED_FULL)
    finally:
        srv.shutdown()
        srv.server_close()
    status, reason = mod.send(mod.build_request(base, "good", "hi"), timeout=1)
    assert status == 0 and "could not reach" in reason


@pytest.mark.parametrize("name", ["danmu_obs_hotkeys", "danmu_discord_bridge"])
def test_scripts_never_switch_off_certificate_checks(name):
    src = (EXT_DIR / (name + ".py")).read_text(encoding="utf-8")
    assert "_create_unverified_context" not in src
    assert "CERT_NONE" not in src
    assert "check_hostname = False" not in src
