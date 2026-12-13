import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
BANNED = [
    "النص الكامل المعتمد",
    "Full approved article",
    "APPROVED EDITION",
    "APPROVED SITE RELEASE",
    "الصفحة الجديدة المعتمدة",
    "Open the current approved page",
    "مالك المحتوى",
]


class NoInternalLabelsTest(unittest.TestCase):
    def test_published_pages_have_no_internal_approval_labels(self):
        offenders = []
        for path in (ROOT / "dist" / "share").rglob("*.html"):
            text = path.read_text(encoding="utf-8", errors="ignore")
            for phrase in BANNED:
                if phrase in text:
                    offenders.append(f"{path.relative_to(ROOT)}: {phrase}")
        self.assertEqual([], offenders)

    def test_generators_do_not_emit_approved_article_heading(self):
        for name in ("build_seo_share.py", "publish_v3.py"):
            text = (ROOT / "scripts" / name).read_text(encoding="utf-8")
            self.assertNotIn("النص الكامل المعتمد", text, name)
            self.assertNotIn("Full approved article", text, name)


if __name__ == "__main__":
    unittest.main()
