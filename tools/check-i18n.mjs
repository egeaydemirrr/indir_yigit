// Metin denetimi: sayfadaki sabit Türkçe metin ile betikteki T tablosu aynı mı?
// Türkçe metin iki yerde durur: HTML'de (betik çalışmasa da okunsun diye) ve T.tr içinde (dil değişimi için).
// Biri değişip öbürü unutulursa sayfa açılırken metin bir an eski haliyle görünür; bu betik onu yakalar.
// Çalıştırma: npm run check   (npm run build bunu kendiliğinden çalıştırır)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = process.argv[2] || fileURLToPath(new URL('../unitco-web/index.html', import.meta.url));
const html = readFileSync(file, 'utf8');
const errors = [];

// T tablosunu betikten al
const a = html.indexOf('const T={'), b = html.indexOf('\nconst $=', a);
if (a < 0 || b < 0) { console.error('T tablosu bulunamadı'); process.exit(1); }
const T = new Function(html.slice(a, b) + '\nreturn T')();
const str = (L, k) => (k in L ? L[k] : k.split('.').reduce((o, p) => (o == null ? o : o[p]), L));

// 1. TR ve EN aynı yapıda mı?
const shape = (v, path = '') => Array.isArray(v) ? v.flatMap((x, i) => shape(x, `${path}[${i}]`))
  : v && typeof v === 'object' ? Object.keys(v).flatMap(k => shape(v[k], path ? `${path}.${k}` : k)) : [path];
const tr = new Set(shape(T.tr)), en = new Set(shape(T.en));
for (const k of tr) if (!en.has(k)) errors.push(`EN tarafında eksik: ${k}`);
for (const k of en) if (!tr.has(k)) errors.push(`TR tarafında eksik: ${k}`);

// 2. HTML'deki her data-i öğesi T.tr ile aynı metni taşıyor mu?
const decode = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&middot;/g, '·').replace(/&rsquo;/g, '’').replace(/&copy;/g, '©').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const body = html.slice(0, html.indexOf('<script src="vendor/'));
let n = 0;
for (const m of body.matchAll(/<[a-z0-9]+\b[^>]*?\bdata-i="([^"]+)"[^>]*>([^<]*)</g)) {
  n++;
  const [, key, raw] = m, want = str(T.tr, key), wantEn = str(T.en, key);
  if (typeof want !== 'string') { errors.push(`T.tr içinde yok: ${key}`); continue; }
  if (typeof wantEn !== 'string') errors.push(`T.en içinde yok: ${key}`);
  if (decode(raw) !== want) errors.push(`Uyuşmuyor: ${key}\n   HTML: ${decode(raw)}\n   T.tr: ${want}`);
}
if (n < 50) errors.push(`Yalnız ${n} data-i öğesi bulundu; ayrıştırma bozulmuş olabilir`);

// 3. Başlık ve dil
const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
if (decode(title || '') !== T.tr.title) errors.push(`<title> ile T.tr.title uyuşmuyor: ${title}`);
if (!/<html lang="tr">/.test(html)) errors.push('<html lang="tr"> bekleniyordu');

// 4. CLAUDE.md'de kaldırılması istenen ifadeler geri gelmiş mi?
const all = JSON.stringify(T) + body.replace(/<meta name="claude:search"[^>]*>/, '');
for (const [re, why] of [[/ortakl[ıi][kğ]/i, '"ortaklık" kelimesi kullanılmaz'], [/Yıllık aile deneyimi/i, '"Yıllık sektör tecrübesi" olmalı'],
  [/Tarımın içinden gelen bir ticaret grubu/i, 'Hakkımızda alt başlığı kaldırıldı'], [/>\s*Taslak\s*</, 'e-posta için "Taslak" notu kaldırıldı']])
  if (re.test(all)) errors.push(`Yasaklı ifade bulundu (${why})`);

if (errors.length) { console.error(`Metin denetimi: ${errors.length} sorun\n- ` + errors.join('\n- ')); process.exit(1); }
console.log(`Metin denetimi tamam: ${n} öğe, TR ve EN aynı yapıda (${tr.size} metin).`);
