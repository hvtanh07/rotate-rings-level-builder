// v8 levels 26-30 (puzzle table rows 26-30). Same shape as l1115.mjs.
import {Lv, C, pol} from '../lib.mjs';
import {nb} from './l610.mjs';
const S = 0.35, Dd = (a, b) => a + b + S;
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
const pick = (o, all, def) => o.ord ? o.ord.map(i => all[i]) : def;
export const L = {
  // G2 gear chain: three gears in a V. The middle one turns the other way, the two outer ones turn the same way,
  // so one turn moves three gaps at once.
  28: {name: 'Trio', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), B = b.ring(0, 0, {c: C.purple, gap: g(o, 0)});
    const [ax, ay] = pol(d, 150, {x: 0, y: 0}), [cx, cy] = pol(d, 30, {x: 0, y: 0});
    const A = b.ring(ax, ay, {c: C.orange, gap: g(o, 1)}), Cg = b.ring(cx, cy, {c: C.orange, gap: g(o, 2)});
    b.gear(A, B).gear(B, Cg).pin(A, o.pa ?? 90).pin(B, o.pb ?? 270).pin(Cg, o.pc ?? 90);
    const H = [[A, 150, C.cyan], [A, 220, C.pink], [Cg, 30, C.pink], [Cg, 320, C.cyan], [B, 235, C.green], [B, 305, C.yellow]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .6, c, gap: g(o, k + 3)}); b.arm(q, h); return q; });
    const T = b.ring(0, (o.ty ?? 2.15), {r: .8, c: C.red, gap: g(o, 9)}); b.arm(T, A).arm(T, Cg);
    const all = [A, B, Cg, ...H, T];
    return {b, trap: T, order: pick(o, all, [H[0], H[2], H[4], H[1], H[3], H[5], A, B, Cg, T])};
  }},
  // M3 + G1: the bomb rides the left gear. The bar on the left is hooked by two rings (a knot), so only the bomb clears it.
  // On the way the bomb passes a small ring on the gear: free that ring first, or the bomb goes off on it.
  27: {name: 'Blast gear', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), bx = -1.6, G1 = b.ring(bx + (o.gx ?? 1.3), 0, {c: C.orange, gap: g(o, 0) ?? 90}), G2 = b.ring(bx + (o.gx ?? 1.3) + d, 0, {c: C.green, gap: g(o, 1)});
    b.gear(G1, G2).pin(G2, o.p2 ?? 0).pin(G1, o.p1 ?? 320).bomb(G1, o.ba ?? 30);
    const h = b.bar([[bx, -1.5], [bx, 1.5]], {c: C.purple}); b.pinBar(h, o.hp ?? .12, 1);
    const k1 = b.ring(bx - 1.25, .95, {r: .65, c: C.cyan, gap: g(o, 2)}), k2 = b.ring(bx - 1.25, -.95, {r: .65, c: C.pink, gap: g(o, 3)});
    b.hookBar(k1, h, [bx, .95]).hookBar(k2, h, [bx, -.95]);
    const u = nb(b, G2, o.ua ?? 240, {r: .55, c: C.yellow, gap: g(o, 4)}); b.arm(u, G2);
    const v = nb(b, G2, 300, {r: .6, c: C.blue, gap: g(o, 5)}), w = nb(b, G2, 60, {r: .6, c: C.pink, gap: g(o, 6)}); b.arm(v, G2).arm(w, G2);
    const k3 = nb(b, k1, 150, {r: .45, c: C.yellow, gap: g(o, 7)}), k4 = nb(b, k2, 210, {r: .45, c: C.blue, gap: g(o, 8)}); b.arm(k3, k1).arm(k4, k2);
    const all = [G1, G2, h, k1, k2, u, v, w, k3, k4];
    return {b, trap: u, order: pick(o, all, [u, w, G1, h, k3, k1, k4, k2, v, G2])};
  }},
  // T3 + G1: the big ring at the bottom hangs on both gears and its jar comes late. Let it go too soon and it parks
  // in the gears' gaps, so neither gear can turn again.
  29: {name: 'Cradle', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), A = b.ring(-d / 2, 0, {c: C.cyan, gap: g(o, 0)}), B = b.ring(d / 2, 0, {c: C.purple, gap: g(o, 1)});
    b.gear(A, B).pin(A, o.pa ?? 90).pin(B, o.pb ?? 90);
    const T = b.ring(0, -Math.sqrt(Dd(1, 1.1) ** 2 - (d / 2) ** 2), {r: 1.1, c: C.red, gap: g(o, 2)}); b.arm(T, A).arm(T, B);
    const H = [[A, 150, C.yellow], [A, 200, C.green], [B, 30, C.green], [B, 340, C.yellow]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .6, c, gap: g(o, k + 3)}); b.arm(q, h); return q; });
    const top = b.ring(0, Math.sqrt(Dd(1, .7) ** 2 - (d / 2) ** 2), {r: .7, c: C.orange, gap: g(o, 9)}); b.arm(top, A).arm(top, B);
    const Hk = [[H[0], 150, C.pink], [H[3], 340, C.blue]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .45, c, gap: g(o, k + 7)}); b.arm(q, h); return q; });
    const all = [A, B, T, ...H, top, ...Hk];
    return {b, trap: T, order: pick(o, all, [Hk[0], H[0], H[2], top, H[1], Hk[1], H[3], A, B, T])};
  }},
  // T5 gear gate: two gears stacked in the middle are the gate between the left and right wings. A turn that opens
  // one side closes the other, so the player alternates sides in the order of the jars.
  26: {name: 'Gate gears', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), U = b.ring(0, d / 2, {c: C.orange, gap: g(o, 0)}), D = b.ring(0, -d / 2, {c: C.green, gap: g(o, 1)});
    b.gear(U, D).pin(U, o.pu ?? 90).pin(D, o.pd ?? 270);
    const W = [[U, 160, C.blue, 1], [U, 20, C.pink, 1], [D, 200, C.pink, 1], [D, 340, C.blue, 1]].map(([h, a, c], k) => { const q = nb(b, h, a, {r: .8, c, gap: g(o, k + 2)}); b.arm(q, h); return q; });
    const K = W.map((w, k) => { const a = [160, 20, 200, 340][k]; const q = nb(b, w, a + (k % 2 ? -30 : 30), {r: .5, c: [C.yellow, C.cyan, C.cyan, C.yellow][k], gap: g(o, k + 6)}); b.arm(q, w); return q; });
    const all = [U, D, ...W, ...K];
    return {b, trap: W[3], order: pick(o, all, [K[0], K[1], W[0], K[3], W[1], K[2], W[2], U, D, W[3]])};
  }},
  // L1 + L2 + G1 hard: two locks in a chain. The gears free the key of the left lock; the left lock then lets the gate
  // ring below it turn, so the bar (the key of the right lock) can slide out into it.
  30: {name: 'Two vaults', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), LA = b.ring(-2.2, 1.2, {c: C.blue, gap: g(o, 0)}), E = b.ring(-2.2, 1.2 - d, {c: C.cyan, gap: g(o, 1) ?? 0});
    const LB = b.ring(2.2, 1.2 - d, {c: C.blue, gap: 180}), G1 = b.ring(-2.2 + d, 1.2 + (o.gy ?? .2), {c: C.orange, gap: g(o, 2)});
    const [g2x, g2y] = pol(d, o.g2 ?? 0, {x: -2.2 + d, y: 1.2 + (o.gy ?? .2)}), G2 = b.ring(g2x, g2y, {c: C.green, gap: g(o, 3)});
    b.gear(G1, G2).pin(G1, o.p1 ?? 90).pin(G2, o.p2 ?? 0);
    const y = 1.2 - d, h = b.bar([[2.2 + .6, y], [-2.2 + 1.3, y]], {c: C.orange}); b.pinAt(o.ph ?? 1.0, y, 90);
    const KA = nb(b, G2, o.ka ?? 60, {r: .75, c: C.yellow, gap: g(o, 4)}); b.arm(KA, G2);
    b.lock(LA, KA).lock(LB, h).arm(E, LA);
    const la1 = nb(b, LA, 150, {r: .6, c: C.pink, gap: g(o, 5)}); b.arm(la1, LA);
    const T = nb(b, LB, 270, {r: .9, c: C.red, gap: g(o, 6)}), lb1 = nb(b, LB, 330 + 10, {r: .55, c: C.purple, gap: g(o, 7)}); b.arm(T, LB).arm(lb1, LB);
    const g1 = nb(b, G1, 90, {r: .55, c: C.pink, gap: g(o, 8)}), e1 = nb(b, E, 225, {r: .55, c: C.purple, gap: g(o, 9)}); b.arm(g1, G1).arm(e1, E);
    const k1 = nb(b, KA, 60, {r: .45, c: C.cyan, gap: g(o, 10)}); b.arm(k1, KA);
    const m1 = nb(b, la1, 150, {r: .45, c: C.yellow, gap: g(o, 11)}), m2 = nb(b, lb1, 20, {r: .45, c: C.cyan, gap: g(o, 12)}); b.arm(m1, la1).arm(m2, lb1);
    const all = [LA, E, LB, G1, G2, h, KA, la1, T, lb1, g1, e1, k1, m1, m2];
    return {b, trap: T, order: pick(o, all, [g1, k1, KA, m1, la1, e1, E, h, LA, G1, G2, m2, lb1, LB, T])};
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
