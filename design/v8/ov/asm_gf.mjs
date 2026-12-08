// Put the gap-fixed levels (design/v8/ov/gf_N.json) into src/data/levels.json + tests/solutions.json
import fs from 'fs';
import {newGame, playMove, won, searchSolve} from '../../../src/engine.js';
import {suggestTime, normalize, check} from '../../../src/format.js';
const F = 'src/data/levels.json', D = JSON.parse(fs.readFileSync(F)), SOL = 'tests/solutions.json', S = JSON.parse(fs.readFileSync(SOL));
const DIFF = JSON.parse(process.argv[2]);
for (const [n, d] of Object.entries(DIFF)) {
  const L = JSON.parse(fs.readFileSync(`design/v8/ov/gf_${n}.json`)); L.difficulty = d; L.timeLimit = suggestTime(d);
  const line = searchSolve(L, 'block', 60000); if (!line) throw new Error('no line ' + n);
  const g = newGame(JSON.parse(JSON.stringify(L))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta);
  if (!won(g)) throw new Error('no replay ' + n);
  S[L.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]); D.levels[n - 1] = normalize(L);
  console.log(n, L.id, d, line.length, check(L).filter(p => /starts inside|lie on|lies on|touch/.test(p.text)).length);
}
fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n'); fs.writeFileSync(SOL, JSON.stringify(S));
