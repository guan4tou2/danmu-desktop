"""備份涵蓋的範圍，以及封存檔內路徑的檢查。

匯出與還原共用 :func:`_check_member`，所以還原接受的檔案正好是匯出會寫出的
檔案。測試把範圍指到暫存目錄時，patch 的是本模組的 ``_INCLUDE_DIRS``。
"""

from __future__ import annotations

import os
import re
from pathlib import Path
from typing import (
    Any,
    Dict,
    FrozenSet,
    List,
    Mapping,
    NamedTuple,
    Optional,
    Pattern,
    Tuple,
    Union,
)

from server import config as config_module
from server.config import Config

from .. import code_policy

# Single source for "what's the project root"; everything else hangs off it.
_SERVER_ROOT = Path(__file__).resolve().parent.parent.parent

_RUNTIME_DIR = _SERVER_ROOT / "runtime"
_EFFECTS_DIR = _SERVER_ROOT / "effects"
_PLUGINS_DIR = Path(getattr(Config, "PLUGINS_DIR", _SERVER_ROOT / "plugins"))
_USER_PLUGINS_DIR = _SERVER_ROOT / "user_plugins"

# One path segment: plain characters, no leading dot (so no ".", "..",
# dotfiles or editor temp files) and no separators.
_SEGMENT_RE = re.compile(r"^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,127}$")


_IMAGE_MIME = {
    ".png": frozenset({"image/png"}),
    ".jpg": frozenset({"image/jpeg"}),
    ".jpeg": frozenset({"image/jpeg"}),
    ".webp": frozenset({"image/webp"}),
    ".svg": frozenset({"image/svg+xml"}),
}

# Optional content: exported only when the operator asks for it.
OPTION_RECORDS = "records"
EXPORT_OPTIONS = (OPTION_RECORDS,)

_MB = 1024 * 1024


class _Area(NamedTuple):
    """One directory a backup covers, and the files in it that belong to it."""

    label: str
    src_dir: Path
    prefix: str
    suffix: Union[str, Tuple[str, ...]]  # the only extensions exported / restored
    nested: bool  # subdirectories allowed (runtime/stickers/packs.json)
    code: bool  # Python the server imports — gated by ALLOW_PLUGIN_UPLOAD
    # Exact number of path segments under the area (0 = any). Poll images
    # live one directory down: polls/<poll_id>/<question_id>.png.
    depth: int = 0
    # The file name must match this in full (logo and records are single,
    # named files inside the runtime directory).
    name_re: Optional[Pattern[str]] = None
    # Content sniffed by libmagic must be one of these, per extension — the
    # same check the matching upload makes.
    mime: Optional[Mapping[str, FrozenSet[str]]] = None
    max_size: int = 0  # per file; 0 = only the archive-wide caps
    option: str = ""  # exported only when this export option is asked for


# Per-label rules. The plugin manager imports top-level *.py from plugins/
# and user_plugins/; effects are top-level *.dme; runtime state is JSON.
_RULES: Dict[str, Tuple[Any, ...]] = {
    "runtime": (".json", True, False),
    "effects": (".dme", False, False),
    "plugins": (".py", False, True),
    "user_plugins": (".py", False, True),
    # Custom themes (services/themes.py rescans by mtime, so a restore is live).
    "themes": ((".yaml", ".yml"), False, False, 0, None, None, 256 * 1024),
    # The event logo; restored through event_logo.replace so a logo of
    # another type does not linger beside it.
    "logo": (
        (".png", ".jpg", ".jpeg", ".svg"),
        False,
        False,
        0,
        re.compile(r"event_logo\.(png|jpg|jpeg|svg)"),
        _IMAGE_MIME,
        2 * _MB,
    ),
    # Poll question images (routes/admin/poll.py: ≤2 MB, JPG/PNG/WebP).
    "polls": ((".jpg", ".png", ".webp"), True, False, 2, None, _IMAGE_MIME, 2 * _MB),
    # Uploaded fonts (.ttf only, as the upload accepts). Checked by the sfnt
    # signature rather than libmagic, whose answer for TrueType differs
    # between versions (see restore._content_refusal).
    "fonts": (".ttf", False, False, 0, None, None, 15 * _MB),
    # Danmu history, the session archive and the audit log. They carry viewer
    # IPs and device fingerprints, so they travel only when asked for. History
    # and the audit log rotate once to ``.1``; that half of the log comes too.
    "records": (
        (".jsonl", ".log", ".jsonl.1", ".log.1"),
        False,
        False,
        0,
        re.compile(r"(?:danmu_history\.jsonl|audit\.log)(?:\.1)?|sessions_archive\.jsonl"),
        None,
        64 * _MB,
        OPTION_RECORDS,
    ),
}


def _build_areas(
    *,
    runtime: Union[str, Path] = _RUNTIME_DIR,
    effects: Union[str, Path] = _EFFECTS_DIR,
    plugins: Union[str, Path] = _PLUGINS_DIR,
    user_plugins: Union[str, Path] = _USER_PLUGINS_DIR,
    fonts: Optional[Union[str, Path]] = None,
) -> List[_Area]:
    runtime = Path(runtime)
    dirs = {"runtime": runtime, "effects": effects, "plugins": plugins}
    dirs["user_plugins"] = user_plugins
    # The rest hang off the runtime directory, so a test that points runtime at
    # a temp dir never reads the real themes, logo or records.
    dirs["themes"] = runtime / "themes"
    dirs["logo"] = runtime
    dirs["polls"] = runtime / "polls"
    dirs["fonts"] = fonts if fonts is not None else runtime.parent / "user_fonts"
    dirs["records"] = runtime
    return [_Area(label, Path(d), label, *_RULES[label]) for label, d in dirs.items()]


# Order matters only for manifest readability — extraction iterates the
# tarball's own member list.
_INCLUDE_DIRS: List[Any] = _build_areas()


def _areas() -> List[_Area]:
    """Current areas. Also accepts the older ``(label, dir, prefix, glob)``
    tuples so callers that point a single area at a temp dir keep working."""
    out: List[_Area] = []
    for entry in _INCLUDE_DIRS:
        if isinstance(entry, _Area):
            out.append(entry)
            continue
        label, src_dir, prefix = entry[0], Path(entry[1]), entry[2]
        out.append(_Area(label, src_dir, prefix, *_RULES[label]))
    return out


# ── reason codes (the admin UI translates these) ─────────────────────────────

SKIP_UNSAFE_PATH = "unsafe_path"
SKIP_NOT_BACKUP_FILE = "not_backup_file"
SKIP_ADMIN_PASSWORD = "admin_password"
SKIP_READ_FAILED = "read_failed"
SKIP_CODE_DISABLED = code_policy.UPLOAD_DISABLED_CODE
SKIP_TOO_LARGE = "too_large"
SKIP_BAD_CONTENT = "bad_content"


def _skip(path: str, code: str, reason: str) -> Dict[str, str]:
    return {"path": path, "code": code, "reason": reason}


def _same_file(a: Path, b: Path) -> bool:
    """Whether *a* and *b* are the same file on this host.

    ``Path.resolve()`` equality misses case-only differences on a
    case-insensitive filesystem (APFS, NTFS), where ``WS_AUTH.json`` and
    ``ws_auth.json`` are one file. ``os.path.samefile`` asks the filesystem,
    so a case variant of a credential store is recognised as that store
    instead of being written as an ordinary file. When a file does not exist
    yet there is nothing to ask the filesystem about, so the resolved paths
    are compared ignoring case on every platform: a name that differs from a
    store's only by case is treated as that store. (``os.path.normcase`` does
    nothing on macOS, whose default filesystem is case-insensitive.)
    """
    try:
        return os.path.samefile(a, b)
    except OSError:
        pass
    try:
        ra, rb = str(a.resolve()), str(b.resolve())
    except (OSError, RuntimeError):
        return False
    return ra.casefold() == rb.casefold()


def _is_admin_password_file(target: Path) -> bool:
    candidates = {config_module._HASH_FILE, config_module._LEGACY_HASH_FILE}
    try:
        return any(_same_file(target, Path(c)) for c in candidates)
    except OSError:
        return True


def _check_member(name: str) -> Tuple[Optional[Tuple[_Area, Path]], Optional[Dict[str, str]]]:
    """Map an archive path to (area, target) or explain why it is refused.

    Shared by pack and unpack, so a restore accepts exactly what an export
    writes. ``code`` gating (ALLOW_PLUGIN_UPLOAD) is applied by the caller,
    because exporting plugins is fine even where restoring them is not.
    """
    if not name or "\\" in name or "\x00" in name or name.startswith("/"):
        return None, _skip(name, SKIP_UNSAFE_PATH, "path traversal rejected")
    parts = name.split("/")
    # Empty segments ("runtime//abs/path", trailing "/"), "." and ".." are
    # all refused by the segment pattern.
    if any(not _SEGMENT_RE.match(seg) for seg in parts):
        return None, _skip(name, SKIP_UNSAFE_PATH, "path traversal rejected")

    area = next((a for a in _areas() if a.prefix == parts[0]), None)
    rel = parts[1:]
    if area is None or not rel:
        return None, _skip(name, SKIP_NOT_BACKUP_FILE, "not part of a backup")
    if (len(rel) > 1 and not area.nested) or not rel[-1].endswith(area.suffix):
        return None, _skip(name, SKIP_NOT_BACKUP_FILE, "not part of a backup")
    if area.depth and len(rel) != area.depth:
        return None, _skip(name, SKIP_NOT_BACKUP_FILE, "not part of a backup")
    if area.name_re is not None and not area.name_re.fullmatch(rel[-1]):
        return None, _skip(name, SKIP_NOT_BACKUP_FILE, "not part of a backup")

    target = area.src_dir.joinpath(*rel)
    try:
        if not target.resolve().is_relative_to(area.src_dir.resolve()):
            return None, _skip(name, SKIP_UNSAFE_PATH, "resolves outside source dir")
    except (OSError, RuntimeError) as exc:
        return None, _skip(name, SKIP_UNSAFE_PATH, f"resolve failed: {exc}")
    if _is_admin_password_file(target):
        return None, _skip(name, SKIP_ADMIN_PASSWORD, "admin password is never restored")
    return (area, target), None
