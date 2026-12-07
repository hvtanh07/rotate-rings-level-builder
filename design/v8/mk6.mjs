import fs from 'fs';
import {build} from './l3135.mjs';
import {P} from './b6.json.mjs';
import {searchSolve} from '../../src/engine.js';
import {playtestFast, score} from '../lib.mjs';
import {check} from '../../src/format.js';
const out = [], lab = {};
for (const n of [31, 32, 33, 34, 35]) { const {lv, name} = build(n, P[n]); lv.id = 'level_0' + n;
  const s = searchSolve(lv, 'block', 20000), t = playtestFast(lv), d = score(t); lv.difficulty = d; const w = check(lv).filter(p => p.lvl !== 'info').map(p => p.text);
  console.log(n, name, s ? s.length : 'NOWIN', d, t.stuckRate, w.join(' | ')); out.push(lv);
  lab[lv.id] = `= level ${n} · ${name}${n === 35 ? ' HARD' : ''} · d ${d} · min ${s ? s.length : '?'}`; }
fs.writeFileSync('out/b6.json', JSON.stringify({levels: out})); fs.writeFileSync('out/b6_lab.json', JSON.stringify(lab));
