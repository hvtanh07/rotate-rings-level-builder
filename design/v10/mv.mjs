// node mv.mjs N '{o,G}' "path" -> list moves from the state after path
import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {moves} from '../lib.mjs'; import {newGame} from '../../src/engine.js';
const N = +process.argv[2], a = JSON.parse(process.argv[3] || '{}'), path = (process.argv[4] || '').split(' ').filter(Boolean);
const lv = finish(L[N].make(a.o || {}), N, {G: a.G}); let g = newGame(lv); const R = lv.rings, id = i => R[i].shape.id;
for (const p of path) { const [s, d] = p.split(':'); const i = R.findIndex(r => r.shape.id === s); const m = moves(g).find(m => m.ring === i && Math.abs(m.delta - parseFloat(d)) < 1.5); if (!m) { console.log('no move', p); break; } g = m.g; }
for (const m of moves(g)) console.log(id(m.ring), Math.round(m.delta * 100) / 100, m.boom ? 'BOOM' : '', m.bump ? 'bump' : '', 'cleared', m.cleared, m.g.events.filter(e => e.type === 'explode' || e.type === 'shatter').map(e => id(e.piece) + (e.hit !== undefined ? '>' + id(e.hit) : '')).join(' '));
