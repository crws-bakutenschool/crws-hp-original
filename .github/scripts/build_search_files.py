import os
from html import escape
from pathlib import Path
from urllib.parse import quote, urlsplit
from xml.etree import ElementTree

base_url = os.environ["PAGES_BASE_URL"].rstrip("/")
if urlsplit(base_url).scheme not in {"http", "https"} or not urlsplit(base_url).netloc:
    raise ValueError("PAGES_BASE_URL must be an absolute HTTP(S) URL")

publish_dir = Path("_site")
sitemap = ElementTree.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
for page in sorted(Path(".").glob("*.html")):
    filename = "" if page.name == "index.html" else quote(page.name)
    page_url = f"{base_url}/{filename}"
    canonical = f'  <link rel="canonical" href="{escape(page_url, quote=True)}">'
    html = page.read_text(encoding="utf-8").replace("</head>", canonical + "\n</head>", 1)
    (publish_dir / page.name).write_text(html, encoding="utf-8")
    entry = ElementTree.SubElement(sitemap, "url")
    ElementTree.SubElement(entry, "loc").text = page_url

ElementTree.indent(sitemap)
ElementTree.ElementTree(sitemap).write(publish_dir / "sitemap.xml", encoding="utf-8", xml_declaration=True)

robots = Path("robots.txt").read_text(encoding="utf-8")
(publish_dir / "robots.txt").write_text(
    f"{robots.rstrip()}\n\nSitemap: {base_url}/sitemap.xml\n", encoding="utf-8"
)
