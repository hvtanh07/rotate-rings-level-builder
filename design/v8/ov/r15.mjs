import {build} from '../l1115.mjs'; import {P} from '../b2.json.mjs'; import {overlaps, barTube} from './lib.mjs';
import {searchSolve} from '../../../src/engine.js'; import {check} from '../../../src/format.js'; import {playtestFast, score} from '../../lib.mjs';
let seed = +process.argv[2]; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
for (let t = 0; t < +process.argv[3]; t++) {
  const ord = [0, 1, 2, 3, 4, 5, 6, 7, 8]; if (rnd() < .7) for (let i = 8; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; } ord.push(9);
  const g = {...P[15].g}; for (const i of [0, 1, 2, 3, 8]) if (rnd() < .5) g[i] = Math.floor(rnd() * 72) * 5;
  const o = {...P[15], g, ord, dy: pick([.22, .25]), bl: pick([30, 45, 20, 15, 40]), br: pick([270, 250, 290, 230])};
  const lv = build(15, o).lv; if (overlaps(lv).length || barTube(lv).length || check(lv).some(p => p.lvl === 'bad' || /touch|own ring|through the tube|starts inside/.test(p.text))) continue;
  const s = searchSolve(lv, 'block', 20000); if (!s) continue;
  const r = playtestFast(lv); console.log(JSON.stringify({o, d: score(r), min: s.length, stuck: r.stuckRate}));
}
