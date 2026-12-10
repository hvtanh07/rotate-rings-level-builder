// node trace.mjs N '{o,G}' -> solve and print, per move, which pieces left the board
import {L} from './lv.mjs'; import {searchSolve, newGame, playMove} from '../../src/engine.js';
const n = +process.argv[2], a = JSON.parse(process.argv[3]); const lv = L[n].make(a.o).build({id: 'x', tier: 0, seed: 1, G: a.G}); lv.jars = [];
const line = searchSolve(lv, 'block', 40000); if (!line) { console.log('no solve'); process.exit(); }
const g = newGame(JSON.parse(JSON.stringify(lv))), id = i => lv.rings[i].shape.id; let prev = [...g.alive];
for (const m of line) { playMove(g, m.ring, m.delta); const gone = prev.map((x, i) => x && !g.alive[i] ? id(i) : null).filter(Boolean); if (gone.length) console.log(id(m.ring) + ':' + Math.round(m.delta), '->', gone.join(' ')); prev = [...g.alive]; }
