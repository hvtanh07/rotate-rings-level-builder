// v9 rebuilt levels (one gap per ring, no mutual hooks, pins clear of rings).
import {Lv, C, pol} from '../lib.mjs';
import {nb} from '../v8/l610.mjs';
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
export const L = {
  // M3 + B4 + T5 (hard): bar A pokes into the gate and holds it; bar B lies across A's way out and is stuck between two rings,
  // so the bomb must blow B first; then A slides out and the gate turns to let one wing go at a time.
  35: {name: 'Crossgate', make(o = {}) {
    const b = new Lv(), G = b.ring(0, .4, {r: 1.1, c: C.blue, gap: 270});
    const A = b.bar([[0, o.at ?? 1.0], [0, o.al ?? -2.05]], {c: C.purple}); b.pinAt(0, o.ap ?? -1.45, 0);
    const by = o.by ?? -2.6, px = o.px ?? 2.35;
    const P1 = b.ring(-px, by, {r: .7, c: C.cyan, gap: 0}), P2 = b.ring(px, by, {r: .7, c: C.green, gap: 180});
    const B = b.bar([[-px + .4, by], [px - .4, by]], {c: C.orange}); b.pinAt(o.bp ?? .85, by, 90);
    const Q = b.ring(o.qx ?? 1.25, o.qy ?? -4.05, {r: o.qr ?? .8, c: C.red, gap: g(o, 0)}); b.bomb(Q, o.ba ?? 200);
    const W1 = nb(b, G, 180 + (o.wa ?? 20), {r: .85, c: C.pink, gap: g(o, 1)}), W2 = nb(b, G, 360 - (o.wa ?? 20), {r: .85, c: C.yellow, gap: g(o, 2)}), T = nb(b, G, 90, {r: .8, c: C.orange, gap: g(o, 3)});
    b.arm(W1, G).arm(W2, G).arm(T, G).arm(P1, W1).arm(P2, Q); if (o.kp !== undefined) b.pin(P1, o.kp).pin(P2, 180 - o.kp + 360);
    const w1 = nb(b, W1, 150, {r: .5, c: C.green, gap: g(o, 4)}), w2 = nb(b, W2, 30, {r: .5, c: C.cyan, gap: g(o, 5)}), t1 = nb(b, T, 90, {r: .5, c: C.purple, gap: g(o, 6)});
    b.arm(w1, W1).arm(w2, W2).arm(t1, T);
    if (o.dk !== undefined) { const dk = nb(b, Q, o.dk, {r: .5, c: C.cyan, gap: g(o, 8)}); b.arm(dk, P1 === undefined ? Q : Q); o._dk = dk; }
    if (o.da !== undefined) { const D = nb(b, P2, o.da, {r: .55, c: C.pink, gap: g(o, 9)}); b.arm(D, P2); o._dk = D; }
    if (o.dp !== undefined) { const [x, y] = pol(.8 + .55 + .35 + (o.dg ?? 0), o.dp, b.R[Q]); const D = b.ring(x, y, {r: .55, c: C.pink, gap: g(o, 9) ?? (o.dp + 90)}); b.pin(D, o.dp + (o.pa ?? 0)); o._dk = D; }
    if (o.q1) { const q1 = nb(b, Q, 300, {r: .45, c: C.yellow, gap: g(o, 7)}); b.arm(q1, Q); }
    return {b, order: [w1, w2, t1, B, A, W1, W2, T, P1, P2, Q, G, ...(o._dk !== undefined ? [o._dk] : []), ...(o.q1 ? [b.R.length - 1] : [])]};
  }},
};
export function build(n, o = {}) {
  const T = L[n], m = T.make(o), b = m.b;
  const lv = b.build({id: `level_${String(n).padStart(3, '0')}`, tier: 0, seed: 8000 + n});
  const idx = x => typeof x === 'object' ? b.R.length + x.bar : x;
  lv.jars = m.order.map(x => ({color: lv.rings[idx(x)].colorIndex, count: 1}));
  lv.tutorialRing = -1;
  return {lv, name: T.name};
}
