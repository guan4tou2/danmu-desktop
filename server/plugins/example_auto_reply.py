"""Example plugin: auto-replies a welcome message when someone says hello.

Shows how a plugin declares a settings form (``settings_schema``) and reads
it back with ``self.settings``; the admin edits the values on the Plugins
page.
"""

from server.services.plugin_manager import DanmuPlugin


class AutoReplyPlugin(DanmuPlugin):
    name = "example_auto_reply"
    version = "1.1.0"
    description = "Auto-replies welcome message when someone says hello"
    priority = 200  # runs after other plugins

    settings_schema = [
        {
            "key": "triggers",
            "type": "text",
            "default": "hello, hi, hey",
            "max_length": 300,
            "label": {
                "zh": "觸發詞",
                "en": "Trigger words",
                "ja": "トリガー語",
                "ko": "트리거 단어",
            },
            "help": {
                "zh": "用逗號分隔；整則訊息等於其中一個詞才回覆，不分大小寫。",
                "en": (
                    "Comma-separated. Replies only when the whole message is one of them;"
                    " case does not matter."
                ),
                "ja": "カンマ区切り。メッセージ全体がどれかと一致したときだけ返信します（大文字小文字は区別しません）。",
                "ko": "쉼표로 구분합니다. 메시지 전체가 그중 하나와 같을 때만 답장하며 대소문자는 구분하지 않습니다.",
            },
        },
        {
            "key": "reply",
            "type": "text",
            "default": "Welcome! \U0001f389",
            "max_length": 100,
            "label": {"zh": "回覆內容", "en": "Reply text", "ja": "返信内容", "ko": "답장 내용"},
        },
        {
            "key": "color",
            "type": "color",
            "default": "FFD700",
            "label": {"zh": "回覆顏色", "en": "Reply colour", "ja": "返信の色", "ko": "답장 색상"},
        },
        {
            "key": "delay",
            "type": "number",
            "default": 1,
            "min": 0,
            "max": 10,
            "step": 0.5,
            "label": {
                "zh": "延遲（秒）",
                "en": "Delay (seconds)",
                "ja": "遅延（秒）",
                "ko": "지연(초)",
            },
        },
    ]

    def on_fire(self, context):
        settings = self.settings
        triggers = {t.strip().lower() for t in settings["triggers"].split(",") if t.strip()}
        text = context.get("text", "").strip().lower()
        if text and text in triggers and settings["reply"].strip():
            import threading

            payload = {
                "text": settings["reply"],
                "color": settings["color"],
                "size": 50,
                "speed": 4,
                "opacity": 100,
            }

            def _reply():
                from server.services import messaging

                messaging.forward_to_ws_server(payload)

            threading.Timer(settings["delay"], _reply).start()
        return context
