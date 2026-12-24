"""The full backup covers themes, the event logo, poll images and fonts, and,
when asked for, the danmu history, session archive and audit log (owner
decision D7, 2026-12-24).

Each new kind of file gets the same checks on restore as its upload: size,
type and a plain path.
"""

import base64
import io
import json
import tarfile

import pytest

from server import config as config_module
from server.services import backup as backup_svc
from server.services.backup import restore as restore_mod
from server.tests.conftest import point_credential_stores

PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGA"
    "WjR9awAAAABJRU5ErkJggg=="
)
SVG = b'<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'
TTF = b"\x00\x01\x00\x00" + b"\x00" * 60
THEME = b"name: party\nlabel: Party\nstyles:\n  color: '#FF0000'\n"


def _tarball(members):
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode="w:gz") as tar:
        for name, data in members.items():
            info = tarfile.TarInfo(name=name)
            info.size = len(data)
            tar.addfile(info, io.BytesIO(data))
    return buf.getvalue()


def _names(raw):
    with tarfile.open(fileobj=io.BytesIO(raw), mode="r:gz") as tar:
        return set(tar.getnames())


def _manifest(raw):
    with tarfile.open(fileobj=io.BytesIO(raw), mode="r:gz") as tar:
        return json.loads(tar.extractfile("manifest.json").read())


def _site(root, monkeypatch):
    d = {n: root / n for n in ("runtime", "effects", "plugins", "user_plugins", "user_fonts")}
    for p in d.values():
        p.mkdir(parents=True)
    monkeypatch.setattr(
        backup_svc.areas,
        "_INCLUDE_DIRS",
        backup_svc._build_areas(
            runtime=d["runtime"],
            effects=d["effects"],
            plugins=d["plugins"],
            user_plugins=d["user_plugins"],
            fonts=d["user_fonts"],
        ),
    )
    monkeypatch.setattr(config_module, "_HASH_FILE", d["runtime"] / "admin_password.hash")
    point_credential_stores(monkeypatch, d["runtime"])
    return d


@pytest.fixture()
def site(tmp_path, monkeypatch):
    d = _site(tmp_path / "a", monkeypatch)
    rt = d["runtime"]
    (rt / "settings.json").write_text("{}", encoding="utf-8")
    (rt / "themes").mkdir()
    (rt / "themes" / "party.yaml").write_bytes(THEME)
    (rt / "event_logo.png").write_bytes(PNG)
    (rt / "polls" / "abcdef12").mkdir(parents=True)
    (rt / "polls" / "abcdef12" / "q1.png").write_bytes(PNG)
    (d["user_fonts"] / "Party.ttf").write_bytes(TTF)
    (rt / "danmu_history.jsonl").write_text('{"text": "hi"}\n', encoding="utf-8")
    (rt / "sessions_archive.jsonl").write_text('{"id": "s"}\n', encoding="utf-8")
    (rt / "audit.log").write_text('{"kind": "login"}\n', encoding="utf-8")
    # The rotated half of a log comes with it; other runtime files stay out.
    (rt / "audit.log.1").write_text("old\n", encoding="utf-8")
    (rt / "danmu_history.jsonl.1").write_text('{"text": "older"}\n', encoding="utf-8")
    (rt / "sessions_archive.jsonl.1").write_text("not a rotation\n", encoding="utf-8")
    (rt / "notes.txt").write_text("x", encoding="utf-8")
    return d


# ── export ─────────────────────────────────────────────────────────────────


def test_export_has_themes_logo_poll_images_and_fonts(site):
    names = _names(backup_svc.pack())
    assert {
        "themes/party.yaml",
        "logo/event_logo.png",
        "polls/abcdef12/q1.png",
        "fonts/Party.ttf",
    } <= names
    # Records travel only when asked for.
    assert not any(n.startswith("records/") for n in names)
    assert "records/audit.log.1" not in names
    assert not any(n.endswith("notes.txt") for n in names)
    assert _manifest(backup_svc.pack())["options"] == []


def test_export_with_records_option(site):
    raw = backup_svc.pack(options=[backup_svc.OPTION_RECORDS])
    names = _names(raw)
    assert {
        "records/danmu_history.jsonl",
        "records/sessions_archive.jsonl",
        "records/audit.log",
        "records/audit.log.1",
        "records/danmu_history.jsonl.1",
    } <= names
    # The session archive never rotates; a stray .1 next to it is not ours.
    assert "records/sessions_archive.jsonl.1" not in names
    assert _manifest(raw)["options"] == ["records"]


def test_inventory_marks_optional_files(site):
    files = {f["path"]: f for f in backup_svc.inventory()}
    assert files["records/audit.log"]["option"] == "records"
    assert files["fonts/Party.ttf"]["option"] == ""
    assert "records/audit.log" not in {f["path"] for f in backup_svc.inventory(())}


def test_export_skips_a_file_over_its_cap(site, monkeypatch):
    big = site["runtime"] / "polls" / "abcdef12" / "q2.png"
    big.write_bytes(PNG + b"\0" * (2 * 1024 * 1024))
    assert "polls/abcdef12/q2.png" not in _names(backup_svc.pack())


# ── restore ────────────────────────────────────────────────────────────────


def test_round_trip_to_an_empty_site(site, tmp_path, monkeypatch):
    raw = backup_svc.pack(options=["records"])
    b = _site(tmp_path / "b", monkeypatch)
    result = backup_svc.unpack(raw, dry_run=False)
    assert result["ok"], result
    assert result["skipped"] == []
    rt = b["runtime"]
    assert (rt / "themes" / "party.yaml").read_bytes() == THEME
    assert (rt / "event_logo.png").read_bytes() == PNG
    assert (rt / "polls" / "abcdef12" / "q1.png").read_bytes() == PNG
    assert (b["user_fonts"] / "Party.ttf").read_bytes() == TTF
    assert (rt / "audit.log").read_text(encoding="utf-8") == '{"kind": "login"}\n'
    assert (rt / "danmu_history.jsonl.1").read_text(encoding="utf-8") == '{"text": "older"}\n'
    # The history service read its file at startup.
    assert result["restart_required"] is True


def test_restoring_without_records_leaves_them_alone(site, tmp_path, monkeypatch):
    raw = backup_svc.pack()
    b = _site(tmp_path / "b", monkeypatch)
    (b["runtime"] / "audit.log").write_text("keep\n", encoding="utf-8")
    assert backup_svc.unpack(raw, dry_run=False)["ok"]
    assert (b["runtime"] / "audit.log").read_text(encoding="utf-8") == "keep\n"


def test_restored_logo_replaces_a_logo_of_another_type(site, tmp_path, monkeypatch):
    b = _site(tmp_path / "b", monkeypatch)
    (b["runtime"] / "event_logo.svg").write_bytes(SVG)
    result = backup_svc.unpack(_tarball({"logo/event_logo.png": PNG}), dry_run=False)
    assert result["ok"], result
    assert (b["runtime"] / "event_logo.png").exists()
    assert not (b["runtime"] / "event_logo.svg").exists()


@pytest.mark.parametrize(
    "name,data,code",
    [
        ("logo/event_logo.png", SVG, "bad_content"),  # content is not its type
        ("logo/other.png", PNG, "not_part"),  # only event_logo.*
        ("logo/event_logo.gif", PNG, "not_part"),
        ("polls/q1.png", PNG, "not_part"),  # one directory down only
        ("polls/a/b/q1.png", PNG, "not_part"),
        ("polls/abcdef12/q1.svg", SVG, "not_part"),  # poll images are raster
        ("polls/abcdef12/q1.png", PNG + b"\0" * (2 * 1024 * 1024), "too_large"),
        ("fonts/x.ttf", b"<html>", "bad_content"),
        ("fonts/x.otf", TTF, "not_part"),
        ("themes/x.yaml", b"- just\n- a list\n", "bad_content"),
        ("themes/x.yaml", b"\xff\xfe", "bad_content"),
        ("themes/x.json", b"{}", "not_part"),
        ("records/sessions_archive.jsonl.1", b"{}", "not_part"),
        ("records/other.log", b"x", "not_part"),
        ("records/audit.log", b"\xff\xfe\x00", "bad_content"),
    ],
)
def test_restore_refuses(site, tmp_path, monkeypatch, name, data, code):
    _site(tmp_path / "b", monkeypatch)
    result = backup_svc.unpack(_tarball({name: data}), dry_run=False)
    assert result["applied"] == 0
    [skip] = result["skipped"]
    expected = {
        "not_part": backup_svc.SKIP_NOT_BACKUP_FILE,
        "bad_content": backup_svc.SKIP_BAD_CONTENT,
        "too_large": backup_svc.SKIP_TOO_LARGE,
    }[code]
    assert skip["code"] == expected
    written = [p for p in (tmp_path / "b").rglob("*") if p.is_file()]
    assert written == []


def test_restore_refuses_an_archive_that_unpacks_too_large(site, monkeypatch):
    monkeypatch.setattr(restore_mod, "_MAX_UNPACKED_SIZE", 1000)
    result = backup_svc.unpack(_tarball({"runtime/a.json": b"{}" + b" " * 2000}))
    assert result["ok"] is False
    assert any("unpacks to more than" in e for e in result["errors"])


# ── routes ─────────────────────────────────────────────────────────────────


def _token(client):
    client.post("/login", data={"password": "test"}, follow_redirects=True)
    with client.session_transaction() as sess:
        return sess["csrf_token"]


def test_export_route_takes_the_records_option(client, site):
    _token(client)
    plain = client.get("/admin/backup/export")
    assert not any(n.startswith("records/") for n in _names(plain.data))
    full = client.get("/admin/backup/export?records=1")
    assert "records/audit.log" in _names(full.data)


def test_manifest_route_reports_option_sizes(client, site):
    _token(client)
    body = client.get("/admin/backup/manifest").get_json()
    assert body["options"]["records"] > 0
    paths = {f["path"] for f in body["files"]}
    assert "records/audit.log" in paths
    # file_count / total_bytes describe the backup with nothing ticked.
    assert body["file_count"] == len([f for f in body["files"] if not f["option"]])


def test_restore_route_accepts_an_upload_over_the_site_wide_cap(client, site, app):
    """MAX_CONTENT_LENGTH is 15 MB; a backup with fonts can be larger."""
    import os

    assert app.config["MAX_CONTENT_LENGTH"] < 20 * 1024 * 1024
    token = _token(client)
    raw = _tarball({"runtime/big.json": b"{}", "effects/pad.dme": os.urandom(20 * 1024 * 1024)})
    assert len(raw) > app.config["MAX_CONTENT_LENGTH"]
    resp = client.post(
        "/admin/backup/import?dry_run=true",
        data={"file": (io.BytesIO(raw), "big.tar.gz")},
        content_type="multipart/form-data",
        headers={"X-CSRF-Token": token},
    )
    assert resp.status_code == 200, resp.status_code
    assert resp.get_json()["errors"] == []


def test_other_admin_uploads_keep_the_site_wide_cap(client, site, app):
    token = _token(client)
    resp = client.post(
        "/admin/logo",
        data={"logo": (io.BytesIO(b"\0" * (16 * 1024 * 1024)), "big.png")},
        content_type="multipart/form-data",
        headers={"X-CSRF-Token": token},
    )
    assert resp.status_code == 413
