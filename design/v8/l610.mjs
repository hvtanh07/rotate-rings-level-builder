// v8 levels 6-10, hand designed from the puzzle table (doc "Rotate Rings: bảng câu đố level 6–40").
// Each make(o) returns {b, trap, order, tut}: order = jar order as builder ring indexes and bar handles.
// o.g = gap overrides by ring index (for sweeps), o.s = stub angle.
import {Lv, C, pol} from '../lib.mjs';
const S = 0.35;
export const nb = (b, i, ang, o = {}) => { const q = b.R[i], [x, y] = pol(q.r + (o.r || 1) + S, ang, q); return b.ring(x, y, o); };
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
export const L = {
  // T2 turn the long way: the hub's stub stops the short turn at a hook, so the player must turn the other way round.
  6: {name: 'Crescent', make(o = {}) {
    const b = new Lv(), M = b.ring(0, 0, {r: 1, c: C.yellow, gap: g(o, 0)});
    const l1 = nb(b, M, 45, {r: .55, c: C.blue, gap: g(o, 1)}), l2 = nb(b, M, 90, {r: .55, c: C.green, gap: g(o, 2)}), l3 = nb(b, M, 135, {r: .55, c: C.pink, gap: g(o, 3)});
    const Lc = nb(b, M, 205, {r: .7, c: C.cyan, gap: g(o, 4)}), Rc = nb(b, M, 335, {r: .7, c: C.purple, gap: g(o, 5)});
    const B = nb(b, M, 270, {r: 1.3, c: C.red, gap: g(o, 6)});
    for (const k of [l1, l2, l3, Lc, Rc, B]) b.arm(k, M);
    const kids = [];
    if (!o.lite) { const lc = nb(b, Lc, 205, {r: .5, c: C.orange, gap: g(o, 7)}), rc = nb(b, Rc, 335, {r: .5, c: C.orange, gap: g(o, 8)}); b.arm(lc, Lc).arm(rc, Rc); kids.push(lc, rc); }
    if (o.s !== -1) b.stub(M, o.s ?? 300, o.sl ?? .5);
    return {b, trap: B, order: [l1, l2, l3, ...kids, Lc, Rc, M, B]};
  }},
  // B1 bar tutorial: one bar runs through the gaps of the two side rings; slide it out first, then turn them.
  7: {name: 'Bridge', make(o = {}) {
    // the bar's left end touches the far side inside the left ring, so it only slides right, through the right ring's gap
    const b = new Lv(), A = b.ring(-1.6, 0, {r: .9, c: C.cyan, gap: 0}), Z = b.ring(1.9, 0, {r: 1.2, c: C.purple, gap: 180});
    const h = b.bar([[o.bl ?? -2.28, 0], [1.0, 0]], {c: C.orange}); b.pinAt(o.px ?? -.45, 0, 90);
    const dA = .9 + 1.2 + S, dZ = 1.2 + 1.2 + S, x = ((dZ * dZ - dA * dA) / (2 * 3.5) - (1.9 - 1.6) / 2) * -1, tx = (dA * dA - dZ * dZ + 1.9 * 1.9 - 1.6 * 1.6) / (2 * 3.5);
    const T = b.ring(tx, Math.sqrt(dA * dA - (tx + 1.6) ** 2), {r: 1.2, c: C.red, gap: g(o, 2)});
    const a1 = nb(b, A, 200, {r: .55, c: C.blue, gap: g(o, 3)}), a2 = nb(b, A, 265, {r: .55, c: C.green, gap: g(o, 4)});
    const z1 = nb(b, Z, 340, {r: .55, c: C.green, gap: g(o, 5)}), z2 = nb(b, Z, 275, {r: .6, c: C.blue, gap: g(o, 6)});
    b.arm(T, A).arm(T, Z).arm(a1, A).arm(a2, A).arm(z1, Z).arm(z2, Z);
    const order = [h, a1, z2, a2, z1, A, Z, T];
    if (o.top) { const t1 = nb(b, T, 30, {r: .5, c: C.pink, gap: g(o, 8)}), t2 = nb(b, T, 150, {r: .5, c: C.yellow, gap: g(o, 9)}); b.arm(t1, T).arm(t2, T); order.splice(5, 0, t1, t2); }
    return {b, trap: T, order};
  }},
  8: {name: 'Heart', make(o = {}) {
    const b = new Lv(), D = b.ring(0, -1.1, {r: .95, c: C.yellow, gap: g(o, 0)});
    const U1 = b.ring(-1.1, 1, {r: .9, c: C.pink, gap: g(o, 1)}), U2 = b.ring(1.1, 1, {r: .9, c: C.cyan, gap: g(o, 2)});
    const u1 = nb(b, U1, 150, {r: .55, c: C.blue, gap: g(o, 3)}), u2 = nb(b, U1, 95, {r: .55, c: C.green, gap: g(o, 4)});
    const v1 = nb(b, U2, 30, {r: .55, c: C.blue, gap: g(o, 5)}), v2 = nb(b, U2, 85, {r: .55, c: C.orange, gap: g(o, 6)});
    const d1 = nb(b, D, 225, {r: .55, c: C.purple, gap: g(o, 7)}), d2 = nb(b, D, 315, {r: .55, c: C.green, gap: g(o, 8)});
    b.arm(U1, D).arm(U2, D).arm(u1, U1).arm(u2, U1).arm(v1, U2).arm(v2, U2).arm(d1, D).arm(d2, D);
    return {b, trap: U1, order: o.order || [v1, v2, u1, u2, U2, d1, d2, U1, D]};
  }},
  // B2 make way for the bar: the bar runs into the big middle ring; it can only slide out once the right ring turns its gap to it.
  9: {name: 'Key', make(o = {}) {
    const b = new Lv(), M = b.ring(0, 0, {r: 1.25, c: C.red});
    const h = b.poke(M, 0, {in: .6, len: o.blen ?? .75, t: o.pt ?? .7, side: o.side ?? 1, c: C.orange});
    const Rr = nb(b, M, 25, {r: .9, c: C.green, gap: g(o, 1)});
    const t1 = nb(b, M, 95, {r: .6, c: C.blue, gap: g(o, 2)}), t2 = nb(b, M, 155, {r: .6, c: C.yellow, gap: g(o, 3)});
    const t3 = nb(b, M, 215, {r: .6, c: C.pink, gap: g(o, 4)}), t4 = nb(b, M, 275, {r: .6, c: C.cyan, gap: g(o, 5)});
    const r1 = nb(b, Rr, 60, {r: .5, c: C.purple, gap: g(o, 6)});
    for (const k of [Rr, t1, t2, t3, t4]) b.arm(k, M);
    b.arm(r1, Rr);
    const k2 = nb(b, t2, 150, {r: .45, c: C.purple, gap: g(o, 7)}), k4 = nb(b, t4, 280, {r: .45, c: C.blue, gap: g(o, 8)});
    b.arm(k2, t2).arm(k4, t4);
    return {b, trap: M, order: o.order || [t1, h, k2, r1, t2, k4, t3, Rr, t4, M]};
  }},
  // T5 gate (hard): the middle gate ring holds both wings; each turn of it opens one wing and closes the other.
  10: {name: 'Butterfly', make(o = {}) {
    const b = new Lv(), G0 = b.ring(0, 0, {r: 1.1, c: C.yellow, gap: g(o, 0)});
    const W1 = nb(b, G0, 150, {r: .85, c: C.pink, gap: g(o, 1)}), W2 = nb(b, G0, 30, {r: .85, c: C.cyan, gap: g(o, 2)});
    const W3 = nb(b, G0, 230, {r: .8, c: C.blue}), W4 = nb(b, G0, 310, {r: .8, c: C.green});
    const T = nb(b, G0, 90, {r: 1.2, c: C.red, gap: g(o, 5)});
    const p1 = nb(b, W1, 160, {r: .55, c: C.orange, gap: g(o, 6)}), p2 = nb(b, W2, 20, {r: .55, c: C.orange, gap: g(o, 7)});
    const p3 = nb(b, W1, 220, {r: .5, c: C.purple, gap: g(o, 8)}), p4 = nb(b, W2, 320, {r: .5, c: C.purple, gap: g(o, 9)});
    const q3 = nb(b, W3, 180, {r: .5, c: C.pink, gap: g(o, 10)}), q4 = nb(b, W4, 0, {r: .5, c: C.cyan, gap: g(o, 11)});
    for (const k of [W1, W2, W3, W4, T]) b.arm(k, G0);
    b.arm(p1, W1).arm(p2, W2).arm(p3, W1).arm(p4, W2).arm(q3, W3).arm(q4, W4);
    const h1 = b.poke(W3, 230, {in: .55, len: .7, t: .6, c: C.purple}), h2 = b.poke(W4, 310, {in: .55, len: .7, t: .6, c: C.purple});
    return {b, trap: T, order: o.order || [p1, p4, h1, q3, W1, p2, p3, h2, q4, W2, W3, W4, G0, T]};
  }},
};
export function build(n, o = {}) {
  const T = L[n], m = T.make(o), b = m.b;
  const lv = b.build({id: `level_${String(n).padStart(3, '0')}`, tier: 0, seed: 8000 + n});
  const idx = x => typeof x === 'object' ? b.R.length + x.bar : x;
  lv.jars = m.order.map(x => ({color: lv.rings[idx(x)].colorIndex, count: 1}));
  lv.tutorialRing = m.tut !== undefined ? idx(m.tut) : -1;
  return {lv, trap: m.trap, name: T.name};
}
