// v7 trap modules: many shapes, so levels do not look alike. Every module = a hub, rings it holds, and a big trap ring
// hanging on the hub just past its gap (the hub's short turn lets the trap go first; its jar comes late).
// Families: flower, chain, tree, twin, crown. k = how many rings the hub holds (difficulty knob).
import {Lv, pol} from '../lib.mjs';
const S = 0.35, Dd = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const [x, y] = pol(Dd(b.R[i].r, o.r || 1), ang, {x: b.R[i].x, y: b.R[i].y}); return b.ring(x, y, o); };
export const FAMILIES = ['flower', 'chain', 'tree', 'twin', 'crown'];
// rnd: random 0..1, cols: [hub, trap, ...others]
export function makeModule2(fam, k, {rot = 90, side = 1, cols, rnd, rTrap = 1.3, rHub = .8}) {
  const b = new Lv(); b.near = {s: Math.floor(rnd() * 1e6) + 1, lo: 10, hi: 35};
  const gapOff = 18 + Math.floor(rnd() * 16);
  const hub = b.ring(0, 0, {r: rHub, c: cols[0], gap: rot - side * gapOff - side * 23.5});
  const trap = nb(b, hub, rot, {r: rTrap, c: cols[1], gap: rot});
  b.arm(trap, hub);
  const others = cols.slice(2); let ci = 0; const col = () => others[ci++ % others.length];
  const pr = () => +(.45 + rnd() * .25).toFixed(2), back = rot + 180, small = [];
  const leaf = (p, a) => { const i = nb(b, p, a, {r: pr(), c: col(), gap: a}); b.arm(i, p); small.push(i); return i; };
  const mid = (p, a, r = .65) => { const i = nb(b, p, a, {r, c: col()}); b.arm(i, p); small.push(i); return i; };
  if (fam === 'flower') {
    const sp = 52 + rnd() * 14;
    for (let j = 0; j < k; j++) leaf(hub, back + (j - (k - 1) / 2) * sp);
  } else if (fam === 'chain') {
    // a snake of rings away from the hub, each hanging on the one before; the last one is a leaf
    let p = hub, a = back + (rnd() - .5) * 50, turn = rnd() < .5 ? 1 : -1;
    for (let j = 0; j < k; j++) { a += turn * (25 + rnd() * 20); turn = -turn; p = j === k - 1 ? leaf(p, a) : mid(p, a, +(.55 + rnd() * .15).toFixed(2)); }
  } else if (fam === 'tree') {
    // two branches; each branch holds leaves
    const nb2 = Math.min(2, k), leaves = k - nb2, br = [];
    for (let j = 0; j < nb2; j++) br.push(mid(hub, back + (j ? 1 : -1) * (40 + rnd() * 15), .65));
    for (let j = 0; j < leaves; j++) { const p = br[j % nb2], q = b.R[p], a = Math.atan2(q.y, q.x) * 180 / Math.PI + (j < nb2 ? 1 : -1) * (j % 2 ? 1 : -1) * (35 + rnd() * 15); leaf(p, a); }
  } else if (fam === 'twin') {
    // a second hub beside the first, hanging on it; leaves on both
    const h2 = mid(hub, back + side * (70 + rnd() * 20), .75);
    for (let j = 0; j < k - 1; j++) j % 2 ? leaf(hub, back - side * (20 + 30 * Math.floor(j / 2))) : leaf(h2, back + side * (110 + 40 * Math.floor(j / 2)) - 40);
  } else if (fam === 'crown') {
    // leaves on the flanks, beside the trap: the trap sits among them
    for (let j = 0; j < k; j++) { const s = j % 2 ? 1 : -1, a = rot + s * (75 + 50 * Math.floor(j / 2)); leaf(hub, a); }
  }
  return {b, hub, trap, small};
}
