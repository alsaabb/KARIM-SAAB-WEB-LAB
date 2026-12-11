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
        self.assertIn("<h1>عبد الكريم بن ابراهيم الصعب</h1>", s)

    def test_english_official_name(self):
        s = (ROOT / "dist/share/en/home.html").read_text(encoding="utf-8")
        self.assertNotIn("Abdulkarim Al Saab", s)
        self.assertIn("Abdulkarim bin Ibrahim Alsaab", s)
        self.assertIn("KARIM SAAB", s)

    def test_faq_visible_matches_json_ld(self):
        s = (ROOT / "dist/index.html").read_text(encoding="utf-8")
        questions = []
        for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
            try:
                data = json.loads(m.group(1))
            except json.JSONDecodeError:
                continue

            def walk(o):
                if isinstance(o, dict):
                    if o.get("@type") == "Question":
                        questions.append(o["name"])
                    for v in o.values():
                        walk(v)
                elif isinstance(o, list):
                    for v in o:
                        walk(v)

            walk(data)
        self.assertEqual(len(questions), 4)
        body = re.sub(r"<script.*?</script>", "", s, flags=re.S)
        self.assertIn('id="ks-faq"', body)
        for q in questions:
            self.assertIn(q, body)


if __name__ == "__main__":
    unittest.main()
