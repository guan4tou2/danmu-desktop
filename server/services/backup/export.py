"""匯出：列出要備份的檔案、剝除憑證、打包成 tar.gz。"""

from __future__ import annotations

import hashlib
import io
import json
import logging
import tarfile
import time
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Union

from .. import atomic_file
from .areas import EXPORT_OPTIONS, _Area, _areas, _check_member
from .credentials import (
    _ARC_KINDS,
    _CREDENTIAL_ARCS,
    _CREDENTIAL_KINDS,
    _JSON_ERRORS,
    CREDENTIALS_INCLUDED,
    CREDENTIALS_OMITTED,
    _credential_stores,
    _looks_like_webhook_list,
    _store_kind,
    _strip_webhooks,
)

# 沿用拆分前的 logger 名稱（server.services.backup）。
logger = logging.getLogger(__package__)

_BACKUP_VERSION = "1"


def _iter_export_files(
    options: Iterable[str] = (), oversized: Optional[List[Dict[str, Any]]] = None
):
    """Yield (area, path, arc_name, credential kind or None) for every file
    an export contains. An area with an ``option`` is included only when that
    option is in *options*.

    Each credential store appears once, under its archive name. A runtime
    file that is a store, or that has a store's archive name without being
    that store (left over from before WEBHOOKS_PATH changed, say), is not
    exported as ordinary runtime state.
    """
    stores = _credential_stores()
    runtime: Optional[_Area] = None
    for area in _areas():
        if area.label == "runtime" and runtime is None:
            runtime = area
        if area.option and area.option not in options:
            continue
        if not area.src_dir.is_dir():
            continue
        walker = area.src_dir.rglob("*") if area.nested else area.src_dir.glob("*")
        for f in sorted(walker):
            if not f.is_file() or f.is_symlink():
                continue
            rel = f.relative_to(area.src_dir).as_posix()
            arc_name = f"{area.prefix}/{rel}"
            accepted, _ = _check_member(arc_name)
            if accepted is None:
                continue
            if area.label == "runtime" and (arc_name in _ARC_KINDS or _store_kind(f, stores)):
                continue
            if area.max_size:
                try:
                    file_size = f.stat().st_size
                    if file_size > area.max_size:
                        # A restore would refuse it; say so here instead.
                        logger.warning("backup pack skip %s: over %d bytes", f, area.max_size)
                        if oversized is not None:
                            oversized.append(
                                {
                                    "label": area.label,
                                    "path": arc_name,
                                    "size": file_size,
                                    "limit": area.max_size,
                                    "option": area.option,
                                }
                            )
                        continue
                except OSError:
                    continue
            yield area, f, arc_name, None
    if runtime is None:
        return
    for kind, store in stores.items():
        if store.is_file():
            yield runtime, store, _CREDENTIAL_ARCS[kind], kind


def inventory(options: Iterable[str] = EXPORT_OPTIONS) -> List[Dict[str, Any]]:
    """What an export would contain right now (label, path, size, option).

    By default every option is counted, so the admin page can show the size
    of the optional parts next to their checkbox."""
    files = []
    for area, f, arc_name, _kind in _iter_export_files(options):
        try:
            size = f.stat().st_size
        except OSError:
            continue
        files.append({"label": area.label, "path": arc_name, "size": size, "option": area.option})
    return files


def oversized_files(options: Iterable[str] = EXPORT_OPTIONS) -> List[Dict[str, Any]]:
    """Files an export leaves out because they are over their area's per-file
    limit (label, path, size, limit, option), so the admin page can name them
    instead of only the server log."""
    found: List[Dict[str, Any]] = []
    for _ in _iter_export_files(options, oversized=found):
        pass
    return found


def _sha256(buf: bytes) -> str:
    return hashlib.sha256(buf).hexdigest()


def _build_manifest(
    included: List[Dict[str, Any]], include_credentials: bool, options: Iterable[str] = ()
) -> Dict[str, Any]:
    return {
        "version": _BACKUP_VERSION,
        "generated_at": int(time.time()),
        "tool": "danmu-fire backup",
        # Backups made before this key existed always carried credentials.
        "credentials": CREDENTIALS_INCLUDED if include_credentials else CREDENTIALS_OMITTED,
        "options": sorted(set(options) & set(EXPORT_OPTIONS)),
        "files": included,
        "file_count": len(included),
        "total_bytes": sum(f.get("size", 0) for f in included),
    }


def _add_member(tar: tarfile.TarFile, name: str, data: bytes, mtime: int) -> None:
    info = tarfile.TarInfo(name=name)
    info.size = len(data)
    info.mtime = mtime
    # The archive can hold credentials; whoever extracts it with tar should
    # not get world-readable files.
    info.mode = 0o600
    tar.addfile(info, io.BytesIO(data))


def pack(
    target_path: Optional[Union[str, Path]] = None,
    *,
    include_credentials: bool = False,
    options: Iterable[str] = (),
) -> bytes:
    """Produce a `.tar.gz` snapshot of operator-managed state.

    If `target_path` is given, the tarball is written there (atomic
    via tmp + replace) and an empty bytes object is returned. Otherwise
    the tarball is returned in-memory — used by the download endpoint.

    Connection credentials (see _CREDENTIAL_KINDS) are left out unless
    ``include_credentials`` is set — the option for moving a whole site.
    Optional areas (see ``EXPORT_OPTIONS``) are included when named in
    ``options``.
    """
    options = tuple(options)
    buf = io.BytesIO()
    included: List[Dict[str, Any]] = []

    with tarfile.open(fileobj=buf, mode="w:gz") as tar:
        for area, f, arc_name, kind in _iter_export_files(options):
            try:
                data = f.read_bytes()
                mtime = int(f.stat().st_mtime)
            except OSError as exc:
                logger.warning("backup pack skip %s: %s", f, exc)
                continue
            if kind is not None and not include_credentials:
                try:
                    stripped = _CREDENTIAL_KINDS[kind][0](json.loads(data.decode("utf-8")))
                except _JSON_ERRORS as exc:
                    # Cannot tell what is a credential in a damaged file;
                    # leaving it out is the only safe choice.
                    logger.warning("backup pack skip unreadable %s: %s", f, exc)
                    continue
                data = json.dumps(stripped, ensure_ascii=False, indent=2).encode("utf-8")
            elif kind is None and area.label == "runtime" and not include_credentials:
                # A runtime file that is not a recognised store but holds a
                # webhook list (an older backup's name, or a leftover from a
                # renamed WEBHOOKS_PATH) would otherwise carry its URLs and
                # secrets out raw. Strip it by content, not by its name.
                try:
                    parsed = json.loads(data.decode("utf-8"))
                except _JSON_ERRORS:
                    parsed = None
                if _looks_like_webhook_list(parsed):
                    data = json.dumps(_strip_webhooks(parsed), ensure_ascii=False, indent=2).encode(
                        "utf-8"
                    )
            _add_member(tar, arc_name, data, mtime)
            included.append(
                {
                    "label": area.label,
                    "path": arc_name,
                    "size": len(data),
                    "sha256": _sha256(data),
                }
            )

        # Manifest goes last so its hash reflects the full inventory.
        manifest = _build_manifest(included, include_credentials, options)
        manifest_bytes = json.dumps(manifest, ensure_ascii=False, indent=2).encode("utf-8")
        _add_member(tar, "manifest.json", manifest_bytes, int(time.time()))

    raw = buf.getvalue()

    if target_path is not None:
        target = Path(target_path)
        target.parent.mkdir(parents=True, exist_ok=True)
        _write_file(target, raw, 0o600)
        return b""
    return raw


def _write_file(target: Path, data: bytes, mode: int) -> None:
    """Atomic replace with an explicit mode; see atomic_file.write_atomic.

    The temp file is a dotfile, so a concurrent export never picks it up.
    """
    atomic_file.write_atomic(target, data, mode)
