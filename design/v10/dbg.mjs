// node dbg.mjs N '{"o":{},"G":{}}' -> solution line with turn sizes
import {L} from './l110.mjs'; import {finish, measure} from './lat.mjs'; import {searchSolve, newGame, playMove} from '../../src/engine.js';
const N = +process.argv[2], a = JSON.parse(process.argv[3] || '{}'), lv = finish(L[N].make(a.o || {}), N, {G: a.G});
const s = searchSolve(lv, 'block', 60000); if (!s) { console.log('no line', measure(lv)); process.exit(); }
const g = newGame(JSON.parse(JSON.stringify(lv))), id = i => lv.rings[i].shape.id;
for (const m of s) { const before = g.alive.slice(), ev0 = g.events.length; playMove(g, m.ring, m.delta); const gone = before.map((x, i) => x && !g.alive[i] ? id(i) : null).filter(Boolean);
  const bumps = g.events.slice(ev0).filter(e => e.type === 'bump').map(e => id(e.piece) + '>' + id(e.by));
  console.log(id(m.ring), (+m.delta).toFixed(0), '->', gone.join(' '), bumps.length ? 'bump ' + bumps.join(',') : ''); }
console.log(JSON.stringify(measure(lv)));
