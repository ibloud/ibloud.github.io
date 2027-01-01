"""Dependency-free, read-only social share-card release check.

Pass one or more public HTTPS page URLs (or --file generated HTML paths).
Use the existing approved project image or a relevant original image; do not
create a new image just to satisfy this check. No cookies or credentials.
"""
import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
import sys

IMAGE_TYPES = {"image/png", "image/jpeg", "image/webp", "image/gif"}
MAX_HTML = 4 * 1024 * 1024


class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = {}
        self.in_head = False

    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        if self.in_head and tag == "meta":
            attrs = dict(attrs)
            name = attrs.get("property") or attrs.get("name")
            if name:
                self.tags.setdefault(name, []).append(attrs.get("content", "").strip())

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False


def https_url(value):
    try:
        url = urlsplit(value)
        return url.scheme == "https" and bool(url.hostname) and not url.username and not url.password
    except ValueError:
        return False


def validate(html):
    metadata = Metadata()
    metadata.feed(html)
    errors = []
    required = ("og:title", "og:description", "og:url", "og:image",
                "og:image:width", "og:image:height", "og:image:alt",
                "twitter:card", "twitter:image", "twitter:image:alt")
    values = {}
    for name in required:
        found = metadata.tags.get(name, [])
        if len(found) != 1 or not found[0]:
            errors.append(f"{name}: expected one nonempty tag")
        else:
            values[name] = found[0]
    for name in ("og:url", "og:image", "twitter:image"):
        if name in values and not https_url(values[name]):
            errors.append(f"{name}: expected an absolute HTTPS URL")
    if values.get("twitter:card") not in (None, "summary_large_image"):
        errors.append("twitter:card: expected summary_large_image")
    if "og:image" in values and "twitter:image" in values and values["og:image"] != values["twitter:image"]:
        errors.append("Open Graph and Twitter image differ")
    for name, minimum in (("og:image:width", 1200), ("og:image:height", 600)):
        if name in values and (not values[name].isdigit() or int(values[name]) < minimum):
            errors.append(f"{name}: expected at least {minimum}px")
    return errors, values.get("og:image")


def fetch_page(url):
    if not https_url(url):
        raise ValueError("expected public HTTPS URL")
    request = Request(url, headers={"User-Agent": "LoptrLab-ShareCardCheck/1.0"})
    with urlopen(request, timeout=15) as response:
        if not https_url(response.geturl()) or response.headers.get_content_type() != "text/html":
            raise ValueError("page did not return HTTPS HTML")
        body = response.read(MAX_HTML + 1)
        if len(body) > MAX_HTML:
            raise ValueError("HTML exceeds check limit")
        return body.decode(response.headers.get_content_charset() or "utf-8", errors="replace")


def image_check(url):
    if not https_url(url):
        return "image must use HTTPS"
    request = Request(url, headers={"User-Agent": "LoptrLab-ShareCardCheck/1.0", "Range": "bytes=0-31"})
    try:
        with urlopen(request, timeout=15) as response:
            if not https_url(response.geturl()) or response.headers.get_content_type() not in IMAGE_TYPES:
                return "image did not return a supported HTTPS image MIME type"
            data = response.read(32)
            if not (data.startswith((b"\x89PNG\r\n\x1a\n", b"\xff\xd8\xff", b"GIF87a", b"GIF89a"))
                    or (data.startswith(b"RIFF") and data[8:12] == b"WEBP")):
                return "image response lacks an expected image signature"
    except (URLError, OSError, ValueError) as error:
        return f"image unavailable: {error}"
    return None


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("urls", nargs="*", help="Public page URLs to check")
    parser.add_argument("--file", action="append", default=[], help="Generated local HTML (no network)")
    args = parser.parse_args(argv)
    if not args.urls and not args.file:
        parser.error("provide page URLs and/or --file paths")
    failed = False
    for label, local in [(x, True) for x in args.file] + [(x, False) for x in args.urls]:
        try:
            html = Path(label).read_text(encoding="utf-8") if local else fetch_page(label)
            errors, image = validate(html)
            if not local and image and https_url(image):
                unavailable = image_check(image)
                if unavailable:
                    errors.append(unavailable)
        except (URLError, OSError, ValueError) as error:
            errors = [str(error)]
        if errors:
            failed = True
            print(f"FAIL {label}: {'; '.join(errors)}")
        else:
            print(f"PASS {label}: declared share card" + (" (local metadata)" if local else " and publicly reachable image"))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
