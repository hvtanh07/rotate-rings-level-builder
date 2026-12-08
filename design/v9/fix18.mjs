import {load, save, ix} from './edit.mjs'; import {strict} from './lib9.mjs'; import {searchSolve} from '../../src/engine.js'; import {barPoints} from '../../src/format.js';
const base = load(18); const [x0, x1, px] = process.argv.slice(2).map(Number);
const b = base.rings[ix(base, 'L0')]; console.log(JSON.stringify(b.shape.points), b.position, b.eulerAngles.z, JSON.stringify(barPoints(b)));
base.rings[0].shape.gaps = [{...base.rings[0].shape.gaps[0], centerDegrees: 180}];
const res = [];
for (let a = 0; a < 360; a += 15) { const lv = JSON.parse(JSON.stringify(base)), L = lv.rings[ix(lv, 'L0')], H = lv.rings[ix(lv, 'H1')];
  L.shape.points = [{x: -(x1 - x0) / 2, y: 0}, {x: (x1 - x0) / 2, y: 0}]; L.position.x = (x0 + x1) / 2; H.position.x = px; lv.rings[1].shape.gaps[0].centerDegrees = a; if (process.env.REV) lv.rings[ix(lv, 'K3')].eulerAngles.z += 180;
  if (a === 0) console.log(JSON.stringify(barPoints(L)));
  const w = strict(lv).w; const s = w.length ? null : searchSolve(lv, 'block', 30000); res.push([a, w.length ? w[0].slice(0, 50) : s ? s.length : 'nosol']);
  if (s && process.env.SAVE == a) save(18, lv); }
console.log(JSON.stringify(res));
