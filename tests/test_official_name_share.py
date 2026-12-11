from html import unescape
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class OfficialNameSharePages(unittest.TestCase):
    def test_arabic_official_name(self):
        s = (ROOT / "dist/share/ar/home.html").read_text(encoding="utf-8")
        self.assertNotIn("عبدالكريم الصعب", s)
        self.assertIn('<meta property="og:site_name" content="عبد الكريم بن ابراهيم الصعب">', s)
        self.assertIn('<meta property="og:title" content="عبد الكريم بن ابراهيم الصعب">', s)
        self.assertIn('<meta name="twitter:title" content="عبد الكريم بن ابراهيم الصعب">', s)
        self.assertIn("<title>عبد الكريم بن ابراهيم الصعب | KARIM SAAB</title>", s)
        self.assertIn("<h1>عبد الكريم بن ابراهيم الصعب</h1>", s)

    def test_english_official_name(self):
        s = (ROOT / "dist/share/en/home.html").read_text(encoding="utf-8")
        self.assertNotIn("Abdulkarim Al Saab", s)
        self.assertIn("Abdulkarim bin Ibrahim Alsaab", s)
        self.assertIn("KARIM SAAB", s)

    def test_faq_visible_matches_json_ld(self):
        s = (ROOT / "dist/index.html").read_text(encoding="utf-8")
        schema = next(
            obj for content in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
            if (obj := json.loads(content)).get("@type") == "FAQPage"
        )
        faq = re.search(r'<section id="ks-faq"[^>]*>(.*?)</section>', s, re.S).group(1)
        entries = re.findall(r"<details[^>]*>(.*?)</details>", faq, re.S)
        self.assertEqual(len(entries), 4)
        self.assertEqual(len(schema["mainEntity"]), 4)
        for entry, entity in zip(entries, schema["mainEntity"]):
            questions = re.findall(r'<span lang="(?:ar" dir="rtl|en" dir="ltr)"[^>]*>(.*?)</span>', entry)
            answers = re.findall(r'<p lang="(?:ar" dir="rtl|en" dir="ltr)">(.*?)</p>', entry)
            self.assertEqual(" | ".join(map(unescape, questions)), entity["name"])
            self.assertEqual(" ".join(map(unescape, answers)), entity["acceptedAnswer"]["text"])


if __name__ == "__main__":
    unittest.main()
