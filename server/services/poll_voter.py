"""Who cast a poll vote, as far as the server can tell.

Votes used to be de-duplicated by the fingerprint the viewer page reports,
so any client could vote again by sending a new string (security review B4).
The server now issues its own random voter cookie and de-duplicates on that.
Clearing cookies still yields a new voter; a per-IP cap per question bounds
that (see ``PollService.vote``), set high because a venue's Wi-Fi often puts
hundreds of phones behind one address.
"""

from __future__ import annotations

import re
import secrets
from typing import Optional, Tuple

from flask import current_app, request

COOKIE_NAME = "danmu_voter"
COOKIE_MAX_AGE = 7 * 24 * 3600
_TOKEN_RE = re.compile(r"^[0-9a-f]{32}$")


def voter_identity() -> Tuple[str, Optional[str]]:
    """Return (voter_id, new_token). new_token is set when a cookie must be issued."""
    token = request.cookies.get(COOKIE_NAME, "")
    if _TOKEN_RE.match(token):
        return "c:" + token, None
    token = secrets.token_hex(16)
    return "c:" + token, token


def attach_cookie(response, new_token: Optional[str]):
    """Issue the voter cookie on *response* when voter_identity() made one."""
    if new_token:
        response.set_cookie(
            COOKIE_NAME,
            new_token,
            max_age=COOKIE_MAX_AGE,
            httponly=True,
            samesite="Lax",
            secure=bool(current_app.config.get("SESSION_COOKIE_SECURE", False)),
        )
    return response


def votes_per_ip_cap() -> int:
    return int(current_app.config.get("POLL_VOTES_PER_IP", 300))
