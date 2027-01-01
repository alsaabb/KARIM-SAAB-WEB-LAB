"""Regression checks for static homepage entity SEO and snippet-safe sharing UI."""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
BASE = "https://alsaabb.github.io/KARIM-SAAB-WEB-LAB/dist/"
TITLE = "عبد الكريم بن ابراهيم الصعب | KARIM SAAB - تطوير عقاري ومغامرات حول العالم"
DESCRIPTION = "الموقع الرسمي لـ عبد الكريم بن ابراهيم الصعب (KARIM SAAB): الرئيس التنفيذي لمجموعة مشاريع الصعب العقارية والفندقية، وموثق رحلات المغامرات حول العالم بالدراجة والقطب الشمالي."


class HomepageMetadataTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (DIST / "index.html").read_text(encoding="utf-8")
        cls.head = cls.html.split("</head>", 1)[0]
        cls.schemas = [
            json.loads(s) for s in re.findall(
                r'<script type="application/ld\+json">(.*?)</script>',
                cls.head, re.S,
            )
        ]

    def test_static_metadata_and_single_canonical(self):
        self.assertIn("<title>" + TITLE + "</title>", self.head)
        self.assertIn('<meta name="description" content="' + DESCRIPTION + '">', self.head)
        self.assertEqual(self.head.count('<link rel="canonical" href="' + BASE + '"'), 1)
        self.assertNotIn(BASE + "index.html", self.head)

    def test_complete_social_metadata(self):
        for prop in ("og:type", "og:title", "og:description", "og:url", "og:site_name",
                     "og:locale", "og:locale:alternate", "og:image", "og:image:alt"):
            self.assertIn('property="' + prop + '"', self.head)
        self.assertIn('property="og:type" content="profile"', self.head)
        self.assertIn('property="og:site_name" content="KARIM SAAB"', self.head)
        for name in ("twitter:card", "twitter:title", "twitter:description",
                     "twitter:image", "twitter:image:alt"):
            self.assertIn('name="' + name + '"', self.head)

    def test_two_valid_linked_schema_blocks(self):
        self.assertEqual(len(self.schemas), 2)
        self.assertTrue(all(s["@context"] == "https://schema.org" for s in self.schemas))
        entities = {e["@type"]: e for e in self.schemas[0]["@graph"]}
        person, company = entities["Person"], entities["Organization"]
        self.assertEqual(person["name"], "عبد الكريم بن ابراهيم الصعب")
        self.assertEqual(person["worksFor"]["@id"], company["@id"])
        self.assertEqual(company["foundingDate"], "1975")
        self.assertEqual(company["url"], "https://alsaab.co")
        self.assertEqual(person["sameAs"], [
            "https://www.instagram.com/karim_saab/",
            "https://www.instagram.com/alsaab.co/",
            "https://www.tiktok.com/@alsaabb",
            "https://www.facebook.com/alsaab.sa",
            "https://www.youtube.com/@ALSAABB",
            "https://www.youtube.com/c/Abdulkarimalsaabcomsa",
            "https://x.com/alsaabb1",
            "https://x.com/karim_saab",
            "https://www.linkedin.com/in/alsaab",
            "https://www.pinterest.com/aalsaabb/",
            "https://alsaabb.tumblr.com/",
            "https://alsaaab.blogspot.com/",
            "https://t.me/alsaaab",
            "https://www.snapchat.com/add/alsaab",
            "https://linktr.ee/ALSAABB",
            "https://manhom.com/شخصيات/عبدالكريم-بن-ابراهيم-الصعب/",
        ])
        self.assertEqual(self.schemas[1]["@type"], "WebSite")
        self.assertEqual(self.schemas[1]["author"]["@id"], person["@id"])

    def test_client_side_homepage_preserves_metadata(self):
        js = (DIST / "enhancements.js").read_text(encoding="utf-8")
        app = (DIST / "app.js").read_text(encoding="utf-8")
        self.assertIn("const homepageTitle = document.title;", app)
        self.assertIn("if(document.title!==homepageTitle)document.title=homepageTitle", app)
        self.assertIn("meta.content!==homepageDescription", app)
        self.assertIn("if(r && heading)", js)
        self.assertIn('id="ks-share-status" data-nosnippet', js)
        share = (DIST / "bilingual-share-v1.js").read_text(encoding="utf-8")
        self.assertIn('<p data-nosnippet>', share)

    def test_late_render_wrapper_does_not_override_homepage_metadata(self):
        # The last loaded wrapper used to replace the homepage title/description
        # after enhancements.js restored the approved static title.
        js = (DIST / "master-update.js").read_text(encoding="utf-8")
        self.assertIn("if(h && r){", js)
        self.assertIn('const ar=state.lang===\'ar\',r=state.route.split(\'?\')[0]', js)
        self.assertIn('document.title=h.textContent', js)
        self.assertIn('if(description)description.content=', js)

    def test_root_remains_unindexed_redirect(self):
        root = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('<meta name="robots" content="noindex,follow">', root)
        # The stub is served both at the custom domain root and at the github.io
        # project path, so its redirect target must be relative to the document.
        self.assertIn('content="0; url=dist/"', root)
        self.assertIn("new URL('dist/', window.location.href)", root)
        self.assertIn('href="dist/"', root)

    def test_root_stub_redirect_resolves_on_every_host(self):
        import urllib.parse

        root = (ROOT / "index.html").read_text(encoding="utf-8")
        target = re.search(r'content="0; url=([^"]+)"', root).group(1)
        for base in ("https://karimsaab.com/", "https://alsaabb.github.io/KARIM-SAAB-WEB-LAB/"):
            self.assertEqual(urllib.parse.urljoin(base, target), base + "dist/")


if __name__ == "__main__":
    unittest.main()
