// v8 levels 11-15 (puzzle table rows 11-15). Same shape as l610.mjs: make(o) -> {b, trap, order, tut}.
import {Lv, C, pol} from '../lib.mjs';
import {nb} from './l610.mjs';
const S = 0.35, Dd = (a, b) => a + b + S;
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
const at = (b, r, ang, c, o) => { const [x, y] = pol(r, ang, c); return b.ring(x, y, o); };
export const L = {
  // T4 one turn frees a whole set: the hub has 3 gaps, 120 degrees apart, and 6 petals. One turn lets 3 petals go at once.
  // The big petal's jar comes last: let it go with the first set and it waits in a gap, blocking the second set.
  11: {name: 'Flower', make(o = {}) {
    const b = new Lv(), base = g(o, 0) ?? 60, H = b.ring(0, 0, {r: 1, c: C.yellow, gaps: [base, base + 120, base + 240]});
    const cols = [C.blue, C.pink, C.green, C.cyan, C.orange, C.purple], P = [];
    for (let k = 0; k < 6; k++) { const a = 90 + 60 * k, big = k === (o.big ?? 3); P.push(nb(b, H, a, {r: big ? .95 : .6, c: big ? C.red : cols[k], gap: g(o, k + 1)})); b.arm(P[k], H); }
    const trap = P[o.big ?? 3], rest = P.filter(p => p !== trap), kids = [];
    if (o.kids !== 0) P.forEach((p, k) => { if (p === trap || (o.kids && !o.kids.includes(k))) return; const q = nb(b, p, 90 + 60 * k, {r: .45, c: [C.purple, C.cyan, C.yellow, C.pink, C.blue, C.green][k], gap: g(o, k + 7)}); b.arm(q, p); kids.push(q); });
    return {b, trap, order: [...kids, ...rest, H, trap]};
  }},
  // M1 bomb tutorial: the two top rings hook each other (a knot no turn can free). Turn the bomb ring so its bomb hits one.
  12: {name: 'Knot', make(o = {}) {
    const x = Dd(.7, .7) / 2, dm = Dd(1, .7), my = -Math.sqrt(dm * dm - x * x);
    const b = new Lv(), K1 = b.ring(-x, 0, {r: .7, c: C.cyan, gap: g(o, 0)}), K2 = b.ring(x, 0, {r: .7, c: C.purple, gap: g(o, 1)});
    b.arm(K1, K2).arm(K2, K1);
    const M = b.ring(0, my, {r: 1, c: C.orange, gap: g(o, 2)}); b.bomb(M, o.ba ?? 20);
    const k1 = nb(b, K1, 135, {r: .55, c: C.blue, gap: g(o, 3)}), k2 = nb(b, K2, 45, {r: .55, c: C.green, gap: g(o, 4)});
    const m1 = nb(b, M, 230, {r: .6, c: C.pink, gap: g(o, 5)}), m2 = nb(b, M, 310, {r: .6, c: C.yellow, gap: g(o, 6)});
    b.arm(k1, K1).arm(k2, K2).arm(m1, M).arm(m2, M);
    const T = b.ring(0, Math.sqrt(Dd(1.05, .7) ** 2 - x * x), {r: 1.05, c: C.red, gap: g(o, 7)}); b.arm(T, K1).arm(T, K2);
    const n1 = nb(b, m1, 230, {r: .45, c: C.blue, gap: g(o, 8)}), n2 = nb(b, m2, 310, {r: .45, c: C.green, gap: g(o, 9)}); b.arm(n1, m1).arm(n2, m2);
    return {b, trap: T, tut: M, order: [n1, n2, m1, m2, K1, k1, K2, k2, M, T]};
  }},
  // B3 pins in order: an L of three rings, each held by a pin on its tube. Turning one swings its arm into its neighbour's pin.
  13: {name: 'Corner', make(o = {}) {
    const b = new Lv(), d = Dd(.9, .9), A = b.ring(-d, d / 2, {r: .9, c: C.cyan, gap: g(o, 0)}), B = b.ring(-d, -d / 2, {r: .9, c: C.blue, gap: g(o, 1)}), Cc = b.ring(0, -d / 2, {r: .9, c: C.green, gap: g(o, 2)});
    const E = b.ring(d, -d / 2, {r: .9, c: C.pink, gap: g(o, 3)});
    b.arm(A, B).arm(Cc, B).arm(E, Cc);
    b.pin(A, o.pa ?? 120).pin(B, o.pb ?? 200).pin(Cc, o.pc ?? 270).pin(E, o.pe ?? 0);
    const T = b.ring(d * .5, d * .5 + .55, {r: 1.15, c: C.red, gap: g(o, 4)}); b.arm(T, Cc);
    const a1 = nb(b, A, 90, {r: .55, c: C.yellow, gap: g(o, 5)}), e1 = nb(b, E, 60, {r: .55, c: C.yellow, gap: g(o, 6)});
    b.arm(a1, A).arm(e1, E);
    return {b, trap: T, order: [a1, e1, A, B, E, Cc, T]};
  }},
  // M2 aim the bomb: knot (closed ring held by a pin) on the left, a ring that turns free on the right. Wrong way = bomb wasted.
  14: {name: 'Aim', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), M = b.ring(0, 0, {c: C.orange, gap: g(o, 0)}), K = b.ring(-d, 0, {c: C.cyan, closed: true}), F = b.ring(d, 0, {c: C.cyan, gap: g(o, 1)});
    b.bomb(M, o.ba ?? 90).pin(M, o.pm ?? 270).pin(K, 90).pin(F, o.pf ?? 90);
    const k1 = nb(b, K, 200, {r: .6, c: C.pink, gap: g(o, 2)}), k2 = nb(b, K, 270, {r: .6, c: C.yellow, gap: g(o, 3)});
    const f1 = nb(b, F, 340, {r: .6, c: C.green, gap: g(o, 4)}), T = nb(b, M, 270, {r: 1.1, c: C.red, gap: g(o, 5)});
    b.arm(k1, K).arm(k2, K).arm(f1, F).arm(T, M);
    const t1 = nb(b, F, 270, {r: .6, c: C.blue, gap: g(o, 6)}); b.arm(t1, F);
    return {b, trap: T, order: [f1, t1, F, k1, k2, K, M, T]};
  }},
  // M3 + T1 hard: two bars run into the side rings. The left bar is hooked from above (a knot): only the left bomb clears it.
  // A turn the wrong way hits the small decoy in the middle. The big ring at the bottom holds both bomb rings; its jar comes last.
  15: {name: 'Scales', make(o = {}) {
    const b = new Lv(), y = .6, Lp = b.ring(-3.6, y, {r: .9, c: C.blue, gap: 0}), Rp = b.ring(3.6, y, {r: .9, c: C.blue, gap: 180});
    const hL = b.bar([[-3.35, y], [-.85, y]], {c: C.purple}), hR = b.bar([[3.35, y], [.85, y]], {c: C.purple});
    b.pinBar(hL, .4, 1).pinBar(hR, .4, -1).pin(Lp, 270).pin(Rp, 270);
    const kL = b.ring(-1.9, y + 1.45, {r: .85, c: C.green, gap: g(o, 0) ?? 90}); b.hookBar(kL, hL, [-1.9, y]);
    const kl = nb(b, kL, 135, {r: .55, c: C.yellow, gap: g(o, 8)}); b.arm(kl, kL);
    const dy = o.dy ?? 0, BL = b.ring(-1.55, y - 1.05 - dy, {c: C.orange, gap: g(o, 1) ?? 200}), BR = b.ring(1.55, y - 1.05 - dy, {c: C.orange, gap: g(o, 2) ?? 340});
    const T = b.ring(0, -2.85 - dy, {r: 1.05, c: C.red, gap: g(o, 3)}), dc = b.ring(0, -1.1 - dy, {r: .35, c: C.cyan, gap: 90}); b.pin(dc, 270);
    b.arm(T, BL).arm(T, BR).bomb(BL, o.bl ?? 45).bomb(BR, o.br ?? 135);
    const ord0 = [hR, kl, dc, Rp, hL, kL, Lp, BL, BR, T];
    return {b, trap: T, order: o.ord ? o.ord.map(k => ord0[k]) : ord0};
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
