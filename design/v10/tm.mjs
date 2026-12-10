import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {searchSolve} from '../../src/engine.js'; import {playtestFast} from '../lib.mjs';
const n = +process.argv[2]; let t = Date.now(); const lv = finish(L[n].make({}), n, {quick: 3000}); console.log('finish', Date.now() - t, !!lv); if (!lv) process.exit();
t = Date.now(); const s = searchSolve(lv, 'block', 40000); console.log('search', Date.now() - t, s && s.length);
t = Date.now(); const p = playtestFast(lv); console.log('play', Date.now() - t, p.minMoves, p.stuckRate);
