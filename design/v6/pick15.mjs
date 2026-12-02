// Levels 1-5 v6 picked from the sweeps; writes out/levels15.json and prints the check
import fs from 'fs';
import {L} from './l15.mjs';
import {fullCheck, pressure} from './ev.mjs';
import {playtestFast, score} from '../lib.mjs';
import {suggestTime} from '../../src/format.js';
export const PICK = {
  1: {g: 40},
  2: {gs: [0, 300, 135, 195, 300, 270], jo: [2, 3, 0, 4, 1]},
  3: {gs: [285, 315, 315, 240, 345, 0, 270], jo: [0, 1, 3, 2]},
  4: {gs: [225, 30, 135, 240, 150, 345, 150, 240, 45], jo: [4, 3, 0, 6, 2, 5, 1]},
  5: {gs: [300, 195, 240, 330, 150, 60, 105], jo: [0, 1, 4, 2, 5, 3]},
};
const out = [];
for (const n of [1, 2, 3, 4, 5]) {
  const o = PICK[n], {b, trap, tut, jars} = L[n].make(o);
  const lv = b.build({id: `level_${String(n).padStart(3, '0')}`, tier: 0, seed: 6000 + n, tutorialRing: tut}); lv.jars = jars;
  if (o.jo) { const t = lv.jars[lv.jars.length - 1], rest = lv.jars.slice(0, -1); lv.jars = [...o.jo.map(i => rest[i]), t]; }
  const f = fullCheck(lv, trap), p = pressure(lv), t = playtestFast(lv);
  lv.difficulty = score(t); lv.timeLimit = suggestTime(lv.difficulty);
  out.push({lv, trap});
  console.log(n, L[n].name, 'd', lv.difficulty, 'rings', t.rings, 'min', f.min, 'choices', f.firstChoices, 'trap bad moves', f.trapBad, 'other waiting-bad', f.other.length, 'trap cost', f.maxTrapCost, 'dead', f.dead, '| obvious', JSON.stringify(p.obvious), 'trap', trap, 'stuck', t.stuckRate);
}
fs.writeFileSync(new URL('./out/levels15.json', import.meta.url), JSON.stringify({levels: out.map(x => x.lv), traps: out.map(x => x.trap)}));
