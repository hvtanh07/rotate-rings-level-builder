// Random gap sweep for one v8 level: node design/v8/sweep.mjs n tries [rings,csv] [stubs]
// Keeps solvable, warning-free variants; ranks by trap cost / blind loss, then prints the best with full playtest.
import fs from 'fs';
import {build} from './l610.mjs';
import {fullCheck} from '../v6/ev.mjs';
import {blind} from '../v6/blind.mjs';
import {playtestFast, score} from '../lib.mjs';
import {check} from '../../src/format.js';
const [n, tries = 60, rs = '', st = ''] = process.argv.slice(2);
const ringIdx = rs ? rs.split(',').map(Number) : [];
let seed = 1000 + +n; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const res = [];
for (let t = 0; t < +tries; t++) {
  const o = {g: {}}; for (const i of ringIdx) o.g[i] = Math.floor(rnd() * 72) * 5;
  if (st) o.s = Math.floor(rnd() * 72) * 5;
  if (t === 0) delete o.g, delete o.s;
  const {lv, trap} = build(+n, o);
  if (check(lv).some(p => /touch|gap of its own/.test(p.text))) continue;
  const f = fullCheck(lv, trap, 30000);
  if (f.big || !isFinite(f.min)) continue;
  const bl = blind(lv);
  const r = {o, min: f.min, dead: f.dead, states: f.states, trapCost: f.maxTrapCost, other: f.other.length, blind: bl.won ? bl.moves - f.min : 99};
  r.rank = Math.min(r.trapCost, 6) + Math.min(r.blind, 6) + Math.min(r.other, 4) * .5 + (r.dead > 0 ? 1 : 0);
  res.push(r);
}
res.sort((a, b) => b.rank - a.rank);
for (const r of res.slice(0, 6)) { const {lv} = build(+n, r.o); r.d = score(playtestFast(lv)); }
console.log(n, 'valid', res.length, 'of', tries);
for (const r of res.slice(0, 6)) console.log(JSON.stringify(r));
fs.writeFileSync(new URL(`./out/sw${n}.json`, import.meta.url), JSON.stringify(res.slice(0, 6)));
