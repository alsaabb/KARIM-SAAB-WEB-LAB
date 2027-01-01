#!/usr/bin/env python3
"""Point every site host constant at https://karimsaab.com (review branch only).

karimsaab.com is the live host now: the apex serves the site at /dist/ and
alsaabb.github.io/KARIM-SAAB-WEB-LAB/* 301s to it. Canonical tags, hreflang
alternates, JSON-LD URLs, sitemap entries, robots Sitemap lines, the page and
media registries, and the scripts and tests that assert those URLs still name
the old host, so search engines are being told the canonical address is a URL
that only redirects.

This rewrites the host string only. No prose, no layout, no content changes.

After running it, regenerate the derived outputs:

    python3 scripts/build_seo_share.py --write
    python3 scripts/build_site_master_registry.py --write

The script is idempotent: a second run changes nothing.
"""

from __future__ import annotations

import pathlib
import sys

OLD = "alsaabb.github.io"
NEW = "karimsaab.com"

ROOTS = ["scripts", "tests", "data", "docs/registry", "dist"]
EXTRA = ["robots.txt", "llms.txt", "index.html"]

REPLACEMENTS = [
    ("https://alsaabb.github.io/KARIM-SAAB-WEB-LAB/dist/", "https://karimsaab.com/dist/"),
    ("https://alsaabb.github.io/KARIM-SAAB-WEB-LAB/dist", "https://karimsaab.com/dist"),
    ("https://alsaabb.github.io/KARIM-SAAB-WEB-LAB/", "https://karimsaab.com/"),
    ("https://alsaabb.github.io/KARIM-SAAB-WEB-LAB", "https://karimsaab.com"),
    ("https://alsaabb.github.io", "https://karimsaab.com"),
    ("https%3A%2F%2Falsaabb.github.io%2FKARIM-SAAB-WEB-LAB%2Fdist%2F", "https%3A%2F%2Fkarimsaab.com%2Fdist%2F"),
    ("https%3A%2F%2Falsaabb.github.io%2FKARIM-SAAB-WEB-LAB%2F", "https%3A%2F%2Fkarimsaab.com%2F"),
]


SELF = pathlib.Path(__file__).resolve()


def candidates() -> list[pathlib.Path]:
    files = [p for root in ROOTS for p in pathlib.Path(root).rglob("*") if p.is_file()]
    files += [pathlib.Path(name) for name in EXTRA if pathlib.Path(name).exists()]
    return [p for p in files if p.resolve() != SELF]


def main() -> int:
    rewritten = []
    for path in candidates():
        try:
            text = path.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError):
            continue
        if OLD not in text:
            continue
        updated = text
        for before, after in REPLACEMENTS:
            updated = updated.replace(before, after)
        if updated != text:
            path.write_text(updated, encoding="utf-8")
            rewritten.append(path.as_posix())

    leftovers = []
    for path in candidates():
        try:
            if OLD in path.read_text(encoding="utf-8"):
                leftovers.append(path.as_posix())
        except (UnicodeDecodeError, OSError):
            continue

    print("files rewritten:", len(rewritten))
    if leftovers:
        print("files still naming the old host:", len(leftovers))
        for name in leftovers[:20]:
            print("  " + name)
        return 1
    print("no remaining references to", OLD, "in the site tree")
    return 0


if __name__ == "__main__":
    sys.exit(main())
