import {SAMPLES} from './samples.mjs';
import {playtestFast, playtest, score} from './lib.mjs';
import {jarOrder} from '../src/engine.js';
for (const L of SAMPLES) { const {b} = L.make(); const lv = b.build({id: 'x', G: L.G}); lv.jars = jarOrder(lv);
  let t = Date.now(); const f = playtestFast(lv); console.log(L.name, 'fast', score(f), f.minMoves, f.stuckRate, Date.now() - t + 'ms');
  if (process.env.FULL && L.name !== 'Castle') { t = Date.now(); const p = playtest(lv); console.log('   full', score(p), p.minMoves, p.stuckRate, Date.now() - t + 'ms'); } }
