import {build} from './l9.mjs'; import {strict} from './lib9.mjs'; import {playtestFast, score} from '../lib.mjs'; import {searchSolve} from '../../src/engine.js';
const S = JSON.parse(process.argv[2]);
const keys = Object.keys(S), combos = keys.reduce((acc, k) => acc.flatMap(c => S[k].map(v => ({...c, [k]: v}))), [{}]);
for (const c of combos) { const o = {wa: 20, ...c}; let lv; try { lv = build(35, o).lv; } catch (e) { console.log(JSON.stringify(c), 'ERR', e.message); continue; }
  const s = strict(lv); if (s.w.length) { console.log(JSON.stringify(c), s.w[0].slice(0, 60)); continue; }
  const l = searchSolve(lv, 'block', 30000); if (!l) { console.log(JSON.stringify(c), 'nosol'); continue; }
  const r = playtestFast(lv); console.log(JSON.stringify(c), 'd', score(r), r.minMoves, r.stuckRate, s.frame.join('x')); }
