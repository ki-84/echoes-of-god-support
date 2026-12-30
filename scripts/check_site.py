#!/usr/bin/env python3
"""Validates all HTML pages, internal links, images, metadata, and sitemap under docs/."""

from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import sys
import urllib.parse
import xml.etree.ElementTree as ET

REPO_BASE_PATH = "/echoes-of-god-support/"
SITE_ORIGIN = "https://ki-84.github.io"
DOCS = Path(__file__).resolve().parent.parent / "docs"
EXPECTED_PAGES = [
    DOCS / "index.html",
    DOCS / "support" / "index.html",
    DOCS / "privacy" / "index.html",
    DOCS / "terms" / "index.html",
    DOCS / "sources" / "index.html",
    DOCS / "404.html",
]


class SiteHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[tuple[str, str, str]] = []
        self.title = ""
        self.meta_desc = ""
        self.canonical = ""
        self.og_image = ""
        self._in_title = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v or "") for k, v in attrs}
        if tag == "title":
            self._in_title = True
        if tag == "meta":
            if attr_map.get("name") == "description":
                self.meta_desc = attr_map.get("content", "")
            if attr_map.get("property") == "og:image":
                self.og_image = attr_map.get("content", "")
        if tag == "link" and attr_map.get("rel") == "canonical":
            self.canonical = attr_map.get("href", "")
        for key in ("href", "src"):
            val = attr_map.get(key)
            if val:
                self.refs.append((tag, key, val))

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False

    def handle_data(self, data: str) -> None:
        if self._in_title:
            self.title += data


def resolve_local(page: Path, ref: str) -> Path | None:
    parsed = urllib.parse.urlsplit(ref)
    if parsed.scheme in ("http", "https", "mailto", "tel", "data", "javascript"):
        return None
    if not parsed.path:
        return None
    path_str = parsed.path
    if path_str.startswith(REPO_BASE_PATH):
        path_str = path_str[len(REPO_BASE_PATH) :]
        target = DOCS / path_str
    elif path_str.startswith("/"):
        target = DOCS / path_str.lstrip("/")
    else:
        target = (page.parent / path_str).resolve()
    if target.is_dir():
        target = target / "index.html"
    return target


def main() -> int:
    errors: list[str] = []

    for page in EXPECTED_PAGES:
        if not page.exists():
            errors.append(f"Missing page: {page}")
            continue
        html = page.read_text(encoding="utf-8")
        parser = SiteHTMLParser()
        parser.feed(html)

        rel = page.relative_to(DOCS)
        if not parser.title.strip():
            errors.append(f"Missing <title> in {rel}")
        if page.name != "404.html":
            if not parser.meta_desc.strip():
                errors.append(f"Missing meta description in {rel}")
            if not parser.canonical.startswith(f"{SITE_ORIGIN}{REPO_BASE_PATH}"):
                errors.append(f"Missing or invalid canonical URL in {rel}: {parser.canonical!r}")
            if not parser.og_image.startswith(f"{SITE_ORIGIN}{REPO_BASE_PATH}"):
                errors.append(f"Missing or invalid og:image in {rel}: {parser.og_image!r}")

        for tag, key, ref in parser.refs:
            target = resolve_local(page, ref)
            if target is not None and not target.exists():
                errors.append(f"Broken local ref in {rel}: <{tag} {key}=\"{ref}\"> -> {target}")

    required_files = [
        DOCS / ".nojekyll",
        DOCS / "robots.txt",
        DOCS / "sitemap.xml",
        DOCS / "assets" / "style.css",
        DOCS / "assets" / "app.js",
        DOCS / "assets" / "images" / "app-icon.png",
        DOCS / "assets" / "images" / "apple-touch-icon.png",
        DOCS / "assets" / "images" / "favicon.png",
        DOCS / "assets" / "images" / "og-image.jpg",
        DOCS / "assets" / "images" / "hero-temple.jpg",
        DOCS / "assets" / "images" / "map-colonia.jpg",
    ]
    for extra in required_files:
        if not extra.exists():
            errors.append(f"Missing required file: {extra}")
        elif extra.name != ".nojekyll" and extra.stat().st_size == 0:
            errors.append(f"Empty required file: {extra}")

    # Validate sitemap.xml matches actual docs pages
    sitemap = DOCS / "sitemap.xml"
    if sitemap.exists():
        try:
            tree = ET.parse(sitemap)
            root = tree.getroot()
            ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
            locs = [el.text.strip() for el in root.findall("sm:url/sm:loc", ns) if el.text]
            if not locs:
                errors.append("sitemap.xml contains no <loc> entries")
            for loc in locs:
                prefix = f"{SITE_ORIGIN}{REPO_BASE_PATH}"
                if not loc.startswith(prefix):
                    errors.append(f"Unexpected sitemap URL: {loc}")
                    continue
                sub = loc[len(prefix) :]
                target = DOCS / sub if sub else DOCS / "index.html"
                if target.is_dir():
                    target = target / "index.html"
                if not target.exists():
                    errors.append(f"Sitemap URL does not map to file: {loc} -> {target}")
        except ET.ParseError as exc:
            errors.append(f"Invalid sitemap.xml: {exc}")

    if errors:
        for err in errors:
            print("ERROR:", err)
        return 1

    print(f"OK: Verified {len(EXPECTED_PAGES)} HTML pages, sitemap.xml, metadata, internal links, and all image assets!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
