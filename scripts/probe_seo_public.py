#!/usr/bin/env python3
"""Live public HTTP probe for SEO-GSC-001 (read-only, from GitHub runner).

Checks the published site on the custom domain. The path is the published one
(`https://karimsaab.com/dist/`). The old GitHub Pages project path
(`https://karimsaab.com/KARIM-SAAB-WEB-LAB/dist/`) does not exist on this host,
so it is asserted to be absent: a half-migrated build then fails here instead
of passing silently.
"""
from __future__ import annotations
import urllib.request
import urllib.error
import sys

ORIGIN = "https://karimsaab.com"
BASE = ORIGIN + "/dist/"
OLD_PATH = ORIGIN + "/KARIM-SAAB-WEB-LAB/dist/"
URLS = (
    BASE,
    BASE + "index.html",
    BASE + "sitemap.xml",
    BASE + "share/ar/home.html",
    BASE + "share/en/home.html",
)


def _get(link: str):
    request = urllib.request.Request(
        link, headers={"User-Agent": "KARIM-SAAB-SEO-GSC-001-AUDIT/1.0",
                       "Cache-Control": "no-cache"})
    return urllib.request.urlopen(request, timeout=25)


def main() -> int:
    failures = 0
    for link in URLS:
        try:
            with _get(link) as response:
                body = response.read(2_000_000)
                status = response.status
                final = response.geturl()
                content_type = response.headers.get("Content-Type", "(missing)")
                redirected = final != link
                print(f"URL={link}")
                print(f"HTTP={status} TYPE={content_type} REDIRECT={redirected} FINAL={final} BYTES={len(body)}")
                if status != 200 or not body:
                    failures += 1
                if link.endswith(".xml"):
                    if not body.lstrip().startswith(b"<?xml"):
                        failures += 1
                        print("FAIL: XML declaration missing")
                    text = body.decode("utf-8", "replace")
                    old = [line for line in text.splitlines() if "alsaabb.github.io" in line]
                    if old:
                        failures += 1
                        print(f"FAIL: sitemap still lists the old host on {len(old)} line(s)")
                    foreign = [line for line in text.splitlines()
                               if "<loc>" in line and ORIGIN not in line]
                    if foreign:
                        failures += 1
                        print(f"FAIL: {len(foreign)} sitemap <loc> value(s) not on {ORIGIN}")
        except Exception as exc:
            failures += 1
            print(f"URL={link} ERROR={type(exc).__name__}: {exc}")

    # The old project path must not serve a page on the custom domain.
    try:
        with _get(OLD_PATH) as response:
            print(f"OLD_PATH={OLD_PATH} HTTP={response.status} (expected 404)")
            failures += 1
    except urllib.error.HTTPError as exc:
        print(f"OLD_PATH={OLD_PATH} HTTP={exc.code} (expected 404)")
        if exc.code != 404:
            failures += 1
    except Exception as exc:
        print(f"OLD_PATH={OLD_PATH} ERROR={type(exc).__name__}: {exc}")
        failures += 1

    print(f"PUBLIC_HTTP_CHECKS={len(URLS)} ERRORS={failures}")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
