import fs from 'fs';
import {build} from './l1115.mjs';
import {P} from './b2.json.mjs';
import {searchSolve} from '../../src/engine.js';
import {check} from '../../src/format.js';
const D = {11: [39, 6], 12: [32.5, 5], 13: [34, 8], 14: [51, 6], 15: [67.5, 11]};
const out = [], lab = {};
for (const n of [11, 12, 13, 14, 15]) { const {lv, name} = build(n, P[n]); lv.id = 'level_0' + n; lv.difficulty = D[n][0];
  const s = searchSolve(lv, 'block', 20000); const w = check(lv).filter(p => p.lvl !== 'info').map(p => p.text);
  console.log(n, name, s ? s.length : 'NOWIN', w.join(' | ')); out.push(lv);
  lab[lv.id] = `= level ${n} · ${name}${n === 15 ? ' HARD' : ''} · d ${D[n][0]} · min ${D[n][1]}`; }
fs.writeFileSync('out/b2.json', JSON.stringify({levels: out})); fs.writeFileSync('out/b2_lab.json', JSON.stringify(lab));
