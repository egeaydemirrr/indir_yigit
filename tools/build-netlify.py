#!/usr/bin/env python3
"""unitco-web/index.html'den Netlify yükleme paketini üretir.

Kullanım (proje kökünde):  python3 tools/build-netlify.py
Çıktı: netlify-yukle/index.html, unitco-trade.html (tek dosya kopya), unitco-netlify.zip
favicon.svg, 404.html ve netlify.toml netlify-yukle/ içinde elle tutulur.
"""
import pathlib, re, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "unitco-web" / "index.html"
OUT = ROOT / "netlify-yukle"

META = """<meta name="description" content="Unitco Trade; anne, bebek ve çocuk ürünlerinden tarıma, ithalattan e-ticarete sekiz alanda faaliyet gösteren Ankara merkezli bir ithalat ve ticaret şirketidir.">
<meta name="theme-color" content="#212322">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:title" content="Unitco Trade">
<meta property="og:description" content="Anne, bebek ve çocuk ürünlerinden tarıma, ithalattan e-ticarete sekiz alanda faaliyet gösteren ithalat ve ticaret şirketi.">
<meta property="og:locale" content="tr_TR">"""

src = SRC.read_text(encoding="utf-8")
(ROOT / "unitco-trade.html").write_text(src, encoding="utf-8")

site = re.sub(r'<meta name="claude:search" content="[^"]*">', lambda m: META, src, count=1)
if "og:title" not in site:
    site = site.replace("</title>", "</title>\n" + META, 1)
OUT.mkdir(exist_ok=True)
(OUT / "index.html").write_text(site, encoding="utf-8")

with zipfile.ZipFile(ROOT / "unitco-netlify.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for name in ("index.html", "favicon.svg", "404.html", "netlify.toml"):
        z.write(OUT / name, name)
print("Hazır:", OUT, "ve unitco-netlify.zip")
