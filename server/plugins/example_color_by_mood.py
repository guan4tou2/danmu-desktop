"""Example plugin: changes danmu color based on text sentiment."""

from server.services.plugin_manager import DanmuPlugin

# Simple keyword-based sentiment (no external dependencies needed)
_POSITIVE = {"love", "great", "awesome", "nice", "good", "happy", "yes", "wow", "cool"}
_NEGATIVE = {"hate", "bad", "ugly", "no", "worst", "terrible", "awful", "sad", "angry"}
_EXCITED = {"!!!", "omg", "lol", "lmao", "haha", "xd", "poggers", "pog"}


class ColorByMoodPlugin(DanmuPlugin):
    name = "example_color_by_mood"
    version = "1.1.0"
    description = (
        "Auto-colors danmu based on text mood (green=positive, red=negative, yellow=excited)"
    )
    priority = 80  # runs before loggers but after filters

    settings_schema = [
        {
            "key": "excited",
            "type": "color",
            "default": "FFD700",
            "label": {
                "zh": "興奮的顏色",
                "en": "Excited colour",
                "ja": "興奮の色",
                "ko": "신남 색상",
            },
        },
        {
            "key": "positive",
            "type": "color",
            "default": "00FF88",
            "label": {
                "zh": "正面的顏色",
                "en": "Positive colour",
                "ja": "ポジティブの色",
                "ko": "긍정 색상",
            },
        },
        {
            "key": "negative",
            "type": "color",
            "default": "FF4444",
            "label": {
                "zh": "負面的顏色",
                "en": "Negative colour",
                "ja": "ネガティブの色",
                "ko": "부정 색상",
            },
        },
        {
            "key": "override_chosen",
            "type": "bool",
            "default": False,
            "label": {
                "zh": "觀眾自選的顏色也改掉",
                "en": "Recolour messages whose colour the viewer chose",
                "ja": "視聴者が選んだ色も変える",
                "ko": "시청자가 고른 색도 바꾸기",
            },
        },
    ]

    def on_fire(self, context):
        settings = self.settings
        text = context.get("text", "").lower()
        words = set(text.split())

        # By default only recolour messages left at the default white.
        if (
            not settings["override_chosen"]
            and context.get("color")
            and context["color"] != "FFFFFF"
        ):
            return context

        if words & _EXCITED or any(k in text for k in _EXCITED):
            context["color"] = settings["excited"]
        elif words & _POSITIVE:
            context["color"] = settings["positive"]
        elif words & _NEGATIVE:
            context["color"] = settings["negative"]

        return context
