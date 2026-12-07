// v8 levels 16-20 (puzzle table rows 16-20). Same shape as l1115.mjs.
import {Lv, C, pol} from '../lib.mjs';
import {nb} from './l610.mjs';
const S = 0.35, Dd = (a, b) => a + b + S;
const g = (o, i) => (o.g && o.g[i] !== undefined ? o.g[i] : undefined);
export const L = {
  // T6 closed ring: the closed ring in the middle hangs on 4 rings by its own 4 arms. Every side must turn before it leaves,
  // and its jar comes early, so the player must open the 4 sides without letting the outer kids go too soon.
  16: {name: 'Cross', make(o = {}) {
    const b = new Lv(), Cc = b.ring(0, 0, {r: .9, c: C.purple, closed: true}), cols = [C.cyan, C.blue, C.green, C.pink], kc = [C.yellow, C.orange, C.yellow, C.orange];
    const A = [], K = [];
    for (let k = 0; k < 4; k++) { const a = 90 * k + 90; A.push(nb(b, Cc, a, {r: .85, c: cols[k], gap: g(o, k)})); b.arm(Cc, A[k]); }
    for (let k = 0; k < 4; k++) for (const sg of [1, -1]) { const a = 90 * k + 90 + sg * (o.ka ?? 42), q = nb(b, A[k], a, {r: .5, c: sg > 0 ? kc[k] : kc[(k + 1) % 4], gap: g(o, K.length + 4)}); b.arm(q, A[k]); K.push(q); }
    if (o.pins) A.forEach((q, k) => b.pin(q, 90 * k + 90 + 180 + o.pins));
    return {b, trap: Cc, order: o.ord ? o.ord.map(i => [...A, ...K, Cc][i]) : [K[0], K[2], Cc, K[4], K[1], K[6], A[0], K[3], K[5], A[1], K[7], A[2], A[3]]};
  }},
  // L1 lock tutorial: the blue ring in the middle is locked and holds everything. Its key sits on the yellow ring on top.
  17: {name: 'Keyhole', make(o = {}) {
    const b = new Lv(), Lk = b.ring(0, 0, {r: 1.05, c: C.blue, gap: g(o, 0)}), K = nb(b, Lk, 90, {r: .8, c: C.yellow, gap: g(o, 1)});
    b.arm(Lk, K).lock(Lk, K);
    const k1 = nb(b, K, o.kk ?? 90, {r: .5, c: C.pink, gap: g(o, 2)}); b.arm(k1, K);
    const angs = [165, 15, 235, 305], cols = [C.green, C.cyan, C.orange, C.purple], R = angs.map((a, k) => { const q = nb(b, Lk, a, {r: .7, c: cols[k], gap: g(o, k + 3)}); b.arm(q, Lk); return q; });
    const KS = o.kids === 0 ? [] : R.map((q, k) => { if (k < 2 && !o.all) return null; const z = nb(b, q, angs[k], {r: .45, c: [C.yellow, C.pink, C.yellow, C.pink][k], gap: g(o, k + 7)}); b.arm(z, q); return z; });
    return {b, trap: Lk, tut: K, order: [k1, K, ...KS.slice(0, 2).filter(x => x !== null), R[0], R[1], ...KS.slice(2), R[2], R[3], Lk]};
  }},
  // B4 crossed bars: two bars on the diagonals of a square of rings. The long bar blocks the short one, so it must leave
  // first, and it can only leave through the bottom-left ring once that ring turns its gap to meet it.
  19: {name: 'Crossbars', make(o = {}) {
    const b = new Lv(), s = 1.5, A = b.ring(-s, s, {r: .9, c: C.cyan}), B = b.ring(s, s, {r: .9, c: C.blue}), Cr = b.ring(-s, -s, {r: .9, c: C.green, gap: g(o, 0)}), Dr = b.ring(s, -s, {r: .9, c: C.pink, gap: g(o, 1)});
    const V = b.poke(B, 225, {len: o.vl ?? 2.05, t: .55, c: C.orange}), H = b.poke(A, 315, {len: o.hl ?? .98, t: .3, c: C.purple});
    b.arm(A, Cr).arm(Dr, B).arm(A, B);
    const T = b.ring(0, -s - (o.ty ?? 1.7), {r: 1, c: C.red, gap: g(o, 2)}); b.arm(T, Cr).arm(T, Dr);
    const b1 = nb(b, B, 45, {r: .55, c: C.purple, gap: g(o, 4)}), c1 = nb(b, Cr, 180, {r: .55, c: C.yellow, gap: g(o, 5)});
    b.arm(b1, B).arm(c1, Cr);
    if (o.lite) return {b, trap: T, order: [b1, V, c1, H, B, A, Cr, Dr, T]};
    const a1 = nb(b, A, 135, {r: .55, c: C.yellow, gap: g(o, 3)}), d1 = nb(b, Dr, 0, {r: .55, c: C.orange, gap: g(o, 6)}); b.arm(a1, A).arm(d1, Dr);
    return {b, trap: T, order: [b1, V, c1, H, a1, d1, B, A, Cr, Dr, T]};
  }},
  // L2 key on a bar: the bar runs through the lock, so the key holder is the bar. It only slides out to the right, through
  // the right ring, and that ring must turn its gap to face the bar first.
  18: {name: 'Bolt', make(o = {}) {
    const b = new Lv(), Lk = b.ring(0, 0, {r: 1.05, c: C.blue, gaps: [0, 180]}), dx = Dd(1.05, .85) + .3;
    const W = b.ring(-dx, 0, {r: .85, c: C.cyan, gap: 0}), E = b.ring(dx, 0, {r: .85, c: C.purple, gap: g(o, 0) ?? 90});
    const h = b.bar([[-dx - .55, 0], [dx - 1.2, 0]], {c: C.orange}); b.pinAt(o.ph ?? -1.55, 0, 90);
    b.lock(Lk, h).pin(W, o.pw ?? 180);
    const T = nb(b, Lk, 90, {r: 1, c: C.red, gap: g(o, 1)}), a = nb(b, Lk, 235, {r: .7, c: C.green, gap: g(o, 2)}), c2 = nb(b, Lk, 305, {r: .7, c: C.pink, gap: g(o, 3)});
    b.arm(T, Lk).arm(a, Lk).arm(c2, Lk).arm(W, a).arm(c2, E);
    const e1 = nb(b, E, 320, {r: .55, c: C.yellow, gap: g(o, 4)}), e2 = nb(b, E, 40, {r: .55, c: C.green, gap: g(o, 5)}); b.arm(e1, E).arm(e2, E);
    const t1 = nb(b, T, 150, {r: .5, c: C.yellow, gap: g(o, 6)}), t2 = nb(b, T, 30, {r: .5, c: C.pink, gap: g(o, 7)}); b.arm(t1, T).arm(t2, T);
    if (o.pe !== undefined) b.pin(E, o.pe);
    return {b, trap: T, order: o.ord ? o.ord.map(i => [e1, h, e2, E, c2, W, a, t1, t2, Lk, T][i]) : [e1, h, t1, e2, E, c2, W, a, t2, Lk, T]};
  }},
  // L1 + M1 hard: the key ring is stuck in a knot on top. Turn the bomb ring the right way to break the knot, free the key,
  // then open the lock that holds the rings below. The big red ring at the bottom comes last.
  20: {name: 'Vault', make(o = {}) {
    const b = new Lv(), Lk = b.ring(0, 0, {r: 1.05, c: C.blue, gap: g(o, 0)}), dk = Dd(1.05, .75), ch = Dd(.75, .75), th = 2 * Math.asin(ch / 2 / dk) * 180 / Math.PI;
    const [kx, ky] = pol(dk, 90 + th / 2, {x: 0, y: 0}), [k2x, k2y] = pol(dk, 90 - th / 2, {x: 0, y: 0});
    const K = b.ring(kx, ky, {r: .75, c: C.yellow, gap: g(o, 1) ?? 150}), K2 = b.ring(k2x, k2y, {r: .75, c: C.purple, gap: g(o, 2) ?? 120});
    b.arm(K, K2).arm(K2, K).arm(Lk, K).lock(Lk, K);
    const M = nb(b, K2, o.ma ?? -15, {r: .9, c: C.orange, gap: g(o, 3)}); b.pin(M, o.pm ?? 230).bomb(M, o.ba ?? 100);
    const D = nb(b, M, o.da ?? 300, {r: .6, c: C.cyan, gap: g(o, 4)}); b.pin(D, o.da ?? 300);
    const a = nb(b, Lk, 205, {r: .8, c: C.green, gap: g(o, 5)}), c2 = nb(b, Lk, 335, {r: .8, c: C.pink, gap: g(o, 6)}), T = nb(b, Lk, 270, {r: .95, c: C.red, gap: g(o, 7)});
    b.arm(a, Lk).arm(c2, Lk).arm(T, Lk);
    const ka = nb(b, a, 205, {r: .5, c: C.cyan, gap: g(o, 8)}), kc = nb(b, c2, 335, {r: .5, c: C.yellow, gap: g(o, 9)}); b.arm(ka, a).arm(kc, c2);
    const tk = o.tk === 0 ? [] : [nb(b, T, 215, {r: .45, c: C.yellow, gap: g(o, 10)}), nb(b, T, 325, {r: .45, c: C.purple, gap: g(o, 11)})]; tk.forEach(q => b.arm(q, T));
    return {b, trap: T, order: tk.length ? [M, K2, ka, D, K, tk[0], a, kc, c2, tk[1], Lk, T] : [M, K2, D, K, ka, a, kc, c2, Lk, T]};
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
