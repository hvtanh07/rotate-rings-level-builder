// node assemble.mjs [from to] -> builds the picked v10 levels (out/sel.json), finds and replays a winning line,
// writes src/data/levels.json and tests/solutions.json (difficulty = the measured d of the pick)
import fs from 'fs'; import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {newGame, playMove, won, searchSolve} from '../../src/engine.js'; import {suggestTime, normalize} from '../../src/format.js';
const sel = JSON.parse(fs.readFileSync('out/sel.json', 'utf8')), F = '../../src/data/levels.json', D = JSON.parse(fs.readFileSync(F)), SOL = '../../tests/solutions.json', S = JSON.parse(fs.readFileSync(SOL));
const [a, b] = process.argv[2] === 'merge' ? [1, 0] : [+(process.argv[2] || 1), +(process.argv[3] || 40)];
for (let n = a; n <= b; n++) {
  const v = sel[n], lv = finish(L[n].make(v.o), n, {G: v.G}); lv.difficulty = v.d; lv.timeLimit = suggestTime(v.d);
  const line = searchSolve(lv, 'block', 60000); if (!line) throw new Error('no line ' + lv.id);
  const g = newGame(JSON.parse(JSON.stringify(lv))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta);
  if (!won(g)) throw new Error('line does not replay ' + lv.id);
  fs.writeFileSync(`out/asm/${n}.json`, JSON.stringify({lv: normalize(lv), line: line.map(m => [m.ring, +(+m.delta).toFixed(3)])}));
  console.log(n, L[n].name, 'd', v.d, 't', lv.timeLimit, 'line', line.length);
}
// node assemble.mjs merge -> writes all 40 from out/asm into the tool's data
if (process.argv[2] === 'merge') { for (let n = 1; n <= 40; n++) { const x = JSON.parse(fs.readFileSync(`out/asm/${n}.json`, 'utf8')); D.levels[n - 1] = x.lv; S[x.lv.id] = x.line; }
  fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n'); fs.writeFileSync(SOL, JSON.stringify(S)); console.log('merged'); }
