# Unitco Trade sitesi: bağlam ve kararlar

Bu dosya projeye başka bilgisayarda devam ederken bağlam içindir. Yanıtlar Türkçe, kısa ve sade olsun.

## Şirket
- Unitco Trade, 2024'te kuruldu; ithalat ve ticaret şirketi. Merkez: Öğretmenler Cad. No:6, Cubes Ankara B Blok 72, Çukurambar, Ankara. E-posta: info@unitcotrade.com (gerçek).
- **Ana faaliyet alanı:** Kidsnjoy markasıyla anne, bebek ve çocuk ürünleri (EN: Mother, Baby & Kids Products / Juvenile Products). Diğer marka: Sipnjoy (sitesi yok, "Site yakında").
- Aynı aile çatısı altında: Gülümoğlu Yem (Çorum, yem üretimi, 2011) ve UNL Commodities (tarımsal emtia ticareti, 2025). Sitede "ortaklık" kelimesi kullanılmaz.
- Aile geçmişi: 1970'lerde çiftçilik ve ikinci el traktör alım satımı; 1990'larda Karadeniz Ticaret şirketi ile Türk Traktör bayiliği; 1991 Ünal Yem'in kuruluşu; 2011 Ünal Yem pay devri ve Gülümoğlu Yem'in kuruluşu; 2024 Unitco Trade; 2025 UNL Commodities.
- 8 faaliyet alanı: Tarım, Ticaret, Sanayi, İthalat, Otomotiv (başlık "Otomotiv", altında "Traktör ve tarım ekipmanları", çizim traktör), Anne Bebek ve Çocuk Ürünleri, Depo (perakende deposu), E-ticaret (marka ya da bağlantı yok, bilerek boş).

## Tasarım
- Marka renkleri: Pantone 419 C **#212322** (yeşil tonsuz nötr siyah), Pantone 7509 C **#D6A461**. Değer zinciri sahnesi marka kartı gibi beyaz gök + #F3F3F3 zemin.
- Açık zeminde altın yazı okunmaz (2.25:1); yazı için koyu altın #7A5C2C kullan.
- Başlıklar Outfit, metin sistem fontu. Her bölüm başlığı logodaki altın noktayla biter.
- Logo elle çizilmiş SVG (`<symbol id="mk">`).
- Kidsnjoy logosu markanın kendi dosyasından çevrildi: `unitco-web/assets/brand/kidsnjoy.svg`; sayfada `<symbol id="kj">` olarak gömülü, değer zincirindeki dükkân tabelasında kullanılır.
- Değer zincirinde ikinci sahnenin adı "Emtia"dır (kullanıcı isteği, 2026-12-10); Faaliyet alanları kartında "Ticaret" olarak kalır.
- Giriş başlığı: "Değer zincirinin her halkasında". Küredeki rotalar merkeze (Ankara) iner. Hakkımızda ve Yolculuğumuz metinleri resmî dille yazılır (-mektedir / -mıştır).
- Apple HIG (/apple-design) kurallarına uy: kontrast, 44 px dokunma alanı, azaltılmış hareket desteği.
- Hizalama: üst çubuk, değer zinciri ve bölümler tek kenar çizgisini (`--gut`) paylaşır; alt bölümler aynı üç sütunu (`2fr 4fr 6fr`) kullanır. Üst çubuk opaktır (bulanık cam yok). Koyu tema marka siyahının tonundadır (#181A19 / #212322).
- Kullanıcı soluk/yarı saydam renk, klişe ve "sıra sıra slayt" animasyon istemiyor. Az soru sor, makul varsayımla devam et, ölçmeden "düzgün" deme.

## Teknik yapı
- Kaynak tek dosya: `unitco-web/index.html`. Yayın çıktısı da tek dosya; `npm run build` `vendor/` betiklerini içine gömer.
- Hareket GSAP 3.15.1 ile (çekirdek, ScrollTrigger, SplitText); dosyalar `unitco-web/vendor/` altında, CDN yok. Kaydırma doğaldır (Lenis, ScrollSmoother yok); değer zinciri `position: sticky`, pin kullanılmaz.
- Türkçe metin hem HTML'de hem `T.tr` içinde durur; ikisini birlikte değiştir. `npm run check` farkı yakalar, build bu denetim geçmeden çalışmaz.
- Hareket kuralı: odak anı değer zinciridir. Alt bölümlerde yalnız iki an var (zaman çizgisinin dolması, kart çizimlerinin bir kez çizilmesi); başka "kayarak gelme" eklenmez. Kaydırmaya bağlı saydamlık yok: sahne geçişleri eşik + kısa süreli (≈200 ms) geçişle yapılır.
- Azaltılmış harekette giriş animasyonu yok, değer zinciri her durakta bitmiş sahneyi gösterir, kapanış doğrudan logodur.
- Küre: sabit gövde ayrı tuvalde bir kez çizilir, her karede yalnız çizgiler yenilenir; okunurluk geçişi CSS'tedir. Tuvale tam ekran degrade çizme (kare hızını düşürüyordu).
- Değişiklikten sonra `npm run shots` (hata ve yatay taşma denetimi) çalıştır.

## Kullanıcının silinmesini istedikleri (geri ekleme)
- Hakkımızda'da "Tarımın içinden gelen bir ticaret grubu" başlığı (başlık sadece "Hakkımızda").
- "Yıllık aile deneyimi" ifadesi (yerine "Yıllık sektör tecrübesi").
- "Neden Unitco" altındaki açıklama paragrafı.
- Kapanış logosunun altındaki sektör listesi.
- Tam ekran açılış perdesi (site doğrudan girişle açılır, animasyon girişin altında).
- E-posta için "Taslak" notu.

## Açık işler
- Yolculuğumuz'da Gülümoğlu Yem yılı: kullanıcı "210" yazdı; sitede 2011 bırakıldı, 2010 olup olmadığı kullanıcıya sorulacak.
- Koyu tema cihaz ayarını izler (`color-scheme: light dark`). Her zaman açık temaya sabitleme önerildi, kullanıcı henüz karar vermedi.
- Sitenin bir önizleme kopyası kullanıcının Claude hesabında artifact olarak duruyor; güncellemek için `unitco-trade.html` oraya `index.html` adıyla yeniden yayınlanır (artifact listesinden bulunur).
- Sipnjoy marka logosu (şimdilik yazı). Kidsnjoy logosu yalnız sahnedeki tabelada; kart bağlantısı hâlâ yazı.
- Otomotivde tam olarak ne yapıldığı (ithalat, bayilik, yedek parça) netleşirse metin güncellenir.
- Netlify'a alan adı bağlama (unitcotrade.com). Bağlanınca paket `SITE_URL=https://unitcotrade.com npm run build` ile üretilir (paylaşım görseli ve kurum bilgisi tam adres ister; varsayılan şimdiki Netlify adresi).
