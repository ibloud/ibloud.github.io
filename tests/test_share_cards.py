import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("share_cards", Path(__file__).resolve().parents[1] / "tools/check_share_cards.py")
check = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check)

VALID = """<html><head>
<meta property="og:title" content="Example">
<meta property="og:description" content="Original project">
<meta property="og:url" content="https://example.com/example/">
<meta property="og:image" content="https://example.com/assets/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Original concept art">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://example.com/assets/share.png">
<meta name="twitter:image:alt" content="Original concept art">
</head><body></body></html>"""


class ShareCardTests(unittest.TestCase):
    def test_valid_card(self):
        self.assertEqual(check.validate(VALID), ([], "https://example.com/assets/share.png"))

    def test_missing_actual_image_despite_dimensions(self):
        html = VALID.replace('<meta property="og:image" content="https://example.com/assets/share.png">', '')
        self.assertIn("og:image: expected one nonempty tag", check.validate(html)[0])

    def test_duplicate_image(self):
        html = VALID.replace("</head>", '<meta property="og:image" content="https://example.com/other.png"></head>')
        self.assertIn("og:image: expected one nonempty tag", check.validate(html)[0])

    def test_relative_image_and_inconsistent_card(self):
        html = VALID.replace('property="og:image" content="https://example.com/assets/share.png"', 'property="og:image" content="/share.png"')
        errors, _ = check.validate(html)
        self.assertIn("og:image: expected an absolute HTTPS URL", errors)
        self.assertIn("Open Graph and Twitter image differ", errors)

    def test_low_resolution_and_missing_alt(self):
        html = VALID.replace('content="1200"', 'content="500"').replace('name="twitter:image:alt" content="Original concept art"', 'name="twitter:image:alt" content=""')
        errors, _ = check.validate(html)
        self.assertIn("og:image:width: expected at least 1200px", errors)
        self.assertIn("twitter:image:alt: expected one nonempty tag", errors)

    def test_body_tags_do_not_count(self):
        self.assertTrue(check.validate(VALID.replace("<head>", "<body>").replace("</head>", "</body>"))[0])

    def test_http_and_credential_urls_rejected(self):
        self.assertFalse(check.https_url("http://example.com"))
        self.assertFalse(check.https_url("https://u:p@example.com"))
        self.assertTrue(check.https_url("https://example.com"))


if __name__ == "__main__":
    unittest.main()
