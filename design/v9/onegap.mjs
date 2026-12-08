// node onegap.mjs N RingId -> keep one gap on the ring, scan its angle, print valid angles with line length
import {load, save, ix} from './edit.mjs'; import {strict} from './lib9.mjs'; import {searchSolve} from '../../src/engine.js';
const [N, id, pick] = process.argv.slice(2), base = load(+N), i = ix(base, id), ok = [];
for (let a = 0; a < 360; a += 5) { const lv = JSON.parse(JSON.stringify(base)); lv.rings[i].shape.gaps = [{...lv.rings[i].shape.gaps[0], centerDegrees: a}];
  const w = strict(lv).w; if (w.length) continue; const s = searchSolve(lv, 'block', 20000); if (s) ok.push([a, s.length]); }
console.log(N, id, JSON.stringify(ok));
if (pick !== undefined) { const lv = base; lv.rings[i].shape.gaps = [{...lv.rings[i].shape.gaps[0], centerDegrees: +pick}]; save(+N, lv); console.log('saved', pick); }
