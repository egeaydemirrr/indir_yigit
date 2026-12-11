// Ekran görüntüsü testi: masaüstü ve telefon; giriş, değer zincirinin 8 durağı + kapanış, alt bölümler,
// koyu tema ve azaltılmış hareket. Sayfa hatası ya da yatay taşma varsa hata koduyla çıkar.
// Kurulum: npm install  ve  npx playwright install chromium
// Çalıştırma: npm run shots            -> kaynak (unitco-web/index.html), screenshots/ klasörüne yazar
//             npm run shots -- built   -> üretilen tek dosya (unitco-trade.html), screenshots/built/ klasörüne
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const built = process.argv[2] === 'built';
const url = 'file://' + path.resolve(__dirname, '..', built ? 'unitco-trade.html' : 'unitco-web/index.html');
const out = path.resolve(__dirname, '..', 'screenshots', built ? 'built' : '');
fs.mkdirSync(out, { recursive: true });

const SECTIONS = [['hakkimizda', '#about'], ['yolculuk', '#tl'], ['alanlar', '#areas'], ['yaklasim', '#approach'], ['iletisim', '#contact']];
// zincirin n. durağına (0-7), kapanışın ortasına (8.5) ya da logoya (9) git
const toStop = (p, n) => p.evaluate(n => {
  const s = document.getElementById('chain'), st = document.getElementById('stage'), q = s.dataset.stops.split(' ').map(Number);
  const f = n === 8.5 ? (q[8] + q[9]) / 2 : q[n];
  scrollTo(0, s.offsetTop + f * (s.offsetHeight - st.offsetHeight));
}, n);
const toSection = (p, sel) => p.evaluate(sel => { const el = document.querySelector(sel); scrollTo(0, el.getBoundingClientRect().top + scrollY - 70); }, sel);

(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const phone = w < 500;
    for (const [tag, opts] of [['', {}], ['koyu_', { colorScheme: 'dark' }], ['azhareket_', { reducedMotion: 'reduce' }]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, ...opts });
      const p = await ctx.newPage();
      const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      const shot = n => p.screenshot({ path: `${out}/${w}_${tag}${n}.png` });
      await p.goto(url);
      // azaltılmış harekette giriş animasyonu yoktur: sayfa açılır açılmaz son haliyle görünmeli
      await p.waitForTimeout(tag === 'azhareket_' ? 400 : 3000);
      await shot('hero');
      const full = tag === '';
      for (const n of full ? [0, 1, 2, 3, 4, 5, 6, 7, 8.5, 9] : [3, 9]) {
        await toStop(p, n); await p.waitForTimeout(900);
        await shot(n === 9 ? 'logo' : n === 8.5 ? 'kapanis' : 'zincir_' + (n + 1));
      }
      for (const [name, sel] of full ? SECTIONS : [SECTIONS[1], SECTIONS[2]]) {
        await toSection(p, sel); await p.waitForTimeout(1500);
        await shot(name);
      }
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 0 || errs.length) bad++;
      console.log(`${w} ${tag || 'normal'}`.padEnd(18), 'yatay taşma:', overflow, 'hata:', errs.length ? errs : 'yok');
      await ctx.close();
    }
  }
  await b.close();
  console.log(bad ? `${bad} görünümde sorun var` : 'Hepsi temiz', '->', out);
  process.exit(bad ? 1 : 0);
})();
