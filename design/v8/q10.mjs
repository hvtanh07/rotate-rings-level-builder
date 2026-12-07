import {build as b1} from './l610.mjs';
import {build as b2} from './l1115.mjs';
import {build as b3} from './l1620.mjs';
import {build as b4} from './l2125.mjs';
import {build as b5} from './l2630.mjs';
import {build as b6} from './l3135.mjs';
const build = (n, o) => (n <= 10 ? b1 : n <= 15 ? b2 : n <= 20 ? b3 : n <= 25 ? b4 : n <= 30 ? b5 : b6)(n, o);
import {playtestFast, score} from '../lib.mjs';
import {searchSolve} from '../../src/engine.js';
import {check} from '../../src/format.js';
import {blind} from '../v6/blind.mjs';
const n = +process.argv[2], tries = +process.argv[3], idx = process.argv[4].split(',').map(Number);
let seed = 77 + n; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let t = 0; t < tries; t++) {
  const o = {g: {}}; if (t > 0) { for (const i of idx) o.g[i] = Math.floor(rnd() * 72) * 5; for (const k of (process.env.RP || "").split(",").filter(Boolean)) o[k] = Math.floor(rnd() * 72) * 5; }
  const {lv} = build(n, {...JSON.parse(process.argv[5] || "{}"), ...o});
  const w = check(lv).filter(p => /touch|gap of its own|runs through|jar/i.test(p.text)); if (w.length) { if (t === 0) console.log('warn', w.map(p => p.text).join(' | ')); continue; }
  const line = searchSolve(lv, 'block', 20000); if (!line) { console.log("nowin", JSON.stringify(o)); continue; }
  const p = playtestFast(lv), bl = blind(lv);
  console.log(JSON.stringify({o, d: score(p), min: p.minMoves, stuck: p.stuckRate, blind: bl.won ? bl.moves : 'lose', line: line.length}));
}
