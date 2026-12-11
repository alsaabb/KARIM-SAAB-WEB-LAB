"""Owner-approved cycling country cards (approved 2026-12-10).

The 13 cards replace the generic cycling image on the Adventures list.
Artwork is unchanged; there is no visible AI badge — the AI-edit
disclosure lives in the bilingual alt text, as approved.
"""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXPECTED = [
    ("legacy-5", "france"), ("legacy-6", "belgium"),
    ("legacy-7", "netherlands"), ("legacy-8", "greece"),
    ("legacy-9", "finland"), ("legacy-10", "sweden"),
    ("legacy-11", "norway"), ("legacy-12", "denmark"),
    ("legacy-13", "japan"), ("legacy-15", "england"),
    ("legacy-16", "wales"), ("legacy-17", "ireland"),
    ("legacy-18", "scotland"),
]


def journeys():
    src = (ROOT / "dist/app.js").read_text(encoding="utf-8")
    match = re.search(r"const journeys = (\[.*?\n\]);", src, re.S)
    return json.loads(match.group(1))


class CountryCardsTest(unittest.TestCase):
    def test_thirteen_cards_in_approved_order(self):
        cards = [j for j in journeys() if j.get("imgAlt")]
        self.assertEqual([(j["slug"], j["img"].split("/")[-1][:-5])
                          for j in cards], EXPECTED)

    def test_images_exist_and_within_size_limit(self):
        for _, name in EXPECTED:
            path = ROOT / f"dist/assets/country-cards/{name}.webp"
            self.assertTrue(path.is_file(), path)
            self.assertLessEqual(path.stat().st_size, 250 * 1024, path)

    def test_alt_text_carries_ai_disclosure_bilingually(self):
        for journey in journeys():
            if not journey.get("imgAlt"):
                continue
            self.assertIn("بالذكاء الاصطناعي", journey["imgAlt"][0])
            self.assertIn("AI-edited", journey["imgAlt"][1])

    def test_card_alt_is_rendered(self):
        app = (ROOT / "dist/app.js").read_text(encoding="utf-8")
        self.assertIn("it.imgAlt?esc(v(it,'imgAlt'))", app)


if __name__ == "__main__":
    unittest.main()
