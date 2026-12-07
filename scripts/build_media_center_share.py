#!/usr/bin/env python3
"""Generate the bilingual Media Center share pages from dist/data/media-center.json.

Creates/updates only media-*.html share pages; appends missing sitemap URLs.
Run on a review branch, then run scripts/build_seo_share.py --write and the registry builder.
"""
from __future__ import annotations

import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
DATA = DIST / "data" / "media-center.json"
BASE = "https://alsaabb.github.io/KARIM-SAAB-WEB-LAB/dist/"
ESC = lambda v: html.escape(str(v), quote=True)


def page_html(page: dict, pages: list, lang: str) -> str:
    ar = lang == "ar"
    k = lambda f: page[f + ("_ar" if ar else "_en")]
    stem = "media-" + page["slug"]
    link = BASE + "share/" + lang + "/" + stem + ".html"
    link_ar = BASE + "share/ar/" + stem + ".html"
    link_en = BASE + "share/en/" + stem + ".html"
    title = k("title")
    desc = k("intro")
    first = BASE + page["items"][0]["image"]
    app = BASE + "index.html#/" + lang + "/content/media-center"
    person = "عبدالكريم بن إبراهيم الصعب" if ar else "KARIM SAAB"
    graph = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": title,
        "description": desc,
        "inLanguage": lang,
        "url": link,
        "author": {"@type": "Person", "name": person},
        "image": [BASE + i["image"] for i in page["items"]],
    }
    cards = []
    for it in page["items"]:
        t = it["title_" + lang]
        meta = it["meta_" + lang]
        cards.append(
            "<figure><img src=\"" + BASE + it["image"] + "\" alt=\"" + ESC(it["alt_" + lang]) + "\" width=\"" + str(it["width"]) + "\" height=\"" + str(it["height"]) + "\" loading=\"lazy\" decoding=\"async\">"
            "<figcaption>" + ("<strong>" + ESC(t) + "</strong>" if t else "") + ("<span>" + ESC(meta) + "</span>" if meta else "") + "</figcaption></figure>"
        )
    nav = " ".join(
        "<a href=\"" + BASE + "share/" + lang + "/media-" + p["slug"] + ".html\">" + ESC(p["title_" + lang]) + "</a>"
        for p in pages
        if p["slug"] != page["slug"]
    )
    back = "المركز الإعلامي" if ar else "Media Center"
    call = "العودة إلى المركز الإعلامي" if ar else "Back to the Media Center"
    note = (
        "الصور أُعيد تحسين وضوحها دون إضافة تفاصيل غير موجودة في الأصل. العناوين والبيانات كما تظهر على الصفحات الأصلية."
        if ar else
        "Images were cleaned up for clarity without adding detail that is not in the original. Headlines and details are as printed on the original pages."
    )
    return (
        '<!doctype html><html lang="' + lang + '" dir="' + ("rtl" if ar else "ltr") + '"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow">'
        '<title>' + ESC(title) + ' | KARIM SAAB</title>'
        '<meta name="description" content="' + ESC(desc) + '">'
        '<link rel="canonical" href="' + link + '">'
        '<link rel="alternate" hreflang="ar" href="' + link_ar + '">'
        '<link rel="alternate" hreflang="en" href="' + link_en + '">'
        '<link rel="alternate" hreflang="x-default" href="' + link_en + '">'
        '<meta property="og:type" content="article"><meta property="og:site_name" content="KARIM SAAB">'
        '<meta property="og:title" content="' + ESC(title) + '"><meta property="og:description" content="' + ESC(desc) + '">'
        '<meta property="og:image" content="' + first + '"><meta property="og:url" content="' + link + '">'
        '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + ESC(title) + '">'
        '<meta name="twitter:description" content="' + ESC(desc) + '"><meta name="twitter:image" content="' + first + '">'
        '<script type="application/ld+json">' + json.dumps(graph, ensure_ascii=False).replace("<", "\\u003C") + '</script>'
        '<style>body{margin:0;background:#f8f4ee;color:#183049;font:18px/1.9 system-ui,Tahoma,Arial,sans-serif}'
        'main{max-width:960px;margin:4vh auto;padding:20px}h1{font-size:clamp(28px,6vw,42px);margin:.3em 0}'
        'a{color:#9b723e}.btn{display:inline-block;background:#142d42;color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none}'
        '.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px;margin:26px 0}'
        'figure{margin:0;background:#fff;border:1px solid #e3d8c5;border-radius:10px;overflow:hidden}'
        'figure img{width:100%;height:auto;display:block}figcaption{padding:12px 14px;font-size:16px;line-height:1.7}'
        'figcaption strong{display:block}figcaption span{display:block;color:#5d6b78;font-size:14px}'
        '.note{font-size:14px;color:#6b5d48}.more a{margin-inline-end:14px}</style></head><body><main>'
        '<small>' + ESC(person) + ' | KARIM SAAB</small><h1>' + ESC(title) + '</h1><p>' + ESC(desc) + '</p>'
        '<div class="grid">' + "".join(cards) + '</div><p class="note">' + ESC(note) + '</p>'
        '<p><a class="btn" href="' + app + '">' + call + '</a></p><p class="more"><strong>' + ESC(back) + ':</strong> ' + nav + '</p>'
        '</main></body></html>\n'
    )


def build() -> None:
    pages = json.loads(DATA.read_text(encoding="utf-8"))["pages"]
    sitemap = DIST / "sitemap.xml"
    xml = sitemap.read_text(encoding="utf-8")
    additions = []
    for page in pages:
        for lang in ("ar", "en"):
            rel = "share/" + lang + "/media-" + page["slug"] + ".html"
            dest = DIST / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            doc = page_html(page, pages, lang)
            if not dest.exists() or dest.read_text(encoding="utf-8") != doc:
                dest.write_text(doc, encoding="utf-8")
                print("Updated:", rel)
            url = BASE + rel
            if url not in xml:
                additions.append("<url><loc>" + url + "</loc></url>")
    if additions:
        sitemap.write_text(xml.replace("</urlset>", "".join(additions) + "</urlset>"), encoding="utf-8")
    print("Media Center pages:", 2 * len(pages))
    from build_seo_share import generate
    generate(True)


if __name__ == "__main__":
    build()
