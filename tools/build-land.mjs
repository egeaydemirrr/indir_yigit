// Giriş küresindeki kıyı çizgilerini üretir: unitco-web/vendor/land.js
// Kaynak: world-atlas (Natural Earth 1:110m, kamu malı). Çalıştırma: node tools/build-land.mjs
// Çıktı biçimi: self.__utLand={q, l:[çizgi…], t:[Türkiye halkası…]}
//   her çizgi [x0,y0,dx1,dy1,…]; x=boylam*q, y=enlem*q (tam sayı, fark kodlamalı)
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const topo = JSON.parse(readFileSync(require.resolve('world-atlas/countries-110m.json'), 'utf8'));
const Q = 10, rad = Math.PI / 180;

// Küre yalnız şu aralıkta döner (index.html: l0 = 28° ± 38°, eğim 24°); hiç görünmeyen kıyılar atılır.
const L0 = [], P0 = 24 * rad;
for (let d = -10; d <= 66; d += 2) L0.push(d * rad);
const everVisible = ([lon, lat]) => {
  const la = lat * rad, lo = lon * rad, x = Math.cos(la) * Math.cos(lo), y = Math.cos(la) * Math.sin(lo), z = Math.sin(la);
  return L0.some(l0 => (x * Math.cos(l0) + y * Math.sin(l0)) * Math.cos(P0) + z * Math.sin(P0) > -0.03);
};
const geoms = obj => { const f = feature(topo, obj); return f.type === 'FeatureCollection' ? f.features.map(x => x.geometry) : [f.geometry]; };
const rings = geom => (geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates).flat();
const onSeam = p => Math.abs(Math.abs(p[0]) - 180) < 0.01;

// kara: halkaları, 180° boylamındaki yapay kesim kenarlarından ve hiç görünmeyen bölümlerden ayırıp açık çizgilere böl
const lines = [];
for (const ring of geoms(topo.objects.land).flatMap(rings)) {
  if (Math.max(...ring.map(p => p[1])) < -60) continue;            // Antarktika
  const lons = ring.map(p => p[0]), lats = ring.map(p => p[1]);
  if (Math.max(...lons) - Math.min(...lons) < 1.2 && Math.max(...lats) - Math.min(...lats) < 1.2) continue; // nokta kadar adalar
  const n = ring.length - 1, vis = ring.map(everVisible);          // son nokta = ilk nokta
  const keep = i => { const a = ring[i], b = ring[i + 1]; return !(onSeam(a) && onSeam(b)) && (vis[i] || vis[i + 1]); };
  let start = 0;
  for (let i = 0; i < n; i++) if (!keep(i)) { start = i + 1; break; }
  let cur = null;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    if (keep(i)) { if (!cur) lines.push(cur = [ring[i]]); cur.push(ring[i + 1]); } else cur = null;
  }
}
const tr = feature(topo, topo.objects.countries).features.find(f => f.id === '792');
if (!tr) throw new Error('Türkiye (792) bulunamadı');

const enc = pts => {
  const out = []; let px = 0, py = 0;
  for (const [lon, lat] of pts) {
    const x = Math.round(lon * Q), y = Math.round(lat * Q);
    if (out.length && x === px && y === py) continue;
    out.push(x - px, y - py); px = x; py = y;
  }
  return out;
};
const data = { q: Q, l: lines.map(enc).filter(a => a.length >= 4), t: rings(tr.geometry).map(enc) };
const js = '/* Natural Earth 1:110m kıyı çizgileri (kamu malı); tools/build-land.mjs üretir */\nself.__utLand=' + JSON.stringify(data) + ';\n';
writeFileSync(path.join(root, 'unitco-web', 'vendor', 'land.js'), js);
const pts = a => a.reduce((s, r) => s + r.length / 2, 0);
console.log('land.js', js.length, 'bayt;', data.l.length, 'çizgi,', pts(data.l), 'nokta; Türkiye', data.t.length, 'halka,', pts(data.t), 'nokta');
