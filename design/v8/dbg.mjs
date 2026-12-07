const {build} = await import(process.env.F || './l1620.mjs');
import {newGame, turnRing, eventMoves, canTurn} from '../../src/engine.js';
const n = +process.argv[2], {lv} = build(n, JSON.parse(process.argv[3] || '{}')), g = newGame(lv);
const R = lv.rings; console.log(R.map((r, i) => i + ':' + r.shape.type + (r.colorIndex !== undefined ? 'c' + r.colorIndex : '')).join(' '));
console.log('moves', eventMoves(g).map(m => m.ring + ':' + m.delta.toFixed(2) + (m.bump ? 'b' : '') + (m.boom ? 'BOOM' : '')).join(' '));
for (const [i, d] of JSON.parse(process.argv[4] || '[]')) { const ok = turnRing(g, i, d); console.log('turn', i, d, ok, JSON.stringify(g.events.slice(0, 4)), 'alive', g.alive.map(a => a ? 1 : 0).join(''), 'next', g.next); console.log('  moves', eventMoves(g).map(m => m.ring + ':' + m.delta.toFixed(2) + (m.bump ? 'b' : '') + (m.boom ? 'BOOM' : '')).join(' ')); }
