"""Validate the portable desktop packages before and after uploading a draft."""

import base64
import hashlib
import json
import re
import sys
from pathlib import Path

import yaml


def verify(directory: Path, version: str, upload: Path | None = None) -> None:
    if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version):
        raise ValueError("Expected a stable release version")
    prefix = f"Danmu-Desktop-{version}"
    updates = {
        "latest-linux.yml": [f"{prefix}-linux-x86_64.AppImage", f"{prefix}-linux-amd64.deb"],
        "latest-mac.yml": [f"{prefix}-mac-arm64.zip"],
    }
    expected = {
        f"{prefix}-win-x64.exe",
        *updates,
        *updates["latest-linux.yml"],
        *updates["latest-mac.yml"],
    }
    manifest = directory / "SHA256SUMS"
    if upload:
        expected.add(manifest.name)
    actual = {item.name for item in directory.iterdir()}
    if actual != expected:
        raise ValueError(f"Missing or unexpected files: {sorted(actual ^ expected)}")

    digests = {}
    sha512 = {}
    for name in sorted(expected):
        path = directory / name
        if path.is_symlink() or not path.is_file() or path.stat().st_size == 0:
            raise ValueError(f"Invalid package: {name}")
        h256, h512 = hashlib.sha256(), hashlib.sha512()
        with path.open("rb") as stream:
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                h256.update(chunk)
                h512.update(chunk)
        digests[name] = h256.hexdigest()
        sha512[name] = base64.b64encode(h512.digest()).decode()

    for name, targets in updates.items():
        data = yaml.safe_load((directory / name).read_text(encoding="utf-8"))
        if data["version"] != version or data["path"] not in targets:
            raise ValueError(f"Update version or path mismatch: {name}")
        if data["sha512"] != sha512[data["path"]]:
            raise ValueError(f"Update checksum mismatch: {name}")
        if sorted(item["url"] for item in data["files"]) != sorted(targets):
            raise ValueError(f"Unexpected update targets: {name}")
        for item in data["files"]:
            target = item["url"]
            if (
                item["size"] != (directory / target).stat().st_size
                or item["sha512"] != sha512[target]
            ):
                raise ValueError(f"Invalid update metadata: {target}")

    sums = "".join(
        f"{digest}  {name}\n" for name, digest in digests.items() if name != manifest.name
    )
    if upload is None:
        manifest.write_text(sums, encoding="ascii")
        return
    if manifest.read_text(encoding="ascii") != sums:
        raise ValueError("Local SHA256SUMS changed")
    assets = json.loads(upload.read_text(encoding="utf-8"))["assets"]
    if len(assets) != len(expected) or {item["name"] for item in assets} != expected:
        raise ValueError("Draft asset set does not match release")
    for item in assets:
        name = item["name"]
        if item["state"] != "uploaded" or item["digest"] != "sha256:" + digests[name]:
            raise ValueError(f"Invalid upload: {name}")


if __name__ == "__main__":
    verify(Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3]) if len(sys.argv) == 4 else None)
