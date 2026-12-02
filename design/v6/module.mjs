// Trap modules for levels 6-40: a small hub holding 3-4 small rings, and a big ring hanging on the hub just past its gap.
// While the big ring waits for its jar, its hook locks the hub, so the hub's rings cannot clear: they jam the jars on screen.
import {Lv, C, pol} from '../lib.mjs';
import {analyze} from '../../src/format.js';
const S = 0.35, Dd = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const [x, y] = pol(Dd(b.R[i].r, o.r || 1), ang, {x: b.R[i].x, y: b.R[i].y}); return b.ring(x, y, o); };
// kind: hang (3 petals), fan (4 petals), chain (2-link chain + 1 petal). rot = where the big ring sits (degrees), cols = colors
// [hub, trap, ...small]. side = which way the hub's short turn goes (+1 ccw). Returns {b, hub, trap, small}
export function makeModule(kind, {rot = 90, side = 1, cols, gapOff = 26, rTrap = 1.3, spread = 1} = {}) {
  const b = new Lv(), hub = b.ring(0, 0, {r: .8, c: cols[0], gap: rot - side * gapOff - side * 23.5});
  const trap = nb(b, hub, rot, {r: rTrap, c: cols[1], gap: rot});
  b.arm(trap, hub);
  const small = [];
  const ang = k => rot + 180 + (k - (kind === 'fan' ? 1.5 : 1)) * 62 * spread;
  if (kind === 'hang' || kind === 'fan') {
    const n = kind === 'fan' ? 4 : 3;
    for (let k = 0; k < n; k++) { const a = ang(k), p = nb(b, hub, a, {r: .55, c: cols[2 + k], gap: a}); b.arm(p, hub); small.push(p); }
  } else {
    const a0 = ang(0), m = nb(b, hub, a0, {r: .65, c: cols[2], gap: a0 + 90}); b.arm(m, hub); small.push(m);
    const m2 = nb(b, m, a0 - 30, {r: .5, c: cols[3], gap: a0 - 30}); b.arm(m2, m); small.push(m2);
    const a2 = ang(2), p = nb(b, hub, a2, {r: .55, c: cols[4], gap: a2}); b.arm(p, hub); small.push(p);
  }
  return {b, hub, trap, small};
}
// add a built module level (lvM) to level lv at offset (dx, dy). Returns {lv, map} (map: module index -> new index)
export function graft(lv, lvM, dx, dy) {
  const out = JSON.parse(JSON.stringify(lv)), base = out.rings.length, used = new Set(out.rings.map(r => r.shape.id)), map = {};
  lvM.rings.forEach((r0, i) => {
    const r = JSON.parse(JSON.stringify(r0)); r.position.x = +(r.position.x + dx).toFixed(4); r.position.y = +(r.position.y + dy).toFixed(4);
    const pre = r.shape.id.replace(/\d+$/, ''); let k = 0; while (used.has(pre + k)) k++; r.shape.id = pre + k; used.add(r.shape.id);
    out.rings.push(r); map[i] = base + i;
  });
  return {lv: out, map};
}
