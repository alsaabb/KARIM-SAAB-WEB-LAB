"""Guard: active code must target the published address, not the retired one.

The site moved to https://karimsaab.com in WEB-002 (PR #96). The old host
`alsaabb.github.io` and the old project path `/KARIM-SAAB-WEB-LAB/dist/` still
answer, but only with redirects, so a probe that targets them is testing a
redirect instead of the site. `scripts/probe_seo_public.py` did exactly that:
it joined the new host to the old project path, every URL 404'd, and nothing
noticed.

Documentation prose (README, docs/), backups/ and the migration rewriter's own
source prefixes are outside this guard by design.
"""
import importlib.util
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCAN_DIRS = ("scripts", "tests", ".github")
OLD_HOST = "alsaabb.github.io"
OLD_PROJECT_PATH = "KARIM-SAAB-WEB-LAB"
PUBLISHED = "https://karimsaab.com"
PUBLISHED_BASE = "https://karimsaab.com/dist/"
ALLOWED = {
    "scripts/seo_domain_migration.py": "rewriter source prefixes",
    "scripts/probe_seo_public.py": "asserts the retired host is absent from the sitemap",
    "tests/test_no_old_host_references.py": "this guard",
}


def _load(name, relative):
    spec = importlib.util.spec_from_file_location(name, ROOT / relative)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class NoOldHostReferences(unittest.TestCase):
    def test_active_code_does_not_name_the_retired_host(self):
        offenders = []
        for directory in SCAN_DIRS:
            for path in sorted((ROOT / directory).rglob("*")):
                if not path.is_file() or "__pycache__" in path.parts:
                    continue
                rel = path.relative_to(ROOT).as_posix()
                if rel in ALLOWED:
                    continue
                try:
                    text = path.read_text(encoding="utf-8")
                except (UnicodeDecodeError, OSError):
                    continue
                for number, line in enumerate(text.splitlines(), 1):
                    if OLD_HOST in line:
                        offenders.append(f"{rel}:{number}: {line.strip()[:120]}")
        self.assertEqual(
            offenders,
            [],
            "Retired host still referenced:\n" + "\n".join(offenders),
        )

    def test_public_probes_target_the_published_path(self):
        probe = _load("probe_seo_public", "scripts/probe_seo_public.py")
        self.assertEqual(probe.BASE, PUBLISHED_BASE)
        for url in probe.URLS:
            self.assertTrue(url.startswith(PUBLISHED_BASE), url)
            self.assertNotIn(OLD_PROJECT_PATH, url)

        public = _load("probe_public_urls", "scripts/probe_public_urls.py")
        self.assertEqual(public.BASE, PUBLISHED + "/")
        for _name, url, _needle in public.CHECKS:
            # The first entry is the site root itself, which is not under /dist/.
            self.assertTrue(url in (PUBLISHED, PUBLISHED + "/") or url.startswith(PUBLISHED_BASE), url)
            self.assertNotIn(OLD_PROJECT_PATH, url)

        browser = (ROOT / "scripts" / "probe_browser.cjs").read_text(encoding="utf-8")
        self.assertIn(PUBLISHED_BASE + "index.html", browser)
        self.assertNotIn(OLD_PROJECT_PATH, browser)


if __name__ == "__main__":
    unittest.main()
