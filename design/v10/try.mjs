// node try.mjs N [json o] -> build with auto gaps, measure, list quiet moves of the found line
import {L} from './lv.mjs'; import {finish, measure} from './lat.mjs'; import {searchSolve, newGame, playMove, won} from '../../src/engine.js';
const N = +process.argv[2], o = JSON.parse(process.argv[3] || '{}'), G = JSON.parse(process.argv[4] || '{}');
const lv = finish(L[N].make(o), N, {G}); const m = measure(JSON.parse(JSON.stringify(lv)));
console.log(JSON.stringify({d: m.d, min: m.min, stuck: m.stuck, line: m.line, rings: m.rings, frame: m.frame, w: m.w}));
const {shortest, nudges} = await import('./nudge.mjs'); const p = shortest(lv), q = shortest(lv, true);
console.log(p ? `min ${p.length} nudges [${nudges(p)}] line ${p.map(s => s.ring + '@' + Math.round(s.delta)).join(' ')}` : "NO LINE", "| no-nudge:", q ? q.length : "NEEDS NUDGE");
