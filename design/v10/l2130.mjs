// v10 levels 21-30 on the lattice (gears from 22). Big rings only where they carry the challenge.
import {G, C} from './lat.mjs';
export const L = {
  // B4 + T6: two bars in each other's way inside a ring of six; the closed ring below hangs on both bottom rings
  // and two more by its own arms, so it leaves last. The diagonal bar needs the bottom-left ring gone first.
  23: {name: 'Cage', params: {xt: [.63, .65, .67], yt: [.6, .62, .64], ya: [248, 250, 252]}, make(o = {}) { const b = new G();
    const E = b.at(2, 0, C.cyan), NE = b.at(1, -1, C.blue), NW = b.at(-1, -1, C.green), W = b.at(-2, 0, C.pink), SW = b.at(-1, 1, C.yellow), SE = b.at(1, 1, C.purple);
    const Cc = b.at(0, 2, C.red, {closed: true}), b1 = b.at(-1, 3, C.orange), b2 = b.at(1, 3, C.blue);
    b.link(Cc, SW).link(Cc, SE).link(Cc, b1).link(Cc, b2).link(E, SE).link(NW, NE).link(W, NW);
    const n = b.at(0, -2, C.orange), e1 = b.at(3, -1, C.yellow), w1 = b.at(-3, 1, C.cyan); b.link(n, NW).link(n, NE).link(e1, E).link(w1, W);
    if (o.bt !== 0) { const t1 = b.at(-2, 4, C.green), t2 = b.at(2, 4, C.pink); b.link(t1, b1).link(t2, b2); }
    b.poke(W, 0, {in: .75, len: 1.25, t: o.xt ?? .65, c: C.orange}); b.poke(NE, o.ya ?? 250, {in: .75, len: 1.4, t: o.yt ?? .62, c: C.purple}); return b; }},
  // G1 gear tutorial: the big gear and the small gear turn together, opposite ways. The small gear is held by a hook
  // of its own (on the left ring), so neither gear moves until that ring lets go. Then find the angle that frees both sides.
  22: {name: 'Gears', make(o = {}) { const b = new G(), A = b.at(-1, 1, C.yellow), B = b.bigAt(1, 0, C.orange);
    b.gear(A, B); const x = b.at(-3, 1, C.pink); b.link(A, x);
    const t = b.at(-2, 0, C.cyan), d = b.at(0, 2, C.blue); b.link(t, A).link(d, A);
    const b1 = b.at(1, -1, C.green), b2 = b.at(3, 1, C.purple); b.link(b1, B).link(b2, B); return b; }},
  // J + L1: the top ring's freed arm jams into a side ring (clear the sides bottom-up first), and the left base ring
  // is locked: its key is the pink ring on the right side, reached only after the right base ring turns.
  21: {name: 'Jammed lock', make(o = {}) { const b = new G(), A = b.at(-1, 1, C.red), B = b.at(1, 1, C.blue);
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.orange);
    b.link(T, A).link(A, B).link(DL, A).link(DR, B);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan), Lf = b.at(-2, 0, C.orange), Rt = b.at(2, 0, C.purple);
    b.link(tl, T).link(tr, T); const tt = b.at(0, -2, C.green); b.link(tt, tl).link(tt, tr);
    const l1 = b.at(-3, 1, C.cyan), r1 = b.at(3, 1, C.pink); b.link(Lf, l1).link(Rt, r1).link(l1, DL).link(r1, DR); b.lock(A, r1);
    if (o.dd !== 0) { const d1 = b.at(-3, 3, C.purple), d2 = b.at(3, 3, C.yellow); b.link(d1, DL).link(d2, DR); } return b; }},
  // M2 + B2: the bar out of the left wing is blocked by the far red ring, and that ring is a knot (closed, hooked).
  // Only the bomb below can clear it: one nudge toward the knot, the other way it blows up the bottom ring it needs.
  24: {name: 'Blast gate', params: {pt: [.4, .5], ln: [1.5, 1.65], ba: [175, 180, 185]}, make(o = {}) { const b = new G(), g = b.at(0, 0, C.yellow);
    const l = b.at(-2, 0, C.blue), r = b.at(2, 0, C.red); b.link(g, l).link(g, r);
    const l1 = b.at(-1, -1, C.green), l2 = b.at(-1, 1, C.pink), r1 = b.at(1, -1, C.orange), r2 = b.at(1, 1, C.green);
    b.link(l1, l).link(l2, l).link(r1, r).link(r2, r);
    const t = b.at(0, -2, C.cyan), u = b.at(0, 2, C.purple); b.link(t, l1).link(t, r1).link(u, l2).link(u, r2);
    const k = b.at(-3, -1, C.yellow), fl = b.at(-5, -1, C.cyan), f = b.at(-6, 0, C.red, {closed: true}); b.link(l1, k).link(fl, k).link(fl, f);
    const M = b.at(-5, 1, C.orange, {closed: true}), m = b.at(-4, 2, C.green), w = b.at(-6, 2, C.pink); b.link(m, M).link(w, m); if (o.ba !== -1) b.bomb(M, o.ba ?? 180);
    b.poke(l, 180, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .5, c: C.orange}); return b; }},
  // G2 + L2 + M1 hard: three gears in a row, each meshed only with the next, turn as one (the middle one the other way).
  // The bar in the left gear is the key of the locked ring below and holds the whole train still until it slides out
  // past the far red ring. On top, a knot (closed ring hooked by two rings) that only the bomb ring above can break.
  25: {name: 'Gear lock', params: {pt: [.4, .5], ln: [1.5, 1.65], fg: [60, 90, 150, 180], ba: [265, 270, 275]}, make(o = {}) { const b = new G();
    const A = b.at(-2, 0, C.yellow), B = b.at(0, 0, C.orange), Cg = b.at(2, 0, C.yellow); b.gear(A, B).gear(B, Cg);
    const Lk = b.at(-1, 1, C.blue); b.link(Lk, B); const l1 = b.at(-2, 2, C.pink), l2 = b.at(0, 2, C.cyan); b.link(l1, Lk).link(l2, Lk);
    const a1 = b.at(-3, 1, C.green); b.link(a1, A);
    const c1 = b.at(1, -1, C.green), c2 = b.at(3, -1, C.purple), c3 = b.at(3, 1, C.red); b.link(c1, Cg).link(c2, Cg).link(c3, Cg);
    const t = b.at(-1, -1, C.pink); b.link(t, B);
    const k = b.at(-2, -2, C.cyan), fl = b.at(-3, -3, C.purple), f = b.at(-4, -2, C.red); b.link(fl, k).link(f, fl); b.R[f].gap = o.fg ?? 150;
    const h = b.poke(A, 120, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .5, c: C.orange}); b.lock(Lk, h);
    const K = b.at(0, -2, C.purple, {closed: true}); b.link(t, K).link(c1, K);
    const M = b.at(1, -3, C.orange, {closed: true}), z = b.at(2, -2, C.cyan), m = b.at(-1, -3, C.green); b.link(z, c2).link(m, M); if (o.ba !== -1) b.bomb(M, o.ba ?? 270); return b; }},
  // T2 + M1: the hub's stub hits a neighbour on the short way round, so it must turn the long way. On the left, a knot
  // (closed ring hooked by two rings) that only the bomb ring below it breaks; nudged the other way it blows up the hub's wing.
  26: {name: 'Crank fuse', params: {s: [0, 30, 150, 210, 270, 330], ba: [25, 30, 35], ka: [85, 95, 105]}, make(o = {}) { const b = new G(), h = b.at(0, 0, C.yellow);
    const W = b.at(-2, 0, C.blue), NE = b.at(1, -1, C.green), SE = b.at(1, 1, C.pink); for (const k of [W, NE, SE]) b.link(k, h);
    const n1 = b.at(2, -2, C.cyan), s1 = b.at(2, 2, C.purple); b.link(n1, NE).link(s1, SE);
    const K = b.at(-3, -1, C.purple, {closed: true}), w2 = b.at(-4, -2, C.orange); b.link(W, K).link(w2, K);
    const M = b.at(-4, 0, C.orange, {closed: true}); b.armTo(K, b.on(M, o.ka ?? 95)); if (o.ba !== -1) b.bomb(M, o.ba ?? 30);
    if (o.m) { const m = b.at(-5, 1, C.green); b.link(m, M); }
    if (o.s !== -1) b.stub(h, o.s ?? 270, o.sl ?? .3); return b; }},
  // G1 + T6: the big closed core hangs on three rings by its own arms and leaves last. The top ring is a gear meshed
  // with its neighbour, and that neighbour is hooked on the right ring, so neither gear turns until that ring lets go.
  27: {name: 'Geared core', make(o = {}) { const b = new G(), Cc = b.bigAt(0, 1, C.red, {closed: true});
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.blue); b.link(Cc, T).link(Cc, DL).link(Cc, DR);
    const N = b.at(1, -1, C.yellow); b.gear(T, N); const x = b.at(2, 0, C.pink); b.link(N, x);
    const tl = b.at(-1, -1, C.cyan), n1 = b.at(2, -2, C.orange), n2 = b.at(0, -2, C.purple); b.link(tl, T).link(n1, N).link(n2, N).link(n2, tl);
    const dl1 = b.at(-3, 1, C.orange), dl2 = b.at(-3, 3, C.purple), dr1 = b.at(3, 1, C.cyan), dr2 = b.at(3, 3, C.pink); b.link(dl1, DL).link(dl2, DL).link(dr1, DR).link(dr2, DR); return b; }},
  // B3 + L1: pins stand on the hub and both wings; the hub is also locked, and its key is the top-right ring,
  // which only leaves once the right wing turns. Drop the pins in the right order on the way.
  28: {name: 'Pinned lock', params: {ph: [80, 90, 100], pw: [170, 180, 190]}, make(o = {}) { const b = new G(), h = b.at(0, 0, C.yellow);
    const W = b.at(-2, 0, C.blue), SW = b.at(-1, 1, C.pink), SE = b.at(1, 1, C.cyan), E = b.at(2, 0, C.green); b.link(W, h).link(SW, h).link(SE, h).link(SE, E);
    b.pin(h, o.ph ?? 90).pin(W, o.pw ?? 180).pin(E, (540 - (o.pw ?? 180)) % 360);
    const w1 = b.at(-3, -1, C.orange), s1 = b.at(-2, 2, C.purple), s2 = b.at(2, 2, C.orange), e1 = b.at(3, -1, C.purple); b.link(w1, W).link(s1, SW).link(s2, SE).link(e1, E);
    const n1 = b.at(-1, -1, C.red), n2 = b.at(1, -1, C.pink); b.link(n1, W).link(n2, E); b.lock(h, n2); return b; }},
  // J + M3: a bar pokes up into the middle ring; the left top ring hooks the bar (a knot), so only the bomb on the right
  // top ring can break it. Then the middle ring must turn far, and its freed arm jams into the left ring: clear the
  // left side from the bottom up first.
  29: {name: 'Jam fuse', params: {bl: [1.45, 1.5], ba: [80, 85, 90], pt: [.55, .6], bra: [98, 100, 102]}, make(o = {}) { const b = new G();
    const T = b.at(0, 0, C.blue), A = b.at(-1, 1, C.red), B = b.at(1, 1, C.yellow); b.link(T, A).link(B, T);
    const DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.orange), Lf = b.at(-2, 0, C.orange), l1 = b.at(-3, 1, C.cyan), r1 = b.at(3, 1, C.pink);
    b.link(DL, A).link(l1, DL).link(Lf, l1).link(DR, B).link(r1, DR);
    const NE = b.at(1, -1, C.cyan), Rt = b.at(2, 0, C.purple), Kt = b.at(0, -2, C.pink); b.link(Rt, NE);
    const ba = o.bra ?? 100, tip = .8 + (o.bl ?? 1.5), h = b.poke(T, ba, {in: .75, len: o.bl ?? 1.5, t: o.pt ?? .55, c: C.orange});
    b.hookBar(Kt, h, b.on(T, 0).map((_, k) => k ? b.R[T].y + (tip - .05) * Math.sin(ba * Math.PI / 180) : b.R[T].x + (tip - .05) * Math.cos(ba * Math.PI / 180))); if (o.ba !== -1) b.bomb(NE, o.ba ?? 85);
    if (o.dd !== 0) { const d1 = b.at(-3, 3, C.purple), d2 = b.at(3, 3, C.blue); b.link(d1, DL).link(d2, DR); } return b; }},
  // G2 + T5 + B4 + M1 hard (knot and bomb on the right wing): the big gate gear meshes with both wing gears, so one turn moves all three gaps (the wings turn
  // the same way, the gate the other). Above the gate, a ring of six holds two bars in each other's way: the diagonal
  // bar leaves only after the lower-left ring goes, and the flat bar only after the diagonal one.
  30: {name: 'Clockwork gate', params: {xt: [.63, .65, .67], yt: [.6, .62, .64], ya: [248, 250, 252], ba: [145, 150, 155]}, make(o = {}) { const b = new G(), Gt = b.bigAt(0, 1, C.red);
    const T = b.at(0, 0, C.blue), DL = b.at(-2, 2, C.yellow), DR = b.at(2, 2, C.yellow); b.gear(Gt, DL).gear(Gt, DR); b.link(T, Gt);
    const E = b.at(2, -2, C.cyan), NE = b.at(1, -3, C.blue), NW = b.at(-1, -3, C.green), W = b.at(-2, -2, C.pink), SW = b.at(-1, -1, C.yellow), SE = b.at(1, -1, C.purple);
    b.link(SW, T).link(SE, T).link(E, SE).link(NW, NE).link(W, NW);
    const w1 = b.at(-3, -1, C.cyan), e1 = b.at(3, -1, C.orange); b.link(w1, W).link(e1, E);
    const l1 = b.at(-3, 1, C.green), r1 = b.at(3, 1, C.pink); b.link(l1, DL).link(r1, DR);
    const K = b.at(4, 0, C.purple, {closed: true}), M = b.at(5, 1, C.orange, {closed: true}), r2 = b.at(4, 2, C.green); b.link(r1, K).link(e1, K).link(r2, M); if (o.ba !== -1) b.bomb(M, o.ba ?? 150);
    if (o.n) { const n = b.at(0, -4, C.orange); b.link(n, NW).link(n, NE); }
    b.poke(W, 0, {in: .75, len: 1.25, t: o.xt ?? .65, c: C.orange}); b.poke(NE, o.ya ?? 250, {in: .75, len: 1.4, t: o.yt ?? .62, c: C.purple}); return b; }},
};
