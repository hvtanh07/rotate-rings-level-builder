// node q.mjs N o G -> warnings + quick solvable check (no measure)
import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {searchSolve} from '../../src/engine.js'; import {check} from '../../src/format.js'; import {strict} from '../v9/lib9.mjs';
const N = +process.argv[2], o = JSON.parse(process.argv[3] || '{}'), G = JSON.parse(process.argv[4] || '{}');
const lv = finish(L[N].make(o), N, {G, quick: 0}); if (!lv) { console.log('finish failed'); process.exit(); }
console.log('warn', JSON.stringify(strict(lv).w), JSON.stringify(check(lv).filter(p => p.lvl !== 'ok').map(p => p.text).slice(0, 6)));
const ln = searchSolve(JSON.parse(JSON.stringify(lv)), 'block', +(process.env.MS || 20000)); console.log('line', ln ? ln.length + ' ' + ln.map(m => m.ring + '@' + Math.round(m.delta)).join(' ') : null);
const nb = JSON.parse(JSON.stringify(lv)); nb.rings = nb.rings.filter(r => r.shape.type !== 11); console.log('no bomb', !!searchSolve(nb, 'block', 20000));
