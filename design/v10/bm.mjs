// node bm.mjs N : the beam line playtestFast finds (event moves), with what each move breaks
import fs from 'fs'; import {parseLevels} from '../../src/format.js'; import {newGame, won} from '../../src/engine.js'; import {moves, key} from '../lib.mjs';
const D = parseLevels(fs.readFileSync('../../src/data/levels.json', 'utf8')), LV = D.levels || D;
const left = g => g.alive.filter(Boolean).length;
for (const n of process.argv.slice(2).map(Number)) { const g0 = newGame(JSON.parse(JSON.stringify(LV[n - 1])));
  let fr = [{g: g0, p: []}], seen = new Set([key(g0)]), sol = null;
  for (let d = 1; fr.length && d < 150 && !sol; d++) { const nx = [];
    for (const s of fr) { for (const m of moves(s.g)) { const k = key(m.g); if (seen.has(k)) continue; seen.add(k); const p = [...s.p, {r: m.ring, d: Math.round(m.delta), x: left(s.g) - left(m.g)}];
      if (won(m.g)) { sol = p; break; } nx.push({g: m.g, p}); } if (sol) break; }
    nx.sort((a, b) => left(a.g) - left(b.g)); fr = nx.slice(0, 24); }
  console.log(n, sol ? sol.length + ': ' + sol.map(s => `${s.r}@${s.d}(-${s.x})`).join(' ') : 'none'); }
