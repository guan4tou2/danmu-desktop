"""Example plugin: counts danmu and announces every Nth one."""

from server.services.plugin_manager import DanmuPlugin


class WordCounterPlugin(DanmuPlugin):
    name = "example_word_counter"
    version = "1.1.0"
    description = "Tracks total danmu count and appends milestone markers"
    priority = 150

    settings_schema = [
        {
            "key": "every",
            "type": "number",
            "integer": True,
            "default": 100,
            "min": 10,
            "max": 100000,
            "label": {
                "zh": "每幾則宣布一次",
                "en": "Announce every",
                "ja": "何件ごとに知らせるか",
                "ko": "몇 개마다 알릴지",
            },
        },
        {
            "key": "message",
            "type": "text",
            "default": "\U0001f389 Milestone! {count} danmu sent!",
            "max_length": 100,
            "label": {
                "zh": "宣布內容",
                "en": "Announcement",
                "ja": "お知らせの内容",
                "ko": "알림 내용",
            },
            "help": {
                "zh": "{count} 會換成目前的則數。",
                "en": "{count} is replaced with the current count.",
                "ja": "{count} は現在の件数に置き換わります。",
                "ko": "{count}는 현재 개수로 바뀝니다.",
            },
        },
        {
            "key": "color",
            "type": "color",
            "default": "FFD700",
            "label": {
                "zh": "宣布顏色",
                "en": "Announcement colour",
                "ja": "お知らせの色",
                "ko": "알림 색상",
            },
        },
    ]

    def on_startup(self):
        self._count = 0

    def on_fire(self, context):
        self._count = getattr(self, "_count", 0) + 1
        settings = self.settings

        if self._count % settings["every"] == 0:
            import threading

            payload = {
                "text": settings["message"].replace("{count}", str(self._count)),
                "color": settings["color"],
                "size": 60,
                "speed": 3,
                "opacity": 100,
            }

            def _announce():
                from server.services import messaging

                messaging.forward_to_ws_server(payload)

            threading.Timer(0.5, _announce).start()

        return context
