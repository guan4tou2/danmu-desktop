"""Danmu bridge for Discord.

Puts messages from Discord channels on the danmu screen. By default a message
goes up only after a moderator (anyone with "Manage Messages" in that channel)
reacts to it with the approve emoji; --mode all forwards every message.

Run it on any computer that can reach both Discord and the danmu server:

    pip install "discord.py>=2.3"
    export DISCORD_BOT_TOKEN=...   # Discord Developer Portal > your app > Bot
    export DANMU_FIRE_TOKEN=...    # danmu admin > Integrations
    python danmu_discord_bridge.py --server https://danmu.example.com --channel 123456789012345678

The bot needs the "Message Content" privileged intent (Developer Portal >
Bot) and, in the channel, the View Channel and Read Message History
permissions. Messages go through the server's filters and moderation like
any other message.
"""

import argparse
import json
import os
import ssl
import sys
import urllib.error
import urllib.request

SOURCE = "discord"
MAX_TEXT = 100
MAX_NICK = 20
DEFAULT_EMOJI = "✅"  # ✅

# ── Pure helpers (no discord.py needed: unit-tested on their own) ─────────


def danmu_text(content):
    """Discord message text → danmu text, or "" when nothing is left to show."""
    text = " ".join((content or "").split())
    return text[:MAX_TEXT]


def should_forward_reaction(emoji, wanted, can_manage, already_sent):
    """Reaction mode: forward once, on the approve emoji, from a moderator."""
    return emoji == wanted and can_manage and not already_sent


def build_request(server, token, text, nickname=""):
    server = (server or "").strip().rstrip("/")
    if not server.startswith(("https://", "http://")):
        raise ValueError("--server must start with https:// or http://")
    body = {"text": text}
    nickname = (nickname or "").strip()[:MAX_NICK]
    if nickname:
        body["nickname"] = nickname
    headers = {
        "Content-Type": "application/json",
        "X-Fire-Token": (token or "").strip(),
        "X-Fire-Source": SOURCE,
        "User-Agent": "danmu-discord/1.0",
    }
    return urllib.request.Request(
        server + "/fire", data=json.dumps(body).encode("utf-8"), headers=headers, method="POST"
    )


def explain(status):
    return {
        200: "sent",
        202: "held for review",
        400: "blocked by a filter rule or not accepted",
        401: "the Fire Token was rejected (regenerated or revoked?)",
        403: "refused by the server",
        409: "the screen is stopped",
        429: "too many messages, slow down",
        503: "no display is connected",
    }.get(status, "HTTP %s" % status)


QUEUED_STANDBY = "queued: the screen is on standby, it shows once the host starts the display"
QUEUED_FULL = "queued: the screen is full, it shows when there is room"


def describe(status, body=b""):
    """explain(), except that a 200 whose body says "queued" is not on screen yet:
    the display is on standby, or the screen is full and the message waits."""
    if status == 200:
        try:
            data = json.loads(body or b"{}")
        except ValueError:
            data = {}
        if isinstance(data, dict) and data.get("status") == "queued":
            return QUEUED_STANDBY if data.get("reason") == "broadcast_standby" else QUEUED_FULL
    return explain(status)


def send(request, cafile="", timeout=5.0):
    """Send one request. Returns (status, reason). Never raises."""
    context = None
    if request.full_url.startswith("https://"):
        # Self-signed servers: pass the server's certificate with --cafile
        # instead of switching verification off.
        context = ssl.create_default_context(cafile=cafile or None)
    try:
        with urllib.request.urlopen(request, timeout=timeout, context=context) as resp:
            return resp.status, describe(resp.status, resp.read(4096))
    except urllib.error.HTTPError as exc:
        return exc.code, explain(exc.code)
    except (urllib.error.URLError, OSError, ValueError) as exc:
        return 0, "could not reach the server (%s)" % getattr(exc, "reason", exc)


def parse_args(argv=None):
    p = argparse.ArgumentParser(description="Forward Discord messages to the danmu screen.")
    p.add_argument(
        "--server", required=True, help="danmu server address, e.g. https://danmu.example.com"
    )
    p.add_argument(
        "--channel",
        required=True,
        action="append",
        type=int,
        help="Discord channel id to watch (repeat for more channels)",
    )
    p.add_argument(
        "--mode",
        choices=("reaction", "all"),
        default="reaction",
        help="reaction: only messages a moderator approves (default); all: every message",
    )
    p.add_argument(
        "--emoji", default=DEFAULT_EMOJI, help="approve emoji for reaction mode (default ✅)"
    )
    p.add_argument("--cafile", default="", help="server certificate, for a self-signed server")
    p.add_argument("--no-names", action="store_true", help="do not show the Discord display name")
    return p.parse_args(argv)


# ── Discord glue ──────────────────────────────────────────────────────────


def main(argv=None):  # pragma: no cover - needs a live Discord bot
    args = parse_args(argv)
    bot_token = os.environ.get("DISCORD_BOT_TOKEN", "").strip()
    fire_token = os.environ.get("DANMU_FIRE_TOKEN", "").strip()
    if not bot_token or not fire_token:
        sys.exit("Set DISCORD_BOT_TOKEN and DANMU_FIRE_TOKEN first.")
    build_request(args.server, fire_token, "check")  # validate --server early

    try:
        import asyncio

        import discord
    except ImportError:
        sys.exit('discord.py is not installed: pip install "discord.py>=2.3"')

    channels = set(args.channel)
    sent_ids = set()
    intents = discord.Intents.default()
    intents.message_content = True
    client = discord.Client(intents=intents)

    async def forward(message):
        text = danmu_text(message.clean_content)
        if not text or message.id in sent_ids:
            return
        if len(sent_ids) > 10000:  # long sessions: forget the oldest batch
            sent_ids.clear()
        sent_ids.add(message.id)
        name = "" if args.no_names else message.author.display_name
        req = build_request(args.server, fire_token, text, name)
        status, reason = await asyncio.to_thread(send, req, args.cafile)
        print("[%s] %s: %s" % (reason, name or "-", text[:40]), flush=True)
        if status not in (200, 202):
            # Not on screen (no display, stopped, rate limited, ...): react
            # again later to retry.
            sent_ids.discard(message.id)
        if status == 401:
            print("Stopping: generate a new Fire Token and restart.", file=sys.stderr)
            await client.close()

    @client.event
    async def on_ready():
        print(
            "Connected as %s, watching %d channel(s), mode=%s"
            % (client.user, len(channels), args.mode)
        )

    @client.event
    async def on_message(message):
        if args.mode == "all" and message.channel.id in channels and not message.author.bot:
            await forward(message)

    @client.event
    async def on_raw_reaction_add(payload):
        if args.mode != "reaction" or payload.channel_id not in channels or payload.member is None:
            return
        channel = client.get_channel(payload.channel_id)
        if channel is None:
            return
        can_manage = channel.permissions_for(payload.member).manage_messages
        if not should_forward_reaction(
            str(payload.emoji), args.emoji, can_manage, payload.message_id in sent_ids
        ):
            return
        message = await channel.fetch_message(payload.message_id)
        if not message.author.bot:
            await forward(message)

    client.run(bot_token, log_handler=None)


if __name__ == "__main__":  # pragma: no cover
    main()
