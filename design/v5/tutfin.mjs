import fs from 'fs';
import {newGame, playMove, won, solve, searchSolve} from '../../src/engine.js';
import {parseLevels, serializeFile} from '../../src/format.js';
const T = JSON.parse(fs.readFileSync(new URL('./out/tut.json', import.meta.url)));
const file = new URL('../../src/data/levels.json', import.meta.url);
const D = JSON.parse(fs.readFileSync(file)); const S = JSON.parse(fs.readFileSync(new URL('../../tests/solutions.json', import.meta.url)));
for (const n of [1, 2, 3, 4, 5]) {
  const P0 = parseLevels(JSON.stringify({version: 1, levels: [T[n]]})), lv = (P0.levels || P0)[0];
  const rep = ms => { const g = newGame(JSON.parse(JSON.stringify(lv))); let parkedMax = 0; for (const m of ms) { if (g.alive[m.ring]) playMove(g, m.ring, m.delta); parkedMax = Math.max(parkedMax, g.parked.filter(e => e >= 0).length); } return {w: won(g), parkedMax}; };
  let r = solve(lv), ok = r.won && rep(r.moves).w, line = r.moves;
  if (!ok) { line = searchSolve(lv, 'block', 60000); ok = !!line && rep(line).w; }
  console.log(n, 'line ok', ok, 'grey rings at most', ok ? rep(line).parkedMax : '-');
  D.levels[n - 1] = T[n]; S[lv.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]);
}
fs.writeFileSync(file, JSON.stringify(D, null, 4));
fs.writeFileSync(new URL('../../tests/solutions.json', import.meta.url), JSON.stringify(S));
