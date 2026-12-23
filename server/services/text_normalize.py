"""Invisible-character handling for viewer text.

Two separate jobs, because they need different strictness:

* ``strip_invisible`` cleans what is *shown*: message text and nicknames.
  It removes bidirectional controls (RLO and friends let a nickname read
  backwards and pose as the host) and zero-width spaces, but keeps the
  zero-width joiner and non-joiner: emoji sequences such as a family emoji
  and some scripts need them.
* ``fold_for_match`` builds a comparison key for blocked words only. It
  folds fullwidth and other compatibility forms (NFKC), lower-cases, and
  drops every format character, joiners included, so "ｂａｄ" or "b‍ad"
  still matches "bad". The original text is never replaced by this key.
"""

from __future__ import annotations

import unicodedata

# Shown text: bidi controls, zero-width space, word joiner and friends, BOM.
_DISPLAY_INVISIBLE = {
    "؜",  # Arabic letter mark (bidi)
    "᠎",  # Mongolian vowel separator
    "​",  # zero-width space
    "‎",  # left-to-right mark
    "‏",  # right-to-left mark
    *(chr(c) for c in range(0x202A, 0x202F)),  # LRE RLE PDF LRO RLO
    *(chr(c) for c in range(0x2060, 0x2065)),  # word joiner, invisible operators
    *(chr(c) for c in range(0x2066, 0x206A)),  # LRI RLI FSI PDI
    "﻿",  # BOM / zero-width no-break space
}
_DISPLAY_TABLE = {ord(c): None for c in _DISPLAY_INVISIBLE}


def strip_invisible(text: str) -> str:
    """Remove invisible characters that change how shown text reads."""
    return text.translate(_DISPLAY_TABLE)


def fold_for_match(text: str) -> str:
    """Comparison key for blocked-word matching (never shown)."""
    folded = unicodedata.normalize("NFKC", text).lower()
    return "".join(ch for ch in folded if unicodedata.category(ch) != "Cf")
