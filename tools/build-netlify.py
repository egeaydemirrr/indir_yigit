#!/usr/bin/env python3
"""unitco-web/index.html'den Netlify yükleme paketini üretir.

Kullanım (proje kökünde):  python3 tools/build-netlify.py
Çıktı: netlify-yukle/index.html, unitco-trade.html (tek dosya kopya), unitco-netlify.zip
favicon.svg, 404.html ve netlify.toml netlify-yukle/ içinde elle tutulur; og.jpg `npm run og` ile üretilir.

Paylaşım görseli ve kurum bilgisi tam adres ister. Varsayılan, sitenin bugün yayında olduğu Netlify adresidir;
alan adı bağlanınca:  SITE_URL=https://unitcotrade.com npm run build

Kaynak, unitco-web/vendor/ altındaki betikleri (GSAP, kıyı verisi) <script src> ile bağlar;
burada hepsi sayfanın içine gömülür, böylece çıktı yine tek dosyadır.
"""
import json, os, pathlib, re, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "unitco-web" / "index.html"
OUT = ROOT / "netlify-yukle"

META = """<meta name="description" content="Unitco Trade; anne, bebek ve çocuk ürünlerinden tarıma, ithalattan e-ticarete sekiz alanda faaliyet gösteren Ankara merkezli bir ithalat ve ticaret şirketidir.">
<meta name="theme-color" content="#212322">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:title" content="Unitco Trade">
<meta property="og:description" content="Anne, bebek ve çocuk ürünlerinden tarıma, ithalattan e-ticarete sekiz alanda faaliyet gösteren ithalat ve ticaret şirketi.">
<meta property="og:locale" content="tr_TR">
<meta property="og:image" content="{site}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Unitco Trade: Değer zincirinin her halkasında">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{org}</script>"""

SITE = os.environ.get("SITE_URL", "https://unitcoo.netlify.app").rstrip("/")
ORG = {
    "@context": "https://schema.org", "@type": "Organization",
    "name": "Unitco Trade", "url": SITE + "/", "email": "info@unitcotrade.com", "foundingDate": "2024",
    "address": {"@type": "PostalAddress", "streetAddress": "Öğretmenler Cad. No:6, Cubes Ankara B Blok 72, Çukurambar",
                "addressLocality": "Ankara", "addressCountry": "TR"},
    "brand": [{"@type": "Brand", "name": "Kidsnjoy", "url": "https://kidsnjoystore.com"}, {"@type": "Brand", "name": "Sipnjoy"}],
}
META = META.replace("{site}", SITE).replace("{org}", json.dumps(ORG, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/"))

def inline_vendor(html):
    def repl(m):
        js = (SRC.parent / m.group(1)).read_text(encoding="utf-8").strip()
        return "<script>" + js.replace("</script", "<\\/script").replace("<!--", "<\\!--") + "</script>"
    out = re.sub(r'<script src="(vendor/[^"]+)"></script>', repl, html)
    assert 'src="vendor/' not in out, "gömülmemiş vendor betiği kaldı"
    return out


src = inline_vendor(SRC.read_text(encoding="utf-8"))
(ROOT / "unitco-trade.html").write_text(src, encoding="utf-8")

site = re.sub(r'<meta name="claude:search" content="[^"]*">', lambda m: META, src, count=1)
if "og:title" not in site:
    site = site.replace("</title>", "</title>\n" + META, 1)
OUT.mkdir(exist_ok=True)
(OUT / "index.html").write_text(site, encoding="utf-8")

with zipfile.ZipFile(ROOT / "unitco-netlify.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for name in ("index.html", "favicon.svg", "og.jpg", "404.html", "netlify.toml"):
        z.write(OUT / name, name)
print("Hazır:", OUT, "ve unitco-netlify.zip", "| adres:", SITE,
      "| index.html", round((OUT / "index.html").stat().st_size / 1024), "KB")
