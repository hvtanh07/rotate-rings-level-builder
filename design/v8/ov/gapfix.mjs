// node gapfix.mjs N -> for each part that starts inside a gap, turn that ring's gap away; prints JSON choice
import fs from 'fs';
import {searchSolve} from '../../../src/engine.js'; import {check, analyze, inGap, angleAt, wrap180} from '../../../src/format.js'; import {playtestFast, score} from '../../lib.mjs';
const n = +process.argv[2], lv0 = JSON.parse(fs.readFileSync('src/data/levels.json')).levels[n - 1];
if (n === 8) lv0.rings[lv0.rings.findIndex(r => r.shape.id === 'H0')].eulerAngles.z = 270;
const BAD = /starts inside|lie on each other|lies on the tube|touch|own ring|through the tube/;
const bad = lv => check(lv).filter(p => p.lvl === 'bad' || BAD.test(p.text)).map(p => p.text);
const base = bad(lv0).filter(t => !/starts inside/.test(t)).length;
let lv = JSON.parse(JSON.stringify(lv0)); const changes = [];
for (let guard = 0; guard < 6; guard++) {
  const L = analyze(lv).locks.find(L => inGap(lv.rings[L.ring], 0, L.point)); if (!L) break;
  const q = L.ring, a = angleAt(lv.rings[q].position, L.point), gi = lv.rings[q].shape.gaps.findIndex(g => Math.abs(wrap180(a - g.centerDegrees)) < g.widthDegrees / 2);
  const opts = [];
  for (const D of (process.env.WIDE ? Array.from({length: 70}, (_, k) => (k % 2 ? -1 : 1) * (10 + 5 * (k >> 1))) : [10, -10, 15, -15, 20, -20, 25, -25, 30, -30, 40, -40, 50, -50, 60, -60, 75, -75, 90, -90])) {
    const t = JSON.parse(JSON.stringify(lv)); const g = t.rings[q].shape.gaps[gi]; g.centerDegrees = ((g.centerDegrees + D) % 360 + 360) % 360;
    if (analyze(t).locks.some(K => K.ring === q && inGap(t.rings[q], 0, K.point))) continue;
    if (bad(t).filter(x => !/starts inside/.test(x)).length > base) continue;
    if (!searchSolve(t, 'block', 20000)) continue;
    opts.push({D, t, d: score(playtestFast(t))}); if (opts.length >= 3) break;
  }
  if (!opts.length) { console.log(JSON.stringify({n, fail: lv.rings[q].shape.id})); process.exit(); }
  opts.sort((x, y) => Math.abs(x.d - lv0.difficulty) - Math.abs(y.d - lv0.difficulty));
  lv = opts[0].t; changes.push(`${lv.rings[q].shape.id} gap ${gi} ${opts[0].D > 0 ? '+' : ''}${opts[0].D}`);
}
const d = score(playtestFast(lv));
fs.writeFileSync(`design/v8/ov/gf_${n}.json`, JSON.stringify(lv));
console.log(JSON.stringify({n, old: lv0.difficulty, d, changes, left: bad(lv)}));
