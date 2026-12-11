import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {searchSolve, newGame, playMove} from '../../src/engine.js';
const lv = finish(L[15].make({bl: 1.5, bra: 100, pt: .55, ba: 120}), 15, {G: {}}); const nb = JSON.parse(JSON.stringify(lv)); nb.rings = nb.rings.filter(r => r.shape.type !== 11);
const g = newGame(nb); console.log('locks', g.locks.map(L => L.kind + ':' + L.owner + '>' + L.ring + (L.on ? '' : ' off')).join(' '));
const ln = searchSolve(nb, 'block', 20000); for (const m of ln) { playMove(g, m.ring, m.delta); console.log(m.ring, Math.round(m.delta), g.events.filter(e => e.type !== 'move').map(e => e.type + (e.lock !== undefined ? ':' + e.lock : '') + (e.piece !== undefined ? ':' + e.piece : '')).join(' ')); }
console.log(g.locks.map((L, k) => k + ':' + L.kind + ':' + L.owner + '>' + L.ring + (L.on ? '' : ' off')).join(' '));
