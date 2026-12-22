"""連線憑證：匯出時剝除、還原時合併，並交給各自的服務寫入。

測試 patch ``_merge_credential`` 與 ``datetime`` 時，目標是本模組；restore
模組透過 ``credentials._merge_credential`` 呼叫，所以 patch 對預覽與套用兩邊
都生效。
"""

from __future__ import annotations

import glob
import json
import logging
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from .. import atomic_file
from .areas import _same_file, _skip

# 沿用拆分前的 logger 名稱（server.services.backup）。
logger = logging.getLogger(__package__)

# ── connection credentials ───────────────────────────────────────────────────
#
# By default an export leaves out the credentials other systems use to talk to
# this server: the /fire integration token, the display WebSocket token, and
# each outbound webhook's signing secret and URL (Discord/Slack URLs are
# themselves secrets). Everything else in those files is kept. Restoring such
# a backup keeps the credentials the target server already has.
#
# Which file is a credential file is decided only by what this server knows:
# the store each credential service reads and writes. Nothing in an uploaded
# archive can declare another file to be one. In an archive the stores always
# have the names in _CREDENTIAL_ARCS, whatever they are called locally
# (WEBHOOKS_PATH can rename or move the webhook store), and a restore hands
# them to the service, which writes its own configured store under its own
# lock.

CREDENTIALS_INCLUDED = "included"
CREDENTIALS_OMITTED = "omitted"
SKIP_WEBHOOK_NO_CREDENTIALS = "webhook_no_credentials"
SKIP_WEBHOOK_INVALID = "webhook_invalid"
SKIP_CREDENTIAL_INVALID = "credential_invalid"
SKIP_WEBHOOK_STORE_MISMATCH = "webhook_store_mismatch"

MERGE_WEBHOOK_UPDATED = "webhook_updated"
MERGE_WEBHOOK_KEPT = "webhook_kept"
MERGE_UNREADABLE_KEPT = "unreadable_file_kept"
MERGE_FIRE_TOKEN_LEGACY = "fire_token_legacy_ignored"
MERGE_WS_AUTH_OFF = "ws_auth_turned_off"

# kind → its path inside an archive
_CREDENTIAL_ARCS = {
    "fire_token": "runtime/fire_token.json",
    "ws_auth": "runtime/ws_auth.json",
    "webhooks": "runtime/webhooks.json",
}
_ARC_KINDS = {arc: kind for kind, arc in _CREDENTIAL_ARCS.items()}
# Lower-cased store archive names. A member whose name matches one of these
# case-insensitively but not exactly is a case variant of a credential store:
# on a case-insensitive filesystem it is that physical file, so writing it as
# a plain runtime file would overwrite the store and bypass the credential
# merge. Such members are refused outright, on every filesystem.
_ARC_KINDS_CASEFOLD = {arc.casefold() for arc in _ARC_KINDS}


def _credential_stores() -> Dict[str, Path]:
    """kind → the file its service reads and writes, as configured now."""
    from .. import fire_token, webhook, ws_auth

    return {
        "fire_token": Path(fire_token._STATE_FILE),
        "ws_auth": Path(ws_auth._state.path),
        "webhooks": Path(webhook._WEBHOOKS_FILE),
    }


def _store_kind(path: Path, stores: Dict[str, Path]) -> Optional[str]:
    """Which credential store *path* is, if any — same-file, not string match."""
    for kind, store in stores.items():
        if _same_file(path, store):
            return kind
    return None


def _strip_fire_token(obj: Any) -> Any:
    if not isinstance(obj, dict):
        raise ValueError("fire_token.json is not an object")
    return {**obj, "token": ""}


def _strip_ws_auth(obj: Any) -> Any:
    if not isinstance(obj, dict):
        raise ValueError("ws_auth.json is not an object")
    return {**obj, "token": ""}


def _strip_webhooks(obj: Any) -> Any:
    if not isinstance(obj, list):
        raise ValueError("webhooks.json is not a list")
    return [{**h, "url": "", "secret": ""} for h in obj if isinstance(h, dict)]


def _looks_like_webhook_list(obj: Any) -> bool:
    """Whether *obj* holds webhook entries.

    Used to catch a webhook store that travels under a non-standard name
    (an older backup, or a leftover of a renamed WEBHOOKS_PATH) so its URLs
    and secrets are not exported raw or restored as a plain file. One entry
    that is a dict carrying both ``url`` and ``events`` is enough: the
    service loads the good entries of a partly bad list, so a list with one
    real hook and one broken entry still carries a credential. No other
    runtime list (filter_rules, api_tokens) has entries with both keys, so
    ordinary runtime JSON is never mistaken for it.
    """
    if not isinstance(obj, list):
        return False
    return any(isinstance(h, dict) and "url" in h and "events" in h for h in obj)


# What reading untrusted JSON can raise: bad syntax or encoding (ValueError
# covers JSONDecodeError and UnicodeDecodeError), and RecursionError for a
# document nested deeper than the parser's stack.
_JSON_ERRORS = (ValueError, RecursionError)


def _is_webhook_payload(data: bytes) -> bool:
    """Whether raw bytes parse as a webhook list (see _looks_like_webhook_list)."""
    try:
        return _looks_like_webhook_list(json.loads(data.decode("utf-8")))
    except _JSON_ERRORS:
        return False


def _note(path: str, code: str, reason: str) -> Dict[str, str]:
    return {"path": path, "code": code, "reason": reason}


# Each merge takes the backup's content and the service's live state (the
# state it enforces now, not whatever happens to be on disk), and returns
# (merged, skipped, notes). A backup that actually carries a credential is
# authoritative for that store; a credential-free backup — the manifest says
# omitted, or the credential fields are empty — keeps what the target already
# has. Either way a credential the target holds is never blanked just because
# the backup does not carry it.


def _merge_fire_token(incoming: Any, current: Optional[Dict[str, Any]], path: str, omitted: bool):
    from .. import fire_token

    if not isinstance(incoming, dict):
        raise ValueError("fire_token.json is not an object")
    notes: List[Dict[str, str]] = []
    if incoming.get("token") and incoming.get("format") != fire_token._FORMAT:
        # A token from before the current format is never honoured; such a
        # backup counts as carrying no token.
        notes.append(
            _note(path, MERGE_FIRE_TOKEN_LEGACY, "token predates the current format, not restored")
        )
    elif incoming.get("token") and not omitted:
        return dict(incoming), [], notes
    merged = {**incoming, "format": fire_token._FORMAT}
    if current is not None and current.get("token"):
        # Credential and its on/off switch both stay as they are here.
        merged.update(
            token=current["token"],
            enabled=bool(current.get("enabled", False)),
            rotated_at=current.get("rotated_at", 0.0),
            created_at=current.get("created_at", 0.0),
        )
    else:
        merged.update(token="", enabled=False)
    return merged, [], notes


def _merge_ws_auth(incoming: Any, current: Optional[Dict[str, Any]], path: str, omitted: bool):
    if not isinstance(incoming, dict):
        raise ValueError("ws_auth.json is not an object")
    merged = dict(incoming)
    if not (incoming.get("token") and not omitted):
        merged["token"] = str((current or {}).get("token") or "")
        if merged.get("require_token") and not merged["token"]:
            # Token auth stays on, as in the backup: never write "required
            # but no token", which the loader would turn into auth off.
            import secrets

            merged["token"] = secrets.token_urlsafe(24)
    notes: List[Dict[str, str]] = []
    if current and current.get("require_token") and not merged.get("require_token", True):
        notes.append(_note(path, MERGE_WS_AUTH_OFF, "display token requirement will be turned off"))
    return merged, [], notes


def _normalize_backup_hooks(incoming: Any, path: str):
    """Each backup hook as the service would load it; unusable ones skipped."""
    from .. import webhook

    if not isinstance(incoming, list):
        raise ValueError("webhooks.json is not a list")
    hooks: List[Dict[str, Any]] = []
    skipped: List[Dict[str, str]] = []
    for index, entry in enumerate(incoming):
        try:
            hooks.append(webhook._load_entry(entry).to_dict())
        except (TypeError, ValueError) as exc:
            hook_id = entry.get("id") if isinstance(entry, dict) else None
            label = hook_id if isinstance(hook_id, str) and hook_id else f"#{index + 1}"
            skipped.append(
                _skip(f"{path} ({label})", SKIP_WEBHOOK_INVALID, f"invalid webhook: {exc}")
            )
    return hooks, skipped


def _merge_webhooks(
    incoming: Any, current: Optional[List[Dict[str, Any]]], path: str, omitted: bool
):
    hooks, skipped = _normalize_backup_hooks(incoming, path)
    current_hooks = list(current or [])
    by_id = {h.get("id"): h for h in current_hooks if h.get("id")}
    notes: List[Dict[str, str]] = []

    def label(hook):
        return f"{path} ({hook.get('id', '?')})"

    def no_credentials(hook):
        skipped.append(
            _skip(
                label(hook),
                SKIP_WEBHOOK_NO_CREDENTIALS,
                "webhook URL and secret are not in this backup or on this server",
            )
        )

    if not omitted and any(h.get("url") for h in hooks):
        # A backup that carries credentials is authoritative for the list.
        # A hook in it with a URL is taken as is (an empty secret is a valid
        # unsigned webhook); one without a URL can only take this server's
        # URL and secret by id, never keep a secret with no destination.
        out = []
        for hook in hooks:
            if hook.get("url"):
                out.append(hook)
                continue
            existing = by_id.get(hook.get("id"))
            if existing is None or not existing.get("url"):
                no_credentials(hook)
                continue
            out.append({**hook, "url": existing["url"], "secret": existing.get("secret", "")})
        return out, skipped, notes

    # Credential-free: every hook this server has stays. A matching hook takes
    # the backup's settings and keeps its own URL and secret; a hook only in
    # the backup cannot be created without a URL.
    incoming_by_id = {h.get("id"): h for h in hooks if h.get("id")}
    out = []
    for existing in current_hooks:
        update = incoming_by_id.get(existing.get("id"))
        if update is None:
            out.append(existing)
            notes.append(_note(label(existing), MERGE_WEBHOOK_KEPT, "kept, not in this backup"))
            continue
        out.append({**update, "url": existing.get("url", ""), "secret": existing.get("secret", "")})
        notes.append(
            _note(label(existing), MERGE_WEBHOOK_UPDATED, "settings updated, URL and secret kept")
        )
    for hook in hooks:
        if hook.get("id") not in by_id:
            no_credentials(hook)
    return out, skipped, notes


# kind: (strip for export, merge on restore)
_CREDENTIAL_KINDS = {
    "fire_token": (_strip_fire_token, _merge_fire_token),
    "ws_auth": (_strip_ws_auth, _merge_ws_auth),
    "webhooks": (_strip_webhooks, _merge_webhooks),
}


def _service_view(kind: str, raw: Any) -> Tuple[Any, bool]:
    """(what the service makes of *raw*, whether it cannot use all of it)."""
    from .. import fire_token, webhook, ws_auth

    if kind == "fire_token":
        try:
            state = fire_token.parse_state(raw)
        except ValueError:
            return None, True
        # None: a token from before the current format, which the service
        # ignores — a file it does not recognise, kept aside like a damaged one.
        return state, state is None
    if kind == "ws_auth":
        try:
            return ws_auth._normalize(raw), False
        except ValueError:
            return None, True
    if not isinstance(raw, list):
        return None, True
    hooks, partial = [], False
    for entry in raw:
        try:
            hooks.append(webhook._load_entry(entry).to_dict())
        except (TypeError, ValueError):
            partial = True
    return hooks, partial


def _target_state(kind: str, target: Path) -> Tuple[Any, bool]:
    """(service view of the target's store or None, whether the file exists
    but the service cannot use all of it — then it is kept aside first)."""
    if not target.exists():
        return None, False
    try:
        raw = json.loads(target.read_text(encoding="utf-8"))
    except (OSError, *_JSON_ERRORS):
        return None, True
    return _service_view(kind, raw)


def _validated(kind: str, merged: Any) -> Any:
    """*merged* as the service would load it; ValueError if it would not."""
    from .. import fire_token, webhook, ws_auth

    if kind == "fire_token":
        state = fire_token.parse_state(merged)
        if state is None:
            raise ValueError("fire token predates the current format")
        return state
    if kind == "ws_auth":
        return ws_auth._normalize(merged)
    if not isinstance(merged, list):
        raise ValueError("webhooks.json is not a list")
    try:
        return [webhook._load_entry(h).to_dict() for h in merged]
    except TypeError as exc:
        raise ValueError(str(exc)) from exc


class _CredentialRefused(Exception):
    """The backup's credential file cannot become a state the service loads."""

    def __init__(self, skip: Dict[str, str]):
        super().__init__(skip["reason"])
        self.skip = skip


class _PreserveFailed(Exception):
    """An unusable store could not be copied aside, so it is not overwritten."""


def _merge_credential(kind: str, incoming: Any, current: Any, path: str, omitted: bool):
    """(validated merged state, skipped, notes); _CredentialRefused if unusable."""
    try:
        merged, skipped, notes = _CREDENTIAL_KINDS[kind][1](incoming, current, path, omitted)
        return _validated(kind, merged), skipped, notes
    except (TypeError, ValueError, AttributeError, OverflowError, RecursionError) as exc:
        raise _CredentialRefused(
            _skip(path, SKIP_CREDENTIAL_INVALID, f"not a state this server can load: {exc}")
        ) from exc


def _preserve_unreadable(target: Path) -> Optional[Path]:
    """Copy an unusable credential file aside before it is overwritten.

    Same naming as JsonState's keep_unreadable_file
    (``<name>.corrupt-<UTC timestamp>``). An existing copy with identical
    bytes is reused; a different file never replaces an earlier copy, even
    within the same second. Owner-only, since the bytes may hold a credential.
    """
    try:
        data = target.read_bytes()
    except OSError as exc:
        logger.warning("backup: cannot copy unreadable %s: %s", target, exc)
        return None
    prefix = f"{target.name}.corrupt-"
    for existing in sorted(target.parent.glob(glob.escape(prefix) + "*")):
        try:
            if existing.is_file() and existing.read_bytes() == data:
                return existing
        except OSError:
            continue
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    copy = target.with_name(prefix + stamp)
    n = 1
    while copy.exists() or copy.is_symlink():
        copy = target.with_name(f"{prefix}{stamp}-{n}")
        n += 1
    try:
        atomic_file.write_atomic(copy, data, 0o600)
    except OSError as exc:
        logger.warning("backup: cannot copy unreadable %s: %s", target, exc)
        return None
    logger.warning("backup: kept unreadable %s as %s before restoring it", target, copy)
    return copy


def _webhooks_live() -> List[Dict[str, Any]]:
    """The webhook service's current list (unredacted), under its lock."""
    from .. import webhook

    svc = webhook.WebhookService()
    with svc._lock:
        return [h.to_dict() for h in svc._hooks.values()]


def _live_current(kind: str, disk_current: Any) -> Any:
    """The merge base: the state the service enforces now, not the file.

    Reading the service's in-memory state (rather than re-reading the file)
    is what stops a corrupt or stale on-disk copy from tricking a restore into
    blanking a credential the server is still using, or into silently turning
    an on switch off. Read-only and non-seeding: safe in a dry-run preview and,
    for ws_auth, reentrant inside ``replace``. Falls back to the disk view only
    when the service has nothing loaded, which means the file is also the
    effective state.
    """
    from .. import fire_token, ws_auth

    if kind == "fire_token":
        return dict(fire_token._state) if fire_token._state is not None else disk_current
    if kind == "ws_auth":
        return ws_auth._state.current()
    return _webhooks_live()


def _restore_credential(kind: str, incoming: Any, path: str, omitted: bool, target: Path):
    """Merge and write one credential store through its service.

    The service runs ``build`` under its own write lock: read what it has
    now, merge, keep an unusable file aside, then it writes the file and
    swaps its in-memory state. Nothing else can write that store in
    between. Returns (skipped, notes); raises _CredentialRefused,
    _PreserveFailed or OSError, leaving the store as it was.
    """
    from .. import fire_token, webhook, ws_auth

    result: Dict[str, Any] = {}

    def build(live: Optional[List[Dict[str, Any]]] = None):
        # Whether the on-disk file must be kept aside is decided from disk; a
        # corrupt file is copied aside *before* the live state is read, so a
        # non-seeding read can never overwrite its bytes first.
        disk_current, unusable = _target_state(kind, target)
        if unusable:
            copy = _preserve_unreadable(target)
            if copy is None:
                raise _PreserveFailed()
        # The merge base is the service's live state. For webhooks the service
        # hands its own list in as ``live``; the others read it here.
        current = live if live is not None else _live_current(kind, disk_current)
        merged, skipped, notes = _merge_credential(kind, incoming, current, path, omitted)
        if unusable:
            notes.append(_note(path, MERGE_UNREADABLE_KEPT, f"unreadable file kept as {copy.name}"))
        result["skipped"], result["notes"] = skipped, notes
        return merged

    if kind == "fire_token":
        fire_token.restore(build)
    elif kind == "ws_auth":
        ws_auth._state.replace(build)
    else:
        webhook.WebhookService().restore_hooks(build)
    return result["skipped"], result["notes"]
