// v8 levels 21-25 (puzzle table rows 21-25). Same shape as l1115.mjs.
import {Lv, C, pol} from '../lib.mjs';
import {nb} from './l610.mjs';
const S = 0.35, Dd = (a, b) => a + b + S;
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
export const L = {
  // T1 twins: two big rings hang left and right on a small hub. Only one of them is the trap (its jar comes last):
  // if it is let go first, it parks in the hub's gap and the hub can no longer turn to free the other.
  23: {name: 'Twins', make(o = {}) {
    const b = new Lv(), M = b.ring(0, 0, {r: .75, c: C.yellow, gap: g(o, 0)});
    const Lb = nb(b, M, 180, {r: 1.15, c: C.blue, gap: g(o, 1)}), Rb = nb(b, M, 0, {r: 1.15, c: C.red, gap: g(o, 2)}); b.arm(Lb, M).arm(Rb, M);
    const t = nb(b, M, 90, {r: .6, c: C.green, gap: g(o, 3)}), u = nb(b, M, 270, {r: .6, c: C.pink, gap: g(o, 4)}); b.arm(t, M).arm(u, M);
    const K = [[Lb, 120, C.cyan], [Lb, 240, C.purple], [Rb, 60, C.cyan], [Rb, 300, C.orange]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .5, c, gap: g(o, k + 5)}); b.arm(q, h); return q; });
    if (o.pin) b.pin(M, o.pin);
    const trap = o.left ? Lb : Rb, other = o.left ? Rb : Lb;
    return {b, trap, order: o.ord ? o.ord.map(i => [M, Lb, Rb, t, u, ...K][i]) : [t, K[0], K[1], other, u, K[2], K[3], M, trap]};
  }},
  // G1 gear tutorial: two gears side by side turn opposite ways. Find the angle where both gaps let go at once.
  22: {name: 'Gears', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), A = b.ring(-d / 2, 0, {c: C.orange, gap: g(o, 0)}), B = b.ring(d / 2, 0, {c: C.green, gap: g(o, 1)});
    b.gear(A, B).pin(A, o.pa ?? 90).pin(B, o.pb ?? 270);
    const a1 = nb(b, A, 150, {r: .65, c: C.blue, gap: g(o, 2)}), a2 = nb(b, A, 225, {r: .65, c: C.pink, gap: g(o, 3)});
    const b1 = nb(b, B, 30, {r: .65, c: C.pink, gap: g(o, 4)}), b2 = nb(b, B, 315, {r: .65, c: C.blue, gap: g(o, 5)});
    b.arm(a1, A).arm(a2, A).arm(b1, B).arm(b2, B);
    const T = b.ring(0, -(o.ty ?? 2.15), {r: .8, c: C.red, gap: g(o, 6)}); b.arm(T, A).arm(T, B);
    const all = [a1, b1, a2, b2, A, B, T];
    return {b, trap: T, tut: A, order: o.ord ? o.ord.map(i => all[i]) : [a1, b1, a2, b2, A, B, T]};
  }},
  // T2 clock: the hub's long arm sits between three pins. Each way of turning stops at a different pin, so the player
  // must clear the right pin first before the hub can turn its gap past its small rings.
  21: {name: 'Clock', make(o = {}) {
    const b = new Lv(), H = b.ring(0, 0, {r: .9, c: C.yellow, gap: g(o, 0) ?? 270}); b.stub(H, o.sa ?? 90, o.sl ?? 1.0);
    const P = [30, 150, 270].map((a, k) => { const q = nb(b, H, a, {r: .8, c: [C.blue, C.green, C.purple][k], gap: g(o, k + 1)}); b.pin(q, a + 180); return q; });
    const K = [210, 330].map((a, k) => { const q = nb(b, H, a, {r: .5, c: [C.pink, C.cyan][k], gap: g(o, k + 4)}); b.arm(q, H); return q; });
    const Q = [30, 150, 270].map((a, k) => { const q = nb(b, P[k], a + (o.qa ?? 0), {r: .5, c: [C.cyan, C.pink, C.orange][k], gap: g(o, k + 6)}); b.arm(q, P[k]); return q; });
    return {b, trap: H, order: o.ord ? o.ord.map(i => [H, ...P, ...K, ...Q][i]) : [Q[0], P[0], K[1], Q[1], P[1], K[0], Q[2], P[2], H]};
  }},
  // M1 + T6: a closed ring pinned at the top is a knot only the bomb can clear. The bomb's short way passes a side ring
  // first, so that ring must go to its jar before the bomb turns; a small ring of the same color can take its jar.
  24: {name: 'Fuse', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), X = b.ring(0, 0, {c: C.purple, closed: true}), M = b.ring(0, -d, {c: C.orange, gap: g(o, 0) ?? 180});
    b.pin(X, 90).pin(M, o.pm ?? 270).bomb(M, o.ba ?? 0);
    const [wx, wy] = pol(d, 30, {x: 0, y: -d}), W = b.ring(wx, wy, {c: C.cyan, gap: g(o, 1)});
    const Q = nb(b, W, o.qa ?? -40, {r: .8, c: C.green, gap: g(o, 2)}); b.arm(W, Q).pin(Q, o.pq ?? 300);
    const q1 = nb(b, Q, o.q1 ?? 260, {r: .5, c: C.cyan, gap: g(o, 3)}); b.arm(q1, Q);
    const x1 = nb(b, X, 150, {r: .7, c: C.yellow, gap: g(o, 4)}), x2 = nb(b, X, 40, {r: .7, c: C.pink, gap: g(o, 5)}); b.arm(x1, X).arm(x2, X);
    const m1 = nb(b, M, 210, {r: .6, c: C.blue, gap: g(o, 6)}); b.arm(m1, M);
    const y1 = nb(b, x1, 150, {r: .45, c: C.blue, gap: g(o, 7)}); b.arm(y1, x1);
    return {b, trap: W, order: [W, M, X, x1, q1, x2, m1, y1, Q]};
  }},
  // G1 + L1 hard: the left gear is locked, so its partner cannot turn either. The key ring sits at the top left and can
  // only be reached the long way round, from the top right. The big red ring below hangs on both gears and comes last.
  25: {name: 'Clockwork', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), A = b.ring(-d / 2, 0, {c: C.orange, gap: g(o, 0)}), B = b.ring(d / 2, 0, {c: C.green, gap: g(o, 1)});
    b.gear(A, B).pin(A, o.pa ?? 180).pin(B, o.pb ?? 0);
    const N1 = b.ring(0, Math.sqrt(Dd(1, .75) ** 2 - (d / 2) ** 2), {r: .75, c: C.blue, gap: g(o, 2)});
    const N2 = nb(b, N1, o.n2 ?? 10, {r: .75, c: C.cyan, gap: g(o, 3)}), K = nb(b, N1, o.ka ?? 170, {r: .75, c: C.yellow, gap: g(o, 4)});
    b.arm(N1, N2).arm(K, N1).pin(N2, o.p2 ?? 30).lock(A, K);
    const a1 = nb(b, A, 215, {r: .6, c: C.pink, gap: g(o, 5)}), b1 = nb(b, B, 325, {r: .6, c: C.purple, gap: g(o, 6)}); b.arm(a1, A).arm(b1, B);
    const T = b.ring(0, -Math.sqrt(Dd(1, 1) ** 2 - (d / 2) ** 2), {r: 1, c: C.red, gap: g(o, 7)}); b.arm(T, A).arm(T, B);
    const k1 = nb(b, K, 150, {r: .45, c: C.pink, gap: g(o, 8)}), n3 = nb(b, N2, 30, {r: .45, c: C.purple, gap: g(o, 9)}); b.arm(k1, K).arm(n3, N2);
    const t1 = o.not1 ? null : nb(b, T, 270, {r: .5, c: C.blue, gap: g(o, 10)}); if (t1 !== null) b.arm(t1, T);
    const a2 = nb(b, A, o.a2 ?? 160, {r: .5, c: C.cyan, gap: g(o, 11)}), b2 = nb(b, B, o.b2 ?? 20, {r: .5, c: C.pink, gap: g(o, 12)});
    b.arm(a2, A).arm(b2, B);
    const all = [A, B, N1, N2, K, a1, b1, T, k1, n3, t1, a2, b2].filter(x => x !== null);
    return {b, trap: T, order: o.ord ? o.ord.map(i => all[i]) : [n3, k1, N2, K, b2, N1, a1, a2, b1, A, B, t1, T].filter(x => x !== null)};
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
