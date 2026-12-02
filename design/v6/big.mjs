// Big central ring = obvious but wrong (its color has no jar yet); small rings at the side = right.
import fs from 'fs';
import {Lv, C, pol} from '../lib.mjs';
import {pressure} from './ev.mjs';
const S = 0.35, D = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const [x, y] = pol(D(b.R[i].r, o.r || 1), ang, {x: b.R[i].x, y: b.R[i].y}); return b.ring(x, y, o); };
export const DRAFTS = {
  // one big ring hangs on the small hub at its lower left; the hub's short turn lets the big ring go first
  A(gL = 20) {
    const b = new Lv(), B = b.ring(0, 0, {r: 1.5, c: C.red, gap: 90});
    const L = nb(b, B, 225, {r: .8, c: C.yellow, gap: gL}), R = nb(b, B, 315, {r: .8, c: C.cyan, gap: 200});
    b.arm(B, L);
    const l1 = nb(b, L, 140, {r: .55, c: C.blue, gap: 140}), l2 = nb(b, L, 205, {r: .55, c: C.green, gap: 205}), l3 = nb(b, L, 270, {r: .55, c: C.purple, gap: 270});
    const r1 = nb(b, R, 285, {r: .6, c: C.pink, gap: 285}), r2 = nb(b, R, 15, {r: .6, c: C.orange, gap: 15});
    b.arm(l1, L).arm(l2, L).arm(l3, L).arm(r1, R).arm(r2, R);
    // R holds onto the big ring too, so R is not free from the start
    // (R stands alone: its own petals hold it)
    const lv = b.build({id: 'A', tier: 0, seed: 1});
    lv.jars = [C.blue, C.green, C.pink, C.purple, C.orange, C.cyan, C.yellow, C.red].map(c => ({color: c, count: 1}));
    return lv;
  },
};
if (process.argv[2]) {
  const lv = DRAFTS[process.argv[2]](...process.argv.slice(3).map(Number));
  const p = pressure(lv);
  console.log('min', p.min, 'choices', p.choices, 'wrong', p.wrong, 'obvious', JSON.stringify(p.obvious), 'cost', p.obviousCost, JSON.stringify(p.moves.map(m => [m.ring, m.delta, m.parked, m.after])));
  fs.writeFileSync(new URL('./out/big_' + process.argv[2] + '.json', import.meta.url), JSON.stringify({levels: [lv]}));
}
