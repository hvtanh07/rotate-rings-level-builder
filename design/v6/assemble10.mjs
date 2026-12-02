// Put v6 levels 1-10 into src/data/levels.json (levels 11-40 stay v5 for now) and write their solution lines.
import fs from 'fs';
import {newGame, playMove, won, searchSolve} from '../../src/engine.js';
import {suggestTime, normalize} from '../../src/format.js';
const F = new URL('../../src/data/levels.json', import.meta.url), D = JSON.parse(fs.readFileSync(F));
const L15 = JSON.parse(fs.readFileSync(new URL('./out/levels15o.json', import.meta.url))).levels;
export const PICK6 = {6: 0, 7: 3, 8: 1, 9: 1, 10: 3};
const lv = [...L15];
for (const [n, v] of Object.entries(PICK6)) {
  const r = JSON.parse(fs.readFileSync(new URL(`./out/m${n}.json`, import.meta.url))).res.find(x => x.v === v);
  const L = r.lv; L.difficulty = r.d; L.timeLimit = suggestTime(r.d); L.tutorialRing = -1; lv.push(L);
}
lv.forEach((L, k) => { L.id = `level_${String(k + 1).padStart(3, '0')}`; delete L.theme; if (k === 0) L.tutorialRing = 1; });
const SOL = new URL('../../tests/solutions.json', import.meta.url), S = JSON.parse(fs.readFileSync(SOL));
for (const L of lv) {
  const line = searchSolve(L, 'block', 60000); if (!line) throw new Error('no line ' + L.id);
  const g = newGame(JSON.parse(JSON.stringify(L))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta);
  if (!won(g)) throw new Error('line does not replay ' + L.id);
  S[L.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]);
  console.log(L.id, 'd', L.difficulty, 't', L.timeLimit, 'rings', L.rings.filter(r => r.shape.type <= 1).length, 'line', line.length);
}
D.levels.splice(0, 10, ...lv.map(normalize));
fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n');
fs.writeFileSync(SOL, JSON.stringify(S));
