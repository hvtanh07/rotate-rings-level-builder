import {load, save, ix} from './edit.mjs'; import {strict} from './lib9.mjs'; import {searchSolve} from '../../src/engine.js';
const base = load(8), out = [];
function spin(r, D) { const a = D * Math.PI / 180, x = r.position.x, y = r.position.y; r.position.x = +(x * Math.cos(a) - y * Math.sin(a)).toFixed(4); r.position.y = +(x * Math.sin(a) + y * Math.cos(a)).toFixed(4); r.eulerAngles.z = +(r.eulerAngles.z + D).toFixed(3); }
for (const D of [-15, -20, -25, -30, -35, -40, -45, -50]) for (const s of [0, .1, .2, .3]) {
  const lv = JSON.parse(JSON.stringify(base)), L = lv.rings[ix(lv, 'L0')], H = lv.rings[ix(lv, 'H0')];
  H.position.x += s; if (process.env.EXT) { const e = +process.env.EXT; L.shape.points[0].x -= e / 2; L.shape.points[1].x += e / 2; L.position.x += e / 2; } spin(L, D); spin(H, D); lv.rings[0].shape.gaps[0].centerDegrees = (360 + D) % 360;
  const w = strict(lv).w, sol = w.length ? null : searchSolve(lv, 'block', 30000); out.push([D, s, w.length ? w[0].slice(0, 40) : sol ? sol.length : 'nosol']);
  if (sol && process.env.SAVE === D + ',' + s) save(8, lv); }
console.log(out.map(x => x.join(' ')).join('\n'));
