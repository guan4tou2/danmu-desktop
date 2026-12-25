"""Backup pack / unpack — full-state tarball export and dry-run import.

Bundles every piece of operator-managed runtime state into a single
``.tar.gz`` file so operators can move config across machines or pin
a snapshot before a risky change:

    danmu-backup-<timestamp>.tar.gz
    ├── manifest.json           # version, generated_at, files included
    ├── runtime/
    │   ├── settings.json       # overlay defaults
    │   ├── webhooks.json       # webhook endpoints (this name wherever
    │   │                       #   WEBHOOKS_PATH points)
    │   ├── filter_rules.json   # moderation filter rules
    │   ├── audience.json       # audience overlay (flags/kicks)
    │   ├── (etc — every *.json under runtime/)
    ├── effects/                # *.dme files (built-in + user-uploaded)
    ├── plugins/                # bundled *.py plugins
    ├── user_plugins/           # user-uploaded *.py plugins (kept separate)
    ├── themes/                 # custom themes (runtime/themes/*.yaml)
    ├── logo/                   # the event logo (runtime/event_logo.*)
    ├── polls/                  # poll question images (runtime/polls/<id>/*)
    ├── fonts/                  # uploaded fonts (user_fonts/*.ttf)
    └── records/                # only with options=["records"]: danmu history,
                                #   session archive, audit log

Two surfaces:

    pack(target_path | None) → bytes (or writes to path)
        Produces the tarball. Returns the binary blob when no path given
        (the route uses this to stream a download response).

    unpack(tarball_bytes, dry_run=True) → manifest dict
        Reads the tarball, returns a list of files it would write. With
        ``dry_run=False`` it actually applies the contents (atomic per-file
        replace, no whole-tree rollback — caveat documented in the route).

What may be restored is exactly what an export produces. Both sides go
through :func:`_check_member`: a file belongs to one of the areas below, sits
at an allowed depth, has that area's extension and plain file names. Anything
else in an uploaded tarball is skipped and reported with a reason code. Plugin
files are Python that the server imports, so they are additionally subject to
the ALLOW_PLUGIN_UPLOAD deployment switch (``code_policy``). The admin
password hash is never restored.

套件分工：

    areas.py        備份範圍、封存檔路徑檢查（_check_member）
    credentials.py  連線憑證的剝除、合併與經由服務寫入
    export.py       pack()、inventory()、manifest
    restore.py      unpack()：預覽與套用

測試要 patch 的可變名稱（``_INCLUDE_DIRS``、``_merge_credential``、
``datetime``）刻意不從這裡重新匯出：patch 套件層級的副本不會影響子模組讀到
的值，不匯出才會讓過時的 patch 直接報錯，而不是悄悄失效。請 patch 定義它們
的子模組（``backup.areas``、``backup.credentials``）。
"""

from __future__ import annotations

from .areas import (
    EXPORT_OPTIONS,
    OPTION_RECORDS,
    SKIP_ADMIN_PASSWORD,
    SKIP_BAD_CONTENT,
    SKIP_CODE_DISABLED,
    SKIP_NOT_BACKUP_FILE,
    SKIP_READ_FAILED,
    SKIP_TOO_LARGE,
    SKIP_UNSAFE_PATH,
    _Area,
    _areas,
    _build_areas,
    _check_member,
    _is_admin_password_file,
    _same_file,
)
from .credentials import (
    CREDENTIALS_INCLUDED,
    CREDENTIALS_OMITTED,
    MERGE_FIRE_TOKEN_LEGACY,
    MERGE_UNREADABLE_KEPT,
    MERGE_WEBHOOK_KEPT,
    MERGE_WEBHOOK_UPDATED,
    MERGE_WS_AUTH_OFF,
    SKIP_CREDENTIAL_INVALID,
    SKIP_WEBHOOK_INVALID,
    SKIP_WEBHOOK_NO_CREDENTIALS,
    SKIP_WEBHOOK_STORE_MISMATCH,
    _looks_like_webhook_list,
    _preserve_unreadable,
    _target_state,
)
from .export import inventory, oversized_files, pack
from .restore import _RELOAD_AFTER_RESTORE, unpack

__all__ = [
    "EXPORT_OPTIONS",
    "OPTION_RECORDS",
    "SKIP_BAD_CONTENT",
    "SKIP_TOO_LARGE",
    "CREDENTIALS_INCLUDED",
    "CREDENTIALS_OMITTED",
    "MERGE_FIRE_TOKEN_LEGACY",
    "MERGE_UNREADABLE_KEPT",
    "MERGE_WEBHOOK_KEPT",
    "MERGE_WEBHOOK_UPDATED",
    "MERGE_WS_AUTH_OFF",
    "SKIP_ADMIN_PASSWORD",
    "SKIP_CODE_DISABLED",
    "SKIP_CREDENTIAL_INVALID",
    "SKIP_NOT_BACKUP_FILE",
    "SKIP_READ_FAILED",
    "SKIP_UNSAFE_PATH",
    "SKIP_WEBHOOK_INVALID",
    "SKIP_WEBHOOK_NO_CREDENTIALS",
    "SKIP_WEBHOOK_STORE_MISMATCH",
    "_Area",
    "_RELOAD_AFTER_RESTORE",
    "_areas",
    "_build_areas",
    "_check_member",
    "_is_admin_password_file",
    "_looks_like_webhook_list",
    "_preserve_unreadable",
    "_same_file",
    "_target_state",
    "inventory",
    "oversized_files",
    "pack",
    "unpack",
]
