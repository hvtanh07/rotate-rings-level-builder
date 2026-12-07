// Put v7 levels 6-40 (the approved preview set in out/sel.json, made from out/pick2.json) into src/data/levels.json
// and write their solution lines to tests/solutions.json.
import fs from 'fs';
import {newGame, playMove, won, searchSolve} from '../../src/engine.js';
import {suggestTime, normalize} from '../../src/format.js';
const F = new URL('../../src/data/levels.json', import.meta.url), D = JSON.parse(fs.readFileSync(F));
const SEL = JSON.parse(fs.readFileSync(new URL('./out/sel.json', import.meta.url))).levels;
const SOL = new URL('../../tests/solutions.json', import.meta.url), S = JSON.parse(fs.readFileSync(SOL));
for (const L of SEL) {
  const n = +L.id.slice(6); delete L.theme;
  L.timeLimit = suggestTime(L.difficulty);
  const line = searchSolve(L, 'block', 60000); if (!line) throw new Error('no line ' + L.id);
  const g = newGame(JSON.parse(JSON.stringify(L))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta);
  if (!won(g)) throw new Error('line does not replay ' + L.id);
  S[L.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]);
  D.levels[n - 1] = normalize(L);
  console.log(L.id, 'd', L.difficulty, 't', L.timeLimit, 'line', line.length);
}
fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n');
fs.writeFileSync(SOL, JSON.stringify(S));
