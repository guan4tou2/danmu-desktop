"""Unified client IP extraction with validation."""

from ipaddress import ip_address

from flask import current_app, request


def get_client_ip() -> str:
    """Extract client IP, with optional X-Forwarded-For trust.

    When TRUST_X_FORWARDED_FOR is enabled, uses the rightmost XFF entry: the
    address our single trusted proxy appended (the same hop ProxyFix's
    ``x_for=1`` picks). The leftmost entry is whatever the client sent, so
    behind an appending proxy (nginx ``$proxy_add_x_forwarded_for``) it could
    be forged to dodge rate limits, bans and the admin IP allowlist. Behind a
    proxy that overwrites the header (Caddy, the production setup) both ends
    are the same address. Invalid entries fall through to remote_addr.
    """
    trust_xff = bool(current_app.config.get("TRUST_X_FORWARDED_FOR", False))
    if trust_xff:
        xff = request.headers.get("X-Forwarded-For", "")
        if xff:
            candidate = xff.split(",")[-1].strip()
            try:
                ip_address(candidate)
                return candidate
            except (ValueError, TypeError):
                pass

    addr = request.remote_addr
    if addr:
        try:
            ip_address(addr)
            return addr
        except (ValueError, TypeError):
            pass
    return "unknown"
