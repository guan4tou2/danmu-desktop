"""Shared activity logo for the host editor and audience page."""

from pathlib import Path
from threading import RLock

from flask import abort, g, send_file

from .atomic_file import write_atomic

DIRECTORY = Path(__file__).resolve().parents[1] / "runtime"
_EXTENSIONS = ("png", "jpg", "jpeg", "svg")
_lock = RLock()


def _paths():
    return (DIRECTORY / f"event_logo.{ext}" for ext in _EXTENSIONS)


def current():
    with _lock:
        return next((p for p in _paths() if p.is_file()), None)


def serve():
    with _lock:
        path = current()
        if path is None:
            abort(404)
        g.csp_override = "default-src 'none'; sandbox"
        return send_file(path, max_age=0)


def replace(extension, data):
    with _lock:
        dest = DIRECTORY / f"event_logo.{extension}"
        write_atomic(dest, data)
        for path in _paths():
            if path != dest:
                path.unlink(missing_ok=True)


def remove():
    with _lock:
        existed = current() is not None
        for path in _paths():
            path.unlink(missing_ok=True)
        return existed
