# Unitco Trade web sitesi

Unitco Trade'in kurumsal sitesi. Kaynak tek HTML dosyasıdır; yayınlanan çıktı da tek dosyadır. Hareket için GSAP (çekirdek, ScrollTrigger, SplitText) kullanılır; dosyaları repoda durur, CDN yoktur. Dışarıdan yalnız başlık yazı tipi (Outfit) Google Fonts'tan yüklenir.

## Klasörler

| Yol | Ne |
| --- | --- |
| `unitco-web/index.html` | **Kaynak.** Bütün değişiklikler burada yapılır (HTML, CSS ve betik aynı dosyada). |
| `unitco-web/assets/brand/` | Marka logoları (Kidsnjoy SVG). Sayfa bunları dosyadan yüklemez; logo `index.html` içine gömülüdür, bu klasör kaynak kopyadır |
| `unitco-web/vendor/` | Sayfanın bağladığı betikler: GSAP 3.15.1 dosyaları ve `land.js` (küredeki kıyı çizgileri, üretilir) |
| `netlify-yukle/` | Netlify'a yüklenen paket: `index.html` (üretilir), `og.jpg` (üretilir), `favicon.svg`, `404.html`, `netlify.toml` |
| `unitco-netlify.zip` | Aynı paketin zip'i (üretilir) |
| `unitco-trade.html` | Kaynağın tek dosya kopyası, çift tıklayıp bakmak için (üretilir) |
| `tools/build-netlify.py` | Kaynaktan paketi, zip'i ve kopyayı üretir; `vendor/` betiklerini sayfanın içine gömer |
| `tools/check-i18n.mjs` | Metin denetimi: HTML'deki Türkçe metin ile betikteki `T` tablosu aynı mı, TR ve EN aynı yapıda mı |
| `tools/build-og.mjs` | Paylaşım görselini (`og.jpg`) sayfanın girişinden çeker |
| `tools/build-land.mjs` | Kıyı verisini (`vendor/land.js`) Natural Earth 110m verisinden üretir |
| `tools/screens.js` | Ekran görüntüsü testi: masaüstü ve telefon, koyu tema, azaltılmış hareket |

## Çalışma

Gerekenler: Node.js 18 ya da üstü ve Python 3 (derleme betiği için).

```bash
npm install && npx playwright install chromium   # bir kez

npm run serve        # http://127.0.0.1:8780 adresinde önizleme
npm run check        # metin denetimi
npm run build        # metin denetimi + netlify-yukle/, zip ve tek dosya kopya
npm run shots        # screenshots/ klasörüne görüntüler; hata ya da yatay taşma varsa hata koduyla çıkar
npm run shots -- built   # aynı test, üretilen unitco-trade.html üzerinde
npm run og           # paylaşım görseli (giriş ya da başlık değişince)
npm run land         # kıyı verisi (yalnız veri ya da sadeleştirme ayarı değişince)
```

## Metin değiştirirken

Türkçe metin iki yerde durur: HTML'de (betik çalışmasa da, arama motorlarında da okunsun diye) ve betiğin başındaki `T.tr` tablosunda (dil değişimi için). İngilizcesi yalnız `T.en` içindedir. Bir metni değiştirirken ikisini de güncelle; `npm run check` unutulanı söyler ve `npm run build` denetim geçmeden paket üretmez.

## Yayın

Netlify: app.netlify.com → Add new site → Deploy manually → `netlify-yukle` klasörünü (ya da zip'i) sürükle. Güncellemede önce `npm run build`, sonra aynı siteye tekrar sürükle.

Paylaşım görseli ve kurum bilgisi tam adres ister. Varsayılan adres sitenin bugünkü Netlify adresidir (`https://unitcoo.netlify.app`). Alan adı bağlanınca paketi şöyle üret:

```bash
SITE_URL=https://unitcotrade.com npm run build
```

## Sayfa yapısı

1. Giriş: koyu zemin, kıtaları çizili dönen dünya, Türkiye vurgulu, merkeze (Ankara) gelen altın rotalar (canvas). Açılışta küre ve başlık bir kez sırayla belirir.
2. Değer zinciri: kaydırmayla ilerleyen çizgi panorama (SVG, `position: sticky`; kaydırma konumunu ScrollTrigger verir, çizim kare hızından bağımsız yumuşatılır). 8 sahne: Tarım, Ticaret, Sanayi, İthalat, Otomotiv (traktör ve tarım ekipmanları), Anne Bebek ve Çocuk Ürünleri, Depo, E-ticaret. Sonda koli logonun noktasına dönüşür. "Bölümü atla" bağlantısı Hakkımızda'ya geçer.
3. Hakkımızda (zaman çizelgesi), Faaliyet alanları (kartlar), Nasıl çalışıyoruz, İletişim.

Azaltılmış hareket tercihinde giriş animasyonu ve yumuşatma yoktur; her şey son haliyle görünür. Açık ve koyu tema tarayıcı ayarını izler.

Metinler TR/EN, betiğin başındaki `T` nesnesinde.
