import {build} from '../l610.mjs'; import {P} from '../b1.json.mjs';
import {searchSolve} from '../../../src/engine.js'; import {check} from '../../../src/format.js'; import {playtestFast, score} from '../../lib.mjs';
let seed = +process.argv[2]; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
const BAD = /starts inside|lie on each other|lies on the tube|touch|own ring|through the tube|no ring|blocks nothing/;
for (let t = 0; t < +process.argv[3]; t++) {
  const g = {...P[9].g}; for (const i of [1, 2, 3, 4, 5, 6, 7, 8]) if (rnd() < .4) g[i] = Math.floor(rnd() * 72) * 5;
  const o = {g, side: -1, pt: pick([.5, .6, .7]), blen: pick([.55, .6, .75])};
  const lv = build(9, o).lv, w = check(lv).filter(p => p.lvl === 'bad' || BAD.test(p.text));
  if (w.length) continue;
  const s = searchSolve(lv, 'block', 20000); if (!s) continue;
  console.log(JSON.stringify({o, d: score(playtestFast(lv)), min: s.length}));
}
