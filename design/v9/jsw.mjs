// node jsw.mjs N tries seed [file] -> JSON lines {d,min,stuck,G} for clean solvable gap variants of level N (G = ring index -> gap center)
import fs from 'fs'; import {searchSolve} from '../../src/engine.js'; import {playtestFast, score} from '../lib.mjs'; import {strict} from './lib9.mjs';
const [N, tries, sd, file] = process.argv.slice(2);
const base = JSON.parse(fs.readFileSync(file || '../../src/data/levels.json')).levels[+N - 1];
let seed = +sd; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const gi = base.rings.map((r, i) => i).filter(i => r(i));
function r(i) { return base.rings[i].shape.type === 1 && base.rings[i].shape.gaps.length === 1; }
const p = +(process.env.P || .4);
for (let t = 0; t < +tries; t++) {
  const lv = JSON.parse(JSON.stringify(base)), G = {};
  for (const i of gi) if (t > 0 && rnd() < p) { G[i] = Math.floor(rnd() * 72) * 5; lv.rings[i].shape.gaps[0].centerDegrees = G[i]; }
  const st = strict(lv); if (st.w.length) { if (process.env.V) console.log('x', st.w.join('|')); continue; }
  const t0 = Date.now(), line = searchSolve(lv, 'block', 20000); if (!line) continue;
  const res = playtestFast(lv), d = score(res);
  console.log(JSON.stringify({d, min: res.minMoves, stuck: res.stuckRate, line: line.length, ms: Date.now() - t0, G}));
}
