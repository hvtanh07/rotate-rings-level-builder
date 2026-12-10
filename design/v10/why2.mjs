// node why2.mjs N '{o,G}' "path" -> BFS from the state after path
import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {moves} from '../lib.mjs'; import {newGame} from '../../src/engine.js';
const N = +process.argv[2], a = JSON.parse(process.argv[3] || '{}'), path = (process.argv[4] || '').split(' ').filter(Boolean);
const lv = L[N].make(a.o || {}).build({id: 'x', tier: 0, seed: 1, G: a.G}); lv.jars = []; let g = newGame(lv); const R = lv.rings, id = i => R[i].shape.id;
for (const p of path) { const [s, d] = p.split(':'); const i = R.findIndex(r => r.shape.id === s); const m = moves(g).find(m => m.ring === i && Math.abs(m.delta - parseFloat(d)) < 1.5); if (!m) { console.log('no move', p); break; } g = m.g; }
const key = g => g.alive.map(a => a ? 1 : 0).join('') + '|' + g.locks.map(L => L.on ? 1 : 0).join('') + '|' + g.turn.map(t => Math.round(t)).join(',');
let best = null, seen = new Set(), q = [{g, path: []}];
while (q.length && seen.size < 8000) { const s = q.shift(), left = s.g.alive.filter(Boolean).length; if (!best || left < best.left) best = {left, s};
  for (const m of moves(s.g)) { if (m.boom) continue; const k = key(m.g); if (seen.has(k)) continue; seen.add(k); q.push({g: m.g, path: [...s.path, `${id(m.ring)}:${Math.round(m.delta)}${m.bump ? 'b' : ''}`]}); } }
const h = best.s.g; console.log('best left', best.left, 'path', best.s.path.join(' '));
console.log('left:', R.map((r, i) => h.alive[i] ? id(i) : '').filter(Boolean).join(' '));
console.log('locks on:', h.locks.filter(L => L.on).map(L => `${L.kind} ${id(L.piece)}->${id(L.ring)}`).join(' | '));
