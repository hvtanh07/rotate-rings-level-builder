// v8 levels 36-40 (puzzle table rows 36-40). Same shape as l1115.mjs.
import {Lv, C, pol} from '../lib.mjs';
import {nb} from './l610.mjs';
const S = 0.35, Dd = (a, b) => a + b + S;
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
const pick = (o, all, def) => o.ord ? o.ord.map(i => all[i]) : def;
export const L = {
  // L2 + T3: the key is the short bar between the two top rings. It can slide out to the left or to the right, but each
  // way needs that ring to turn its gap to the bar, and the right ring's jar comes late.
  37: {name: 'Latch', make(o = {}) {
    const b = new Lv(), Lk = b.ring(0, -.6, {r: 1.05, c: C.blue, gap: g(o, 0)});
    const [wx, wy] = pol(Dd(1.05, .9), 140, {x: 0, y: -.6}), [ex, ey] = pol(Dd(1.05, .9), 40, {x: 0, y: -.6});
    const Wl = b.ring(wx, wy, {r: .9, c: C.cyan, gap: g(o, 1) ?? 90}), E = b.ring(ex, ey, {r: .9, c: C.purple, gap: g(o, 2) ?? 90});
    const h = b.bar([[-.62, wy], [.62, wy]], {c: C.orange}); b.pinAt(0, wy, 90);
    b.lock(Lk, h).arm(Lk, Wl).arm(Lk, E).pin(Wl, o.pw ?? 135).pin(E, o.pe ?? 45);
    const T = nb(b, Lk, 270, {r: .9, c: C.red, gap: g(o, 3)}), a = nb(b, Lk, 205, {r: .65, c: C.green, gap: g(o, 4)}), c2 = nb(b, Lk, 335, {r: .65, c: C.pink, gap: g(o, 5)}); b.arm(T, Lk).arm(a, Lk).arm(c2, Lk);
    const w1 = nb(b, Wl, 150, {r: .5, c: C.yellow, gap: g(o, 6)}), e1 = nb(b, E, 30, {r: .5, c: C.green, gap: g(o, 7)}), w2 = nb(b, Wl, 85, {r: .5, c: C.pink, gap: g(o, 8)}); b.arm(w1, Wl).arm(e1, E).arm(w2, Wl);
    const ka = nb(b, a, 205, {r: .45, c: C.yellow, gap: g(o, 9)}); b.arm(ka, a);
    const all = [Lk, Wl, E, T, a, c2, w1, e1, w2, ka, h];
    return {b, trap: E, order: pick(o, all, [w1, w2, h, ka, a, c2, Wl, e1, Lk, E, T])};
  }},
  // G2 gear loop: four gears in a square turn as one. One gear also hooks a ring outside, which locks the whole loop
  // until that ring turns. Then pick the order to free the eight rings around.
  39: {name: 'Gear loop', make(o = {}) {
    const b = new Lv(), h = Dd(1, 1) / 2, Gs = [[-h, h], [h, h], [h, -h], [-h, -h]].map(([x, y], k) => b.ring(x, y, {c: [C.orange, C.green, C.orange, C.green][k], gap: g(o, k)}));
    b.gear(Gs[0], Gs[1]).gear(Gs[1], Gs[2]).gear(Gs[2], Gs[3]).gear(Gs[3], Gs[0]);
    Gs.forEach((q, k) => b.pin(q, (o.pp ?? 0) + 45 + 90 * k + 180));
    const angs = [[100, 170], [], [280, 350], [190, 260]], cols = [C.blue, C.pink, C.yellow, C.cyan];
    const H = []; Gs.forEach((q, k) => angs[k].forEach((a, j) => { const r = nb(b, q, a, {r: .6, c: cols[(k + j) % 4], gap: g(o, 4 + H.length)}); b.arm(r, q); H.push(r); }));
    const Z = nb(b, Gs[o.zg ?? 1], 45, {r: .7, c: C.red, gap: g(o, 12)}); b.arm(Gs[o.zg ?? 1], Z).pin(Z, 45);
    const all = [...Gs, ...H, Z];
    return {b, trap: Z, order: pick(o, all, [Z, H[0], H[3], H[4], H[1], H[2], H[5], ...Gs])};
  }},
  // T2 + M2: the middle ring carries a bomb and a short arm. One way the bomb reaches the knot on the left; the other
  // way the arm runs into the pin on the right. Which way is short depends on where both start.
  38: {name: 'Trigger', make(o = {}) {
    const b = new Lv(), M = b.ring(0, 0, {c: C.orange, gap: g(o, 0)}), X = nb(b, M, 180, {c: C.purple, closed: true}), P = nb(b, M, 0, {r: .8, c: C.cyan, gap: g(o, 1)});
    b.bomb(M, o.ba ?? 120).stub(M, o.sa ?? 60, o.sl ?? .55).pin(X, 180).pin(P, 180).pin(M, o.pm ?? 270);
    const H = [[X, 100, C.yellow], [X, 260, C.pink], [P, 60, C.pink], [P, 300, C.yellow], [M, 250, C.green]].map(([q, a, c], k) => { const r = nb(b, q, a, {r: .6, c, gap: g(o, k + 2)}); b.arm(r, q); return r; });
    const T = nb(b, M, 90, {r: .8, c: C.red, gap: g(o, 7)}); b.arm(T, M);
    const k1 = nb(b, H[4], 250, {r: .45, c: C.blue, gap: g(o, 8)}); b.arm(k1, H[4]);
    const all = [M, X, P, ...H, T, k1];
    return {b, trap: T, order: pick(o, all, [M, X, H[0], H[1], k1, H[4], H[2], P, H[3], T])};
  }},
  // T4 + L1: a hub with six petals, one of them a locked ring. Find the hub angle that lets go of the key petal first,
  // so the lock opens before its petal is needed.
  36: {name: 'Lotus', make(o = {}) {
    const b = new Lv(), base = g(o, 0) ?? 60, H = b.ring(0, 0, {r: 1, c: C.yellow, gaps: [base, base + 120, base + 240]});
    const cols = [C.blue, C.pink, C.green, C.cyan, C.orange, C.purple], P = [];
    for (let k = 0; k < 6; k++) { const a = 90 + 60 * k; P.push(nb(b, H, a, {r: .6, c: cols[k], gap: g(o, k + 1)})); b.arm(P[k], H); }
    const lk = o.lk ?? 3, ky = o.ky ?? 0; b.lock(P[lk], P[ky]);
    const K = []; P.forEach((p, k) => { if (k === ky) return; const q = nb(b, p, 90 + 60 * k, {r: .45, c: [C.purple, C.cyan, C.yellow, C.pink, C.blue, C.green][k], gap: g(o, k + 7)}); b.arm(q, p); K.push(q); });
    const all = [H, ...P, ...K];
    return {b, trap: H, order: pick(o, all, [P[ky], ...K, ...P.filter((_, k) => k !== ky), H])};
  }},
  // Final: a gear gate in the middle. Left wing: a lock whose key is a bar; the bar slides up only once the top ring
  // turns its gap down, and that ring hangs on the gate. Right wing: a knot only the bomb clears; turned the wrong way
  // the bomb hits the gate. The big red ring hangs under the gate and comes last.
  40: {name: 'Finale', make(o = {}) {
    const b = new Lv(), d = Dd(1, 1), U = b.ring(0, d / 2, {c: C.orange, gap: g(o, 0)}), D = b.ring(0, -d / 2, {c: C.green, gap: g(o, 1)});
    b.gear(U, D).pin(U, o.pu ?? 20).pin(D, o.pd ?? 200);
    const LA = b.ring(-2.25, d / 2, {r: .9, c: C.blue, gaps: [90, 270], gw: 40}); b.arm(LA, U);
    const hb = b.bar([[-2.25, d / 2 - .55], [-2.25, d / 2 + .75]], {c: C.orange}); b.pinAt(-2.25, d / 2 + (o.py ?? .05), 0).lock(LA, hb);
    const Ab = b.ring(-2.25, d / 2 + .9 + .35 + .6, {r: .6, c: C.cyan, gap: g(o, 2) ?? 0}); b.arm(Ab, U);
    const la = nb(b, LA, 210, {r: .5, c: C.pink, gap: g(o, 3)}); b.arm(la, LA);
    const B = b.ring(2.25, -d / 2, {r: .9, c: C.orange, gap: g(o, 4)}); b.arm(B, D).bomb(B, o.ba ?? 0);
    const X = nb(b, B, 90, {r: .8, c: C.purple, closed: true}); b.pin(X, o.xp ?? 0);
    const x1 = nb(b, X, o.x1 ?? 30, {r: .5, c: C.yellow, gap: g(o, 5)}); b.arm(x1, X);
    const b1 = nb(b, B, 300, {r: .5, c: C.cyan, gap: g(o, 6)}); b.arm(b1, B);
    const T = nb(b, D, 270, {r: 1, c: C.red, gap: g(o, 7)}); b.arm(T, D);
    const u1 = nb(b, U, 90, {r: .6, c: C.pink, gap: g(o, 8)}), t1 = nb(b, T, 210, {r: .5, c: C.yellow, gap: g(o, 9)}); b.arm(u1, U).arm(t1, T);
    const ak = nb(b, Ab, 150, {r: .4, c: C.yellow, gap: g(o, 10)}), lk2 = nb(b, la, 210, {r: .4, c: C.cyan, gap: g(o, 11)}), bk = nb(b, b1, 300, {r: .4, c: C.pink, gap: g(o, 12)}), t2 = nb(b, T, 330, {r: .5, c: C.purple, gap: g(o, 13)});
    b.arm(ak, Ab).arm(lk2, la).arm(bk, b1).arm(t2, T);
    const all = [U, D, LA, Ab, la, B, X, x1, b1, T, u1, t1, hb, ak, lk2, bk, t2];
    return {b, trap: T, order: pick(o, all, [u1, ak, Ab, hb, lk2, la, B, X, x1, bk, b1, LA, U, D, t1, t2, T])};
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
