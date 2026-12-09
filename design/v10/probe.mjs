import {L} from './l110.mjs'; import {finish} from './lat.mjs'; import {moves} from '../lib.mjs'; import {newGame, canTurn, turnRing} from '../../src/engine.js'; const cloneGame = g => ({...g, locks: g.locks.map(L => ({...L})), turn: [...g.turn], alive: [...g.alive], open: [...g.open], touch: g.touch.map(t => [...t]), slots: [...g.slots], parked: [...g.parked], events: [], history: []});
const N = +process.argv[2], a = JSON.parse(process.argv[3] || '{}'), path = (process.argv[4]||'').split(' ').filter(Boolean);
const lv = finish(L[N].make(a.o || {}), N, {G: a.G}); let g = newGame(lv); const R = lv.rings, id = i => R[i].shape.id;
for (const p of path) { const [s, d] = p.split(':'); const i = R.findIndex(r => r.shape.id === s); const m = moves(g).find(m => m.ring === i && Math.abs(m.delta - parseFloat(d)) < 1.5); if (!m) { console.log('no move', p); break; } g = m.g; }
R.forEach((r, i) => { if (!g.alive[i] || r.shape.type > 1) return; const c = canTurn(g, i); let s = id(i) + ' ' + JSON.stringify(c);
  if (c.ok) for (const dir of [1, -1]) { const h = cloneGame(g); let t = 0; for (; t < 360; t += 5) { turnRing(h, i, dir * 5, {count: false}); const e = h.events.find(e => e.type === 'bump'); if (e) { s += ` ${dir > 0 ? '+' : '-'}bump@${t + 5} ${JSON.stringify(e).slice(0, 120)}`; break; } } }
  console.log(s); });
