// node why.mjs N ['{"o":{},"G":{}}'] -> the reachable state with fewest pieces left, and the links still on
import {L} from './l110.mjs'; import {finish} from './lat.mjs'; import {moves} from '../lib.mjs'; import {newGame} from '../../src/engine.js';
const N = +process.argv[2], a = JSON.parse(process.argv[3] || '{}'), lv = finish(L[N].make(a.o || {}), N, {G: a.G});
const key = g => g.alive.map(a => a ? 1 : 0).join('') + '|' + g.locks.map(L => L.on ? 1 : 0).join('') + '|' + g.turn.map(t => Math.round(t)).join(',');
let best = null, seen = new Set(), q = [{g: newGame(lv), path: []}];
while (q.length && seen.size < 6000) { const s = q.shift(), left = s.g.alive.filter(Boolean).length; if (!best || left < best.left) best = {left, s};
  for (const m of moves(s.g)) { const k = key(m.g); if (seen.has(k)) continue; seen.add(k); q.push({g: m.g, path: [...s.path, `${lv.rings[m.ring].shape.id}:${Math.round(m.delta)}${m.bump ? 'b' : ''}`]}); } }
const g = best.s.g, R = lv.rings;
console.log('states', seen.size, 'best left', best.left, 'path', best.s.path.join(' '));
console.log('left:', R.map((r, i) => g.alive[i] ? r.shape.id + (g.parked.includes(i) ? '(parked)' : '') : '').filter(Boolean).join(' '));
console.log('locks on:', g.locks.filter(L => L.on).map(L => `${L.kind} ${R[L.piece].shape.id}->${R[L.ring].shape.id}`).join(' | '));
console.log('gaps', R.filter(r => r.shape.type <= 1).map(r => r.shape.id + ':' + (r.shape.gaps[0] ? r.shape.gaps[0].centerDegrees : '-')).join(' '));
