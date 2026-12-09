// Ekran görüntüsü testi: masaüstü ve telefon, değer zincirinin farklı noktaları.
// Kurulum: npm install  (playwright)  ve  npx playwright install chromium
// Çalıştırma: npm run shots   -> screenshots/ klasörüne yazar
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const url = 'file://' + path.resolve(__dirname, '..', 'unitco-web', 'index.html');
const out = path.resolve(__dirname, '..', 'screenshots');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(url); await p.waitForTimeout(1200);
    await p.screenshot({ path: `${out}/${w}_hero.png` });
    for (const q of [0.02, 0.12, 0.22, 0.34, 0.46, 0.58, 0.7, 0.82, 0.99]) {
      await p.evaluate(q => { const s = document.getElementById('chain'); scrollTo(0, s.offsetTop + q * (s.offsetHeight - innerHeight)); }, q);
      await p.waitForTimeout(1300);
      await p.screenshot({ path: `${out}/${w}_zincir_${String(Math.round(q * 100)).padStart(2, '0')}.png` });
    }
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(w, 'yatay taşma:', overflow, 'hata:', errs);
    await p.close();
  }
  await b.close();
})();
