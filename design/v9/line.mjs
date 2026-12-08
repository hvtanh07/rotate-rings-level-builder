// node line.mjs <json of level> -> solution line with piece ids, what clears after each move
import fs from 'fs'; import {searchSolve, newGame, playMove} from '../../src/engine.js';
export function show(lv) { const s = searchSolve(lv, 'block', 60000); if (!s) return console.log('no line');
  const g = newGame(JSON.parse(JSON.stringify(lv))), id = i => lv.rings[i].shape.id;
  for (const m of s) { const before = g.alive.slice(); playMove(g, m.ring, m.delta); const gone = before.map((a, i) => a && !g.alive[i] ? id(i) : null).filter(Boolean); console.log(id(m.ring), (+m.delta).toFixed(0), '->', gone.join(' ')); } }
if (process.argv[2]) show(JSON.parse(fs.readFileSync(process.argv[2])).levels[+(process.argv[3] || 1) - 1]);
