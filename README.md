# Unitco Trade web sitesi

Unitco Trade'in kurumsal sitesi. Tek HTML dosyası; kütüphane ve derleme adımı yok. Yalnız başlık yazı tipi (Outfit) Google Fonts'tan yüklenir.

## Klasörler

| Yol | Ne |
| --- | --- |
| `unitco-web/index.html` | **Kaynak.** Bütün değişiklikler burada yapılır. |
| `netlify-yukle/` | Netlify'a yüklenen paket: `index.html` (üretilir), `favicon.svg`, `404.html`, `netlify.toml` |
| `unitco-netlify.zip` | Aynı paketin zip'i (üretilir) |
| `unitco-trade.html` | Kaynağın tek dosya kopyası, çift tıklayıp bakmak için (üretilir) |
| `tools/build-netlify.py` | Kaynaktan paketi, zip'i ve kopyayı üretir |
| `tools/screens.js` | Masaüstü ve telefon ekran görüntüsü testi |

## Çalışma

```bash
npm run serve        # http://127.0.0.1:8780 adresinde önizleme
npm run build        # netlify-yukle/, zip ve kopya yeniden üretilir
npm install && npx playwright install chromium
npm run shots        # screenshots/ klasörüne görüntüler
```

## Yayın

Netlify: app.netlify.com → Add new site → Deploy manually → `netlify-yukle` klasörünü (ya da zip'i) sürükle. Güncellemede önce `npm run build`, sonra aynı siteye tekrar sürükle.

## Sayfa yapısı

1. Giriş: koyu zemin, dönen dünya ve Türkiye'ye altın rotalar (canvas).
2. Değer zinciri: kaydırmayla ilerleyen çizgi panorama (SVG, sticky + scroll-scrub). 8 sahne: Tarım, Ticaret, Sanayi, İthalat, Otomotiv (traktör ve tarım ekipmanları), Anne Bebek ve Çocuk Ürünleri, Depo, E-ticaret. Sonda koli logonun noktasına dönüşür.
3. Hakkımızda (zaman çizelgesi), Faaliyet alanları (kartlar), Nasıl çalışıyoruz, İletişim.

Metinler TR/EN, betiğin başındaki `T` nesnesinde.
