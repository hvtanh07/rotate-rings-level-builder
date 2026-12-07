// v8 levels 31-35 (puzzle table rows 31-35). Same shape as l1115.mjs.
import {Lv, C, pol} from '../lib.mjs';
import {nb} from './l610.mjs';
const S = 0.35, Dd = (a, b) => a + b + S;
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
const pick = (o, all, def) => o.ord ? o.ord.map(i => all[i]) : def;
export const L = {
  // T1 + G1: the big red gear in the middle is the trap (its jar comes last). It turns with the two small gears,
  // so every turn that frees a small ring also swings the big gear's own rings toward their gaps.
  31: {name: 'Sun gear', make(o = {}) {
    const b = new Lv(), T = b.ring(0, 0, {r: 1.25, c: C.red, gap: g(o, 0)}), dl = Dd(1.25, .8);
    const A = nb(b, T, 180, {r: .8, c: C.cyan, gap: g(o, 1)}), B = nb(b, T, 0, {r: .8, c: C.purple, gap: g(o, 2)});
    b.gear(T, A).gear(T, B).pin(T, o.pt ?? 270).pin(A, o.pa ?? 180).pin(B, o.pb ?? 0);
    const H = [[T, 90, C.yellow, .7], [T, 225, C.green, .6], [T, 315, C.pink, .6], [A, 120, C.pink, .5], [A, 240, C.yellow, .5], [B, 60, C.green, .5], [B, 300, C.blue, .5]]
      .map(([h, a, c, r], k) => { const q = nb(b, h, a, {r, c, gap: g(o, k + 3)}); b.arm(q, h); return q; });
    const all = [T, A, B, ...H];
    return {b, trap: T, order: pick(o, all, [H[3], H[5], H[0], H[4], H[6], H[1], A, H[2], B, T])};
  }},
  // B3 + G1: two meshed gears, each held by a pin. They turn opposite ways, so one turn has to bring both gaps
  // over both pins at the same moment.
  32: {name: 'Twin pins', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), U = b.ring(0, d / 2, {c: C.orange, gap: g(o, 0)}), D = b.ring(0, -d / 2, {c: C.green, gap: g(o, 1)});
    b.gear(U, D).pin(U, o.pu ?? 30).pin(D, o.pd ?? 330);
    const H = [[U, 150, C.blue, .75], [U, 95, C.pink, .6], [D, 210, C.pink, .75], [D, 265, C.blue, .6]].map(([h, a, c, r], k) => { const q = nb(b, h, a, {r, c, gap: g(o, k + 2)}); b.arm(q, h); return q; });
    const P = [[H[0], 150, C.yellow], [H[2], 210, C.cyan]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .5, c, gap: g(o, k + 6)}); b.pin(q, a); b.arm(h, q); return q; });
    const R = [[U, 0, C.cyan], [D, 0, C.yellow]].map(([h, a, c], k) => { const q = nb(b, h, a + (k ? -10 : 10), {r: .6, c, gap: g(o, k + 8)}); b.arm(q, h); return q; });
    const all = [U, D, ...H, ...P, ...R];
    return {b, trap: H[0], order: pick(o, all, [R[0], H[1], H[3], R[1], P[0], H[0], P[1], H[2], U, D])};
  }},
  // M2: two bombs, two knots in a row. Each bomb ring sits next to the other bomb ring: aim at the wrong side and
  // one bomb blows up the ring that carries the other bomb.
  33: {name: 'Double fuse', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), K1 = b.ring(-1.5 * d, 0, {c: C.purple, closed: true}), B1 = b.ring(-.5 * d, 0, {c: C.orange, gap: g(o, 0)});
    const B2 = b.ring(.5 * d, 0, {c: C.orange, gap: g(o, 1)}), K2 = b.ring(1.5 * d, 0, {c: C.purple, closed: true});
    b.pin(K1, o.k1 ?? 180).pin(K2, o.k2 ?? 0).pin(B1, o.p1 ?? 315).pin(B2, o.p2 ?? 135).bomb(B1, o.b1 ?? 60).bomb(B2, o.b2 ?? 240);
    const H = [[K1, 135, C.yellow], [K1, 225, C.cyan], [K2, 45, C.cyan], [K2, 315, C.yellow]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .6, c, gap: g(o, k + 2)}); b.arm(q, h); return q; });
    const U = [[B1, o.u1 ?? 120, C.green], [B2, o.u2 ?? 300, C.pink]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .55, c, gap: g(o, k + 6)}); b.arm(q, h); return q; });
    const all = [K1, B1, B2, K2, ...H, ...U];
    return {b, trap: K2, order: pick(o, all, [U[0], B1, K1, H[0], H[1], U[1], B2, K2, H[2], H[3]])};
  }},
  // T6 + L1: the closed ring in the middle hangs on a locked ring. The key is on the far side, reached the long way:
  // turn the bottom ring, then the left ring, then the key ring.
  34: {name: 'Strongroom', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), X = b.ring(0, 0, {r: .9, c: C.purple, closed: true}), dx = Dd(.9, 1);
    const Lk = b.ring(dx, 0, {c: C.blue, gap: g(o, 0)}), W = b.ring(-dx, 0, {c: C.cyan, gap: g(o, 1)}), Sb = b.ring(0, -dx, {c: C.green, gap: g(o, 2)});
    b.arm(X, Lk).arm(X, W).arm(W, Sb).pin(Sb, o.ps ?? 270);
    const K = nb(b, W, o.ka ?? 120, {r: .75, c: C.yellow, gap: g(o, 3)}); b.arm(K, W).lock(Lk, K);
    const T = nb(b, Lk, 90, {r: 1, c: C.red, gap: g(o, 4)}), l1 = nb(b, Lk, 330, {r: .6, c: C.pink, gap: g(o, 5)}); b.arm(T, Lk).arm(l1, Lk);
    const s1 = nb(b, Sb, 210, {r: .55, c: C.pink, gap: g(o, 6)}), s2 = nb(b, Sb, 330, {r: .55, c: C.yellow, gap: g(o, 7)}); b.arm(s1, Sb).arm(s2, Sb);
    const k1 = nb(b, K, 150, {r: .45, c: C.cyan, gap: g(o, 8)}); b.arm(k1, K);
    const all = [X, Lk, W, Sb, K, T, l1, s1, s2, k1];
    return {b, trap: T, order: pick(o, all, [s1, X, k1, K, s2, W, l1, Sb, Lk, T])};
  }},
  // M3 + B4 + T5 hard: the gate ring in the middle holds two crossed bars. One bar is hooked by a ring (a knot), so
  // only the bomb clears it; the other slides out into the bottom ring. Then the gate turns to open one side at a time.
  35: {name: 'Crossgate', make(o = {}) {
    const b = new Lv(), G = b.ring(0, 0, {r: 1.1, c: C.blue, gaps: [45, 135, 225, 315], gw: 40});
    const A = b.bar([[-2.3, -2.3], [2.3, 2.3]], {c: C.purple}), Bb = b.bar([[-2.55, 2.55], [o.be ?? 1.5, -(o.be ?? 1.5)]], {c: C.orange});
    b.pinBar(A, .2, 1).pinBar(Bb, o.bp ?? .32, 1);
    const hA = b.ring(-2.3 - .65, -2.3 + .65, {r: .6, c: C.cyan, gap: g(o, 0)}); b.hookBar(hA, A, [-2.0, -2.0]);
    const M = b.ring(2.65 + (o.mx ?? 0), .95, {r: .9, c: C.orange, gap: g(o, 1)}); b.pin(M, o.pm ?? 315).bomb(M, o.ba ?? 30);
    const Sg = b.ring(2.6, -2.6, {r: .9, c: C.green, gap: g(o, 2) ?? 45}); b.pin(Sg, o.ps ?? 315);
    const Nw = b.ring(-2.25, 2.25, {r: .9, c: C.cyan, gap: 315}); b.pin(Nw, 135);
    const W1 = nb(b, G, 180, {r: .8, c: C.pink, gap: g(o, 3)}), W2 = nb(b, G, 90, {r: .8, c: C.yellow, gap: g(o, 4)}), T = nb(b, G, 270, {r: .9, c: C.red, gap: g(o, 5)});
    b.arm(W1, G).arm(W2, G).arm(T, G);
    const w1 = nb(b, W1, 150, {r: .5, c: C.yellow, gap: g(o, 6)}), w2 = nb(b, W2, 45, {r: .5, c: C.pink, gap: g(o, 7)}); b.arm(w1, W1).arm(w2, W2);
    const Q = b.ring(2.65 + (o.mx ?? 0), -.85, {r: .5, c: C.purple, gap: g(o, 8)}); b.arm(Q, Sg);
    const hk = nb(b, hA, 225, {r: .45, c: C.pink, gap: g(o, 9)}); b.arm(hk, hA);
    const nk = nb(b, Nw, 100, {r: .45, c: C.green, gap: g(o, 10)}), sk = nb(b, Sg, 315, {r: .45, c: C.yellow, gap: g(o, 11)}), mk = nb(b, M, o.mk ?? 70, {r: .45, c: C.cyan, gap: g(o, 12)});
    b.arm(nk, Nw).arm(sk, Sg).arm(mk, M);
    const all = [G, hA, M, Sg, W1, W2, T, w1, w2, Nw, Q, hk, A, Bb, nk, sk, mk];
    return {b, trap: T, order: pick(o, all, [mk, M, A, Q, hk, hA, sk, Sg, Bb, w1, W1, nk, Nw, w2, W2, G, T])};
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
