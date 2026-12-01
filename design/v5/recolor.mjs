// Recolor so a level has more colors than the 4 jar slots, then measure jar orders with and without a tray.
import fs from 'fs';
import {playtestFast} from '../lib.mjs';
import {clearOrder, jarPiece} from '../../src/engine.js';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const n = +process.argv[2], K = +(process.argv[3] || 7);
const lv0 = JSON.parse(JSON.stringify(L[n - 1]));
const order = clearOrder(lv0);
let s = n * 7919; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
// colors 0..7 dealt along the clear order, so neighbours in time differ
const pal = [...Array(Math.min(8, order.length)).keys()];
order.forEach((i, k) => { lv0.rings[i].colorIndex = pal[k % pal.length]; });
lv0.rings.forEach((r, i) => { if (r.shape.type === 6 && r.shape.hook === false) {} });
const units = order.map(i => lv0.rings[i].colorIndex);
const res = {};
for (const tray of [0, 3]) {
  const row = [];
  for (let k = 0; k < K; k++) {
    const u = [...units];
    if (k === 1) u.reverse(); else if (k > 1) for (let i = u.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [u[i], u[j]] = [u[j], u[i]]; }
    const jars = u.map(c => ({color: c, count: 1}));
    const t = playtestFast({...JSON.parse(JSON.stringify(lv0)), jars, ...(tray ? {tray} : {})});
    row.push(`${t.canWin ? 'W' : 'X'}${Math.round(t.stuckRate * 100)}`);
  }
  res[tray] = row.join(' ');
}
console.log(n, 'colors', pal.length, 'pieces', order.length, '| GDD:', res[0], '| tray3:', res[3]);
