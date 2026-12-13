import base64
import hashlib
import json

import pytest
import yaml

from scripts.release_integrity import verify


@pytest.fixture
def packages(tmp_path):
    folder = tmp_path / "artifacts"
    folder.mkdir()
    prefix = "Danmu-Desktop-1.2.3-"
    (folder / (prefix + "win-x64.exe")).write_bytes(b"portable")
    for system, suffixes in [("mac", ["arm64.zip"]), ("linux", ["x86_64.AppImage", "amd64.deb"])]:
        items = []
        for suffix in suffixes:
            path = folder / f"{prefix}{system}-{suffix}"
            content = suffix.encode()
            path.write_bytes(content)
            digest = base64.b64encode(hashlib.sha512(content).digest()).decode()
            items.append({"url": path.name, "size": len(content), "sha512": digest})
        info = dict(version="1.2.3", files=items, path=items[0]["url"], sha512=items[0]["sha512"])
        (folder / f"latest-{system}.yml").write_text(yaml.safe_dump(info))
    return folder


def test_verify_upload_and_reject_changed_digest(packages):
    verify(packages, "1.2.3")
    assert len((packages / "SHA256SUMS").read_text().splitlines()) == 6
    upload = packages.parent / "upload.json"
    assets = [
        dict(
            name=p.name,
            state="uploaded",
            digest="sha256:" + hashlib.sha256(p.read_bytes()).hexdigest(),
        )
        for p in packages.iterdir()
    ]
    upload.write_text(json.dumps({"assets": assets}))
    verify(packages, "1.2.3", upload)
    assets[0]["digest"] = None
    upload.write_text(json.dumps({"assets": assets}))
    with pytest.raises(ValueError, match="Invalid upload"):
        verify(packages, "1.2.3", upload)


def test_reject_missing_package(packages):
    next(packages.glob("*.exe")).unlink()
    with pytest.raises(ValueError, match="Missing"):
        verify(packages, "1.2.3")


def test_reject_stale_updater_hash(packages):
    next(packages.glob("*.deb")).write_bytes(b"changed")
    with pytest.raises(ValueError, match="metadata"):
        verify(packages, "1.2.3")
