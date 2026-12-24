"""還原：讀取上傳的 tar.gz、預覽（dry run），再逐檔套用。

``_merge_credential`` 一律經由 ``credentials`` 模組屬性呼叫，讓測試 patch
``credentials._merge_credential`` 時預覽與套用都走同一個函式。
"""

from __future__ import annotations

import io
import json
import logging
import tarfile
from pathlib import Path
from typing import Any, Callable, Dict, List

from .. import code_policy
from . import credentials
from .areas import (
    SKIP_BAD_CONTENT,
    SKIP_CODE_DISABLED,
    SKIP_NOT_BACKUP_FILE,
    SKIP_READ_FAILED,
    SKIP_TOO_LARGE,
    SKIP_UNSAFE_PATH,
    _Area,
    _check_member,
    _same_file,
    _skip,
)
from .credentials import (
    _ARC_KINDS,
    _ARC_KINDS_CASEFOLD,
    _CREDENTIAL_ARCS,
    _JSON_ERRORS,
    CREDENTIALS_INCLUDED,
    CREDENTIALS_OMITTED,
    MERGE_UNREADABLE_KEPT,
    SKIP_WEBHOOK_STORE_MISMATCH,
    _credential_stores,
    _CredentialRefused,
    _is_webhook_payload,
    _live_current,
    _note,
    _PreserveFailed,
    _restore_credential,
    _store_kind,
    _target_state,
)
from .export import _write_file

# 沿用拆分前的 logger 名稱（server.services.backup）。
logger = logging.getLogger(__package__)

_MAX_IMPORT_SIZE = 64 * 1024 * 1024  # 64 MB — same cap as the asset pack
# Every file is read into memory before anything is written, so the unpacked
# total is capped as well (a small .tar.gz can expand a lot).
_MAX_UNPACKED_SIZE = 160 * 1024 * 1024
_MAX_FILE_COUNT = 2000  # refuse pathologically large tarballs


def _content_refusal(area: _Area, name: str, data: bytes):
    """Why a file's content is refused, or None. The same checks the matching
    admin upload makes, so a backup cannot place what an upload could not."""
    if area.max_size and len(data) > area.max_size:
        return _skip(name, SKIP_TOO_LARGE, f"over {area.max_size} bytes")
    if area.mime is not None:
        import magic

        ext = "." + name.rsplit(".", 1)[-1].lower()
        allowed = area.mime.get(ext, frozenset())
        if magic.from_buffer(data[:2048], mime=True) not in allowed:
            return _skip(name, SKIP_BAD_CONTENT, "content does not match its type")
    if area.label == "fonts" and data[:4] not in (b"\x00\x01\x00\x00", b"true"):
        return _skip(name, SKIP_BAD_CONTENT, "not a TrueType font")
    if area.label == "themes":
        import yaml

        try:
            parsed = yaml.safe_load(data.decode("utf-8"))
        except (ValueError, yaml.YAMLError, RecursionError):
            parsed = None
        if not isinstance(parsed, dict):
            return _skip(name, SKIP_BAD_CONTENT, "not a theme file")
    if area.label == "records":
        try:
            data.decode("utf-8")
        except UnicodeDecodeError:
            return _skip(name, SKIP_BAD_CONTENT, "not a text file")
    return None


# Services that cache a restored runtime file and must re-read it once the
# restore has written it: archive path → reload callable. Credential stores
# are not listed — their services swap in the restored state themselves, in
# the same locked step as the write (_restore_credential).
#
# Currently empty, so every other restored runtime file keeps being served
# from the copy its service loaded at startup until the server restarts; the
# restore reports that as ``restart_required`` (see DEPLOYMENT.md). The block
# rules file is not listed either: the filter engine replaces and reloads it
# itself (_restore_block_rules), like the credential stores.
_RELOAD_AFTER_RESTORE: Dict[str, Callable[[], None]] = {}


def _is_block_rules_file(target: Path) -> bool:
    from .. import filter_engine as rules

    return _same_file(target, Path(rules.filter_engine.path))


def _count_session_rules(data: bytes) -> int:
    """封鎖規則檔裡期限是「到本場次結束」的條數；讀不懂就是 0（還原時會另外報錯）。"""
    try:
        parsed = json.loads(data.decode("utf-8"))
    except (ValueError, RecursionError):
        return 0
    if not isinstance(parsed, list):
        return 0
    return sum(1 for e in parsed if isinstance(e, dict) and e.get("lifetime") == "session")


def _restore_block_rules(data: bytes) -> None:
    """Hand the block rules file to the filter engine.

    The engine swaps the file and reloads it inside its own mutation lock, so
    an admin edit committed in between cannot write the pre-restore list back
    over the restored file, and undoes the swap if the content will not load.
    Raises whatever the engine raises (ValueError for content it refuses,
    RuleSaveError when the file cannot be written).
    """
    from .. import filter_engine as rules

    rules.restore_rules_file(data)


def _is_scheduler_file(target: Path) -> bool:
    from ..scheduler import _state

    return _same_file(target, Path(_state.path))


def _restore_scheduler(data: bytes) -> None:
    """Hand the scheduled jobs to the scheduler, which swaps the file and
    re-arms the jobs under its own lock. A running job saves its whole live
    list on every send, so a file written here would not survive."""
    from ..scheduler import scheduler_service

    scheduler_service.restore_file(data)


# Archive areas whose files a running server has already read into memory:
# runtime state (settings, rules, layers, widgets, …) and plugin code, both
# the built-in and the uploaded directory. Effects are not listed: they are
# reloaded when their file changes.
_CACHED_UNTIL_RESTART = ("runtime/", "plugins/", "user_plugins/", "records/")


def unpack(tarball_bytes: bytes, dry_run: bool = True) -> Dict[str, Any]:
    """Inspect (and optionally apply) a backup tarball.

    Returns a dict with:
        ok: bool                   — overall validity
        manifest: dict | None      — parsed manifest.json (if present)
        members: [{ path, size, label }]
        applied: int               — number of files written (0 if dry_run)
        skipped: [{ path, code, reason }] — files refused, with a reason code
        merged: [{ path, code, reason }]  — credential merges worth showing
        errors: [str]              — "write …": that file was not written;
                                     "reload …": written, but the running
                                     service did not pick it up
        reload_failed: [str]       — archive paths written but not reloaded
        restart_required: bool     — true when the running server still
                                     holds a pre-restore copy of something
                                     that was written: a file under
                                     _CACHED_UNTIL_RESTART with no reload
                                     hook, or a reload that failed

    Safety rules enforced:
      - total size ≤ 64 MB (160 MB unpacked), file count ≤ 2000
      - per-area size caps and content checks (see _content_refusal)
      - only files an export produces (see _check_member): known area,
        that area's extension and depth, plain path segments, no links
      - plugin files only when ALLOW_PLUGIN_UPLOAD is on
      - never the admin password hash
      - credential stores are recognised by this server's own store paths
        and written by their services; other files are written 0644
    """
    out: Dict[str, Any] = {
        "ok": False,
        "manifest": None,
        "members": [],
        "applied": 0,
        "skipped": [],
        "merged": [],
        "errors": [],
        "reload_failed": [],
        "restart_required": False,
        "session_rules": 0,
    }

    if len(tarball_bytes) > _MAX_IMPORT_SIZE:
        out["errors"].append(f"backup exceeds {_MAX_IMPORT_SIZE // (1024*1024)} MB")
        return out

    try:
        tar = tarfile.open(fileobj=io.BytesIO(tarball_bytes), mode="r:gz")
    except tarfile.TarError as exc:
        out["errors"].append(f"not a valid .tar.gz: {exc}")
        return out

    try:
        members = tar.getmembers()
    except tarfile.TarError as exc:
        out["errors"].append(f"failed to read members: {exc}")
        tar.close()
        return out

    if len(members) > _MAX_FILE_COUNT:
        out["errors"].append(f"backup contains {len(members)} files (> {_MAX_FILE_COUNT})")
        tar.close()
        return out
    unpacked = sum(m.size for m in members if m.isfile())
    if unpacked > _MAX_UNPACKED_SIZE:
        out["errors"].append(f"backup unpacks to more than {_MAX_UNPACKED_SIZE // (1024*1024)} MB")
        tar.close()
        return out

    # Find + parse manifest first (members may be in any order).
    manifest = None
    for m in members:
        if m.name == "manifest.json" and m.isfile():
            try:
                f = tar.extractfile(m)
                if f is None:
                    continue
                manifest = json.loads(f.read().decode("utf-8"))
                break
            except _JSON_ERRORS as exc:
                out["errors"].append(f"manifest.json malformed: {exc}")
                tar.close()
                return out
    out["manifest"] = manifest
    # Older backups have no "credentials" key and always carried them.
    credentials_omitted = (
        isinstance(manifest, dict) and manifest.get("credentials") == CREDENTIALS_OMITTED
    )
    out["credentials"] = CREDENTIALS_OMITTED if credentials_omitted else CREDENTIALS_INCLUDED
    stores = _credential_stores()
    names = {m.name for m in members}

    code_allowed = code_policy.code_upload_allowed()

    # A webhook list can travel under a non-store name (an older backup, or a
    # leftover of a renamed WEBHOOKS_PATH). At most one such stray may stand in
    # for the webhook store, and only when the archive has no real one — the
    # canonical name, or a member that resolves to this server's webhook store.
    stray_webhooks_used = False
    webhooks_store_present = _CREDENTIAL_ARCS["webhooks"] in names
    if not webhooks_store_present:
        for m in members:
            if not m.isfile() or m.issym() or m.islnk():
                continue
            acc, _ = _check_member(m.name)
            if acc is None:
                continue
            a, t = acc
            if (
                a.label == "runtime"
                and _ARC_KINDS.get(m.name) is None
                and m.name.casefold() not in _ARC_KINDS_CASEFOLD
                and _store_kind(t, stores) == "webhooks"
            ):
                webhooks_store_present = True
                break

    # Walk members + collect safe vs skipped lists.
    # (member name, target, data, credential kind, parsed credential content)
    safe_writes: List[tuple] = []
    for m in members:
        if m.name == "manifest.json":
            continue
        if m.issym() or m.islnk():
            out["skipped"].append(_skip(m.name, SKIP_UNSAFE_PATH, "symlink rejected"))
            continue
        if not m.isfile():
            continue

        accepted, refusal = _check_member(m.name)
        if accepted is None:
            out["skipped"].append(refusal)
            continue
        area, target = accepted
        if area.code and not code_allowed:
            out["skipped"].append(
                _skip(m.name, SKIP_CODE_DISABLED, code_policy.UPLOAD_DISABLED_MESSAGE)
            )
            continue

        try:
            stream = tar.extractfile(m)
            if stream is None:
                out["skipped"].append(_skip(m.name, SKIP_READ_FAILED, "extractfile returned None"))
                continue
            data = stream.read()
        except (tarfile.TarError, OSError) as exc:
            out["skipped"].append(_skip(m.name, SKIP_READ_FAILED, f"read failed: {exc}"))
            continue
        refused = _content_refusal(area, m.name, data)
        if refused is not None:
            out["skipped"].append(refused)
            continue

        kind = None
        if area.label == "runtime":
            kind = _ARC_KINDS.get(m.name)
            if kind is None:
                if m.name.casefold() in _ARC_KINDS_CASEFOLD:
                    # Same name as a credential store but for case: never a
                    # plain file (see _ARC_KINDS_CASEFOLD).
                    out["skipped"].append(
                        _skip(
                            m.name,
                            SKIP_NOT_BACKUP_FILE,
                            "credential store name differs only by case",
                        )
                    )
                    continue
                # A file that lands on one of this server's stores under
                # another name (an older backup of a renamed store) is that
                # store — unless the archive carries the store as well.
                kind = _store_kind(target, stores)
                if kind is not None and _CREDENTIAL_ARCS[kind] in names:
                    out["skipped"].append(
                        _skip(m.name, SKIP_NOT_BACKUP_FILE, "duplicate of a credential store")
                    )
                    continue
                if kind is None and _is_webhook_payload(data):
                    # A webhook list under a non-store name: route it to the
                    # webhook store so its URLs and secrets go through the
                    # service, never written raw as a plain file. Only when no
                    # real webhook store is in the archive, and only once.
                    if webhooks_store_present or stray_webhooks_used:
                        out["skipped"].append(
                            _skip(
                                m.name,
                                SKIP_WEBHOOK_STORE_MISMATCH,
                                "webhook-shaped file but the backup already has a webhook store",
                            )
                        )
                        continue
                    kind = "webhooks"
                    stray_webhooks_used = True
            if kind is not None:
                target = stores[kind]

        incoming = None
        if kind is not None:
            try:
                incoming = json.loads(data.decode("utf-8"))
            except _JSON_ERRORS as exc:
                out["skipped"].append(_skip(m.name, SKIP_READ_FAILED, f"read failed: {exc}"))
                continue
            # Preview of the merge against the live state (what the service
            # enforces now). The apply step merges again under the service's
            # lock; the unusable flag still comes from disk.
            disk_current, unusable = _target_state(kind, target)
            current = _live_current(kind, disk_current)
            try:
                _, dropped, notes = credentials._merge_credential(
                    kind, incoming, current, m.name, credentials_omitted
                )
            except _CredentialRefused as exc:
                out["skipped"].append(exc.skip)
                continue
            if dry_run:
                out["skipped"].extend(dropped)
                out["merged"].extend(notes)
                if unusable:
                    out["merged"].append(
                        _note(m.name, MERGE_UNREADABLE_KEPT, "unreadable file will be kept aside")
                    )

        safe_writes.append((m.name, target, data, kind, incoming))
        out["members"].append(
            {
                "path": m.name,
                "size": m.size,
                "label": area.label,
            }
        )

    tar.close()

    # 備份裡「到本場次結束」的封鎖規則：還原後照樣生效，但目前這一場一結束就會跟著
    # 被清掉（場次狀態要重啟才換成備份裡那份）。預覽與結果都告訴主持人有幾條。
    out["session_rules"] = sum(
        _count_session_rules(data)
        for _m, target, data, _k, _i in safe_writes
        if _is_block_rules_file(target)
    )

    if dry_run:
        out["ok"] = len(out["errors"]) == 0
        return out

    # Apply phase — atomic per-file via tmp + replace.
    to_reload: Dict[str, None] = {}
    for member, target, data, kind, incoming in safe_writes:
        if kind is not None:
            try:
                dropped, notes = _restore_credential(
                    kind, incoming, member, credentials_omitted, target
                )
            except _CredentialRefused as exc:
                out["skipped"].append(exc.skip)
                continue
            except _PreserveFailed:
                # Without a copy, overwriting would lose the only record of
                # what the file held.
                out["errors"].append(f"write {member}: unreadable file could not be kept")
                continue
            except OSError as exc:
                out["errors"].append(f"write {member}: {exc}")
                continue
            out["skipped"].extend(dropped)
            out["merged"].extend(notes)
            out["applied"] += 1
            continue
        if _is_scheduler_file(target):
            try:
                _restore_scheduler(data)
            except (ValueError, OSError) as exc:  # UnicodeDecodeError is a ValueError
                out["errors"].append(f"restore {member}: {exc}")
                continue
            out["applied"] += 1  # live at once: the scheduler runs the restored jobs
            continue
        if member.startswith("logo/"):
            # Under the logo service's lock, removing a logo of another type
            # so the restored one is the one served (as event_logo.replace).
            from .. import event_logo

            try:
                with event_logo._lock:
                    _write_file(target, data, 0o644)
                    for other in target.parent.glob("event_logo.*"):
                        if other.name != target.name and other.suffix[1:] in event_logo._EXTENSIONS:
                            other.unlink(missing_ok=True)
            except OSError as exc:
                out["errors"].append(f"write {member}: {exc}")
                continue
            out["applied"] += 1
            continue
        if _is_block_rules_file(target):
            try:
                _restore_block_rules(data)
            except Exception as exc:  # one file must not abort the whole restore
                if not isinstance(exc, ValueError) and type(exc).__name__ != "RuleSaveError":
                    logger.exception("backup: restore of %s failed", member)
                out["errors"].append(f"restore {member}: {exc}")
                continue
            out["applied"] += 1  # live at once: the engine has already reloaded it
            continue
        try:
            _write_file(target, data, 0o644)
        except OSError as exc:
            out["errors"].append(f"write {member}: {exc}")
            continue
        out["applied"] += 1
        if member in _RELOAD_AFTER_RESTORE:
            to_reload[member] = None
        elif member.startswith(_CACHED_UNTIL_RESTART):
            # Written, but the running service still holds what it loaded at
            # startup — and would write that back on its next change.
            out["restart_required"] = True

    # Services that cache a restored file pick up the new content now. The
    # file is already on disk; a failure here means the running server keeps
    # the old state until it restarts.
    for member in to_reload:
        try:
            _RELOAD_AFTER_RESTORE[member]()
        except Exception as exc:  # report, never mistake for success
            logger.warning("backup: reload after restore failed for %s: %s", member, exc)
            out["errors"].append(f"reload {member}: {exc}")
            out["reload_failed"].append(member)
            out["restart_required"] = True

    out["ok"] = len(out["errors"]) == 0
    return out
