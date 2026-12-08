// node assemble.mjs picks.json -> applies picked variants to work.json levels 6-40, measures, writes src/data/levels.json and tests/solutions.json
import fs from 'fs'; import {newGame, playMove, won, searchSolve} from '../../src/engine.js'; import {suggestTime, normalize} from '../../src/format.js';
import {playtestFast, score} from '../lib.mjs'; import {apply} from './grow.mjs'; import {strict} from './lib9.mjs';
const PK = JSON.parse(fs.readFileSync(process.argv[2])), W = JSON.parse(fs.readFileSync('work.json'));
const F = '../../src/data/levels.json', D = JSON.parse(fs.readFileSync(F)), SOL = '../../tests/solutions.json', S = JSON.parse(fs.readFileSync(SOL));
for (let n = 1; n <= 40; n++) {
  let L = W.levels[n - 1]; if (PK[n]) for (const s of PK[n].spec) L = apply(L, s);
  L.id = `level_${String(n).padStart(3, '0')}`; if (n >= 6) L.seed = 8000 + n; delete L.theme;
  const st = strict(L); if (n >= 6 && st.w.length) throw new Error(L.id + ' ' + st.w.join('|'));
  const r = playtestFast(L); L.difficulty = score(r); L.timeLimit = suggestTime(L.difficulty);
  const line = searchSolve(L, 'block', 60000); if (!line) throw new Error('no line ' + L.id);
  const g = newGame(JSON.parse(JSON.stringify(L))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta);
  if (!won(g)) throw new Error('line does not replay ' + L.id);
  S[L.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]); D.levels[n - 1] = normalize(L);
  console.log(n, 'd', L.difficulty, 'min', r.minMoves, 'stuck', r.stuckRate, 'rings', r.rings, 't', L.timeLimit, 'line', line.length);
}
fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n'); fs.writeFileSync(SOL, JSON.stringify(S));
