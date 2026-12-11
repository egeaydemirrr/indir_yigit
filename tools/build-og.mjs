// Paylaşım görseli (og:image): sayfanın kendi girişini 1200×630 olarak çeker.
// Menü, düğmeler ve "Aşağı kaydırın" gizlenir; logo, küre, başlık ve tanıtım cümlesi kalır.
// Başlık ya da giriş değiştiğinde yeniden çalıştır: npm run og   -> netlify-yukle/og.jpg
// (Başlık yazı tipi Google Fonts'tan geldiği için internet bağlantısı gerekir.)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { statSync } from 'node:fs';

const src = new URL('../unitco-web/index.html', import.meta.url).href;
const out = fileURLToPath(new URL('../netlify-yukle/og.jpg', import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, colorScheme: 'light', locale: 'tr-TR' });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(src);
await page.addStyleTag({ content: 'header nav,header .lang,header .menu,.hero .btns,.hero .cue{display:none!important}.hero{min-height:0!important;height:630px!important}.hero .in{bottom:64px!important}' });
await page.evaluate(() => { try { localStorage.removeItem('ut-lang'); } catch (e) {} return document.fonts.ready; });
await page.evaluate(() => window.dispatchEvent(new Event('resize')));
await page.waitForTimeout(3500); // giriş animasyonu bitsin, rotalar çizilsin
const outfit = await page.evaluate(() => document.fonts.check('600 40px Outfit'));
// JPEG: WhatsApp ve benzerleri büyük dosyada önizleme göstermiyor; PNG hali ~480 KB tutuyordu
await page.screenshot({ path: out, type: 'jpeg', quality: 90, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();

if (errors.length) { console.error('Sayfa hatası:', errors); process.exit(1); }
if (!outfit) console.warn('Uyarı: Outfit yüklenemedi; başlık yedek yazı tipiyle çekildi. Bağlantıyı kontrol edip yeniden çalıştır.');
console.log('Hazır:', out, Math.round(statSync(out).size / 1024) + ' KB');
