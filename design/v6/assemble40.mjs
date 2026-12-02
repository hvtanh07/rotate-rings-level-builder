// Put v6 levels 11-40 (picks in out/pick40.json) into src/data/levels.json and write their solution lines.
// After assembly, levels 35 and 40 were swapped (d 93 / 94.5) so the hard levels keep rising.
import fs from 'fs';
import {newGame, playMove, won, searchSolve} from '../../src/engine.js';
import {suggestTime, normalize} from '../../src/format.js';
const F = new URL('../../src/data/levels.json', import.meta.url), D = JSON.parse(fs.readFileSync(F));
const PICK = JSON.parse(fs.readFileSync(new URL('./out/pick40.json', import.meta.url)));
const res = n => { const dir = new URL('./out/', import.meta.url);
  return fs.readdirSync(dir).filter(x => x === `m${n}.json` || (x.startsWith(`m${n}_`) && x.endsWith('.json')))
    .flatMap(x => JSON.parse(fs.readFileSync(new URL(x, dir))).res); };
const SOL = new URL('../../tests/solutions.json', import.meta.url), S = JSON.parse(fs.readFileSync(SOL));
for (let n = 11; n <= 40; n++) {
  const r = res(n).find(x => x.v === PICK[n]); if (!r) throw new Error('no pick ' + n);
  const L = r.lv; L.id = `level_${String(n).padStart(3, '0')}`; delete L.theme;
  L.difficulty = r.d; L.timeLimit = suggestTime(r.d);
  const line = searchSolve(L, 'block', 60000); if (!line) throw new Error('no line ' + L.id);
  const g = newGame(JSON.parse(JSON.stringify(L))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta);
  if (!won(g)) throw new Error('line does not replay ' + L.id);
  S[L.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]);
  D.levels[n - 1] = normalize(L);
  console.log(L.id, 'v', r.v, r.kind, 'd', L.difficulty, 't', L.timeLimit, 'line', line.length);
}
fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n');
fs.writeFileSync(SOL, JSON.stringify(S));
