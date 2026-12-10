// node st.mjs 11 12 -> strict check + quick solve for default build
import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {strict} from '../v9/lib9.mjs'; import {check} from '../../src/format.js'; import {searchSolve} from '../../src/engine.js';
for (const n of process.argv.slice(2).map(Number)) { const b = L[n].make({}), lv = b.build({id: 'x', tier: 0, seed: 1}); lv.jars = [];
  const st = strict(lv), ck = check(lv).filter(p => p.lvl !== 'ok').map(p => p.text);
  console.log(n, L[n].name, JSON.stringify(st), ck.slice(0, 6).join(' | '), 'solve:', !!searchSolve(lv, 'block', 3000)); }
