import {build} from './l2630.mjs';
import {searchSolve} from '../../src/engine.js';
import {check} from '../../src/format.js';
for (const n of [26, 27, 28, 29, 30]) { try { const {lv, name} = build(n, {}); const w = check(lv).filter(p => p.lvl !== 'info').map(p => p.text);
  const s = searchSolve(lv, 'block', 20000); console.log(n, name, s ? s.length : 'NOWIN', w.join(' | ')); } catch (e) { console.log(n, 'ERR', e.message); } }
