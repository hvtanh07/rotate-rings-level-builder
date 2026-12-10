// v10 levels 31-40 on the lattice. Big rings only where they carry the challenge.
import {G, C} from './lat.mjs';
export const L = {
  // T4 + M2: the hub holds a fan of four rings on its top half; one long turn lets them all go, but only after the three
  // outer rings let go of the fan. Below, the knot (closed purple ring) hangs on the hub and is hooked by the left foot:
  // the bomb ring under it sits between the knot and the right foot. One nudge toward the knot breaks it; the other
  // way blows up the right foot and the knot stays forever.
  33: {name: 'Fan fuse', params: {ba: [85, 90, 95], ka: [145, 150, 155]}, make(o = {}) { const b = new G(), H = b.at(0, 1, C.yellow);
    const K = b.at(-1, 2, C.purple, {closed: true}), W = b.at(1, 2, C.pink), M = b.at(0, 3, C.orange, {closed: true});
    b.link(K, H); b.armTo(K, b.on(M, o.ka ?? 150)); if (o.ba !== -1) b.bomb(M, o.ba ?? 90);
    const kl = b.at(-2, 3, C.cyan), wr = b.at(2, 3, C.green); b.link(kl, K).link(W, wr);
    const f1 = b.at(-2, 1, C.blue), f2 = b.at(-1, 0, C.green), f3 = b.at(1, 0, C.cyan), f4 = b.at(2, 1, C.red); for (const f of [f1, f2, f3, f4]) b.link(f, H);
    const o1 = b.at(-3, 0, C.pink), o2 = b.at(0, -1, C.orange), o3 = b.at(3, 0, C.purple); b.link(f1, o1).link(f2, o2).link(f3, o2).link(f4, o3); b.R[H].gap = 300; return b; }},
  // G1 + B2: two gears in the middle turn together, opposite ways; the ring under them hangs on both gears. The bar in
  // the left gear holds the whole pair still, and it slides out only once the far ring at its end is gone (that ring
  // hangs on a short chain: clear it from the top). Then find the turn that lets the shared ring go from both gears.
  32: {name: 'Mill', params: {pt: [.4, .5], ln: [1.5, 1.65], fg: [0, 30, 60, 210, 240, 270, 300]}, make(o = {}) { const b = new G();
    const A = b.at(-1, 0, C.yellow), B = b.at(1, 0, C.yellow); b.gear(A, B);
    const s = b.at(0, 1, C.red); b.link(s, A).link(s, B);
    const a1 = b.at(-3, 0, C.blue), a2 = b.at(-2, 1, C.green), b1 = b.at(3, 0, C.pink), b2 = b.at(2, -1, C.cyan), b3 = b.at(2, 1, C.purple);
    for (const x of [a1, a2]) b.link(x, A); for (const x of [b1, b2, b3]) b.link(x, B);
    const k = b.at(-1, -2, C.pink), fl = b.at(-2, -3, C.cyan), f = b.at(-3, -2, C.red); b.link(fl, k).link(f, fl); b.R[f].gap = o.fg ?? 270; const t = b.at(0, -1, C.green); b.link(t, k).link(t, B);
    if (o.d !== 0) { const d1 = b.at(-1, 2, C.orange), d2 = b.at(1, 2, C.blue); b.link(d1, s).link(d2, s); }
    b.poke(A, 120, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .5, c: C.orange}); return b; }},
  // L2 + T2: the bar in the left ring is the key of the lock ring under it. The bar slides out to the right, but the crank
  // ring at its end blocks it. The crank holds two rings, and its stub hits a neighbour on the short way round: turn it
  // the long way, then slide the bar out, then open the lock.
  31: {name: 'Crank key', params: {pt: [.4, .45, .5], ln: [1.5, 1.65], s: [90, 120, 150, 180, 210, 240, 270]}, make(o = {}) { const b = new G();
    const T = b.at(-1, 0, C.blue), Lk = b.at(0, 1, C.purple), S = b.at(3, 0, C.yellow);
    const dl = b.at(-2, 1, C.green), dr = b.at(2, 1, C.orange), d1 = b.at(-1, 2, C.cyan), d2 = b.at(1, 2, C.pink); for (const x of [dl, dr, d1, d2]) b.link(x, Lk);
    const t1 = b.at(-2, -1, C.pink), t2 = b.at(0, -1, C.green); b.link(t1, T).link(t2, T);
    const s1 = b.at(4, -1, C.cyan), s2 = b.at(4, 1, C.red); b.link(s1, S).link(s2, S);
    if (o.tt !== 0) { const tt = b.at(-1, -2, C.orange); b.link(tt, t1).link(tt, t2); }
    const h = b.poke(T, 0, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .45, c: C.orange}); b.lock(Lk, h);
    if (o.s !== -1) b.stub(S, o.s ?? 180, o.sl ?? .3); return b; }},
  // T6 + J: the closed heart in the middle hangs on four rings by its own clips and leaves last. The top ring must turn
  // far to let its two kids go, but it hangs on the left shoulder, and once free its arm swings into the right shoulder:
  // clear the left shoulder, then the right one, then the top ring can turn.
  34: {name: 'Heart jam', make(o = {}) { const b = new G(), Cc = b.at(0, 1, C.red, {closed: true});
    const A = b.at(-1, 0, C.pink), B = b.at(1, 0, C.cyan), DL = b.at(-1, 2, C.green), DR = b.at(1, 2, C.blue); for (const x of [A, B, DL, DR]) b.link(Cc, x);
    const T = b.at(0, -1, C.yellow); b.link(T, A); const tl = b.at(-1, -2, C.orange), tr = b.at(1, -2, C.purple); b.link(tl, T).link(tr, T);
    const l1 = b.at(-2, 1, C.cyan), r1 = b.at(2, 1, C.orange); b.link(l1, A).link(r1, B);
    const d1 = b.at(-2, 3, C.purple), d2 = b.at(2, 3, C.pink); b.link(d1, DL).link(d2, DR);
    if (o.tt) { const tt = b.at(0, -3, C.green); b.link(tt, tl).link(tt, tr); }
    if (o.w !== 0) { const l2 = b.at(-3, 2, C.yellow), r2 = b.at(3, 2, C.yellow); b.link(l2, l1).link(r2, r1); } return b; }},
  // L1 + M2 + B2 + T5 hard: the vault in the middle holds both wings and is locked; its key is the top-left ring, which
  // can't turn while the bar sits in its gap. The bar slides out to the right only once the far ring is gone, and that ring is a knot (closed, hooked by the
  // ring above it). The one bomb sits between the knot and the vault's right wing: one nudge breaks the knot, the
  // other way blows up the wing and the vault stays locked forever.
  35: {name: 'Strongroom', params: {pt: [.4, .45, .5], ln: [1.5, 1.65], ba: [145, 150, 155], ka: [80, 85, 90]}, make(o = {}) { const b = new G(), V = b.at(0, 0, C.red);
    const W = b.at(-2, 0, C.blue), E = b.at(2, 0, C.green), SW = b.at(-1, 1, C.pink), SE = b.at(1, 1, C.cyan); for (const x of [W, E, SW, SE]) b.link(x, V); b.R[V].gap = 90;
    const T = b.at(-1, -1, C.yellow), t1 = b.at(-2, -2, C.cyan), t2 = b.at(-3, -1, C.orange); b.link(t1, T).link(t2, T);
    const K = b.at(3, -1, C.purple, {closed: true}), N = b.at(2, -2, C.orange), M = b.at(4, 0, C.orange, {closed: true}); b.link(N, K); b.armTo(K, b.on(M, o.ka ?? 85)); if (o.ba !== -1) b.bomb(M, o.ba ?? 150);
    const w1 = b.at(-3, 1, C.green), e1 = b.at(3, 1, C.purple), d0 = b.at(0, 2, C.yellow); b.link(w1, W).link(e1, E).link(d0, SW).link(d0, SE);
    if (o.n !== 0) { const n1 = b.at(1, -3, C.blue); b.link(n1, N); }
    if (o.x !== 0) { const x1 = b.at(-2, 2, C.orange), x2 = b.at(2, 2, C.pink); b.link(x1, w1).link(x1, SW).link(x2, e1).link(x2, SE); }
    b.poke(T, 0, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .45, c: C.orange}); b.lock(V, T); return b; }},
  // G2 + B3: two separate pairs of gears, mirrored, each pair turning together (opposite ways). The middle ring hangs on both
  // inner gears, and pins stand on the inner gears. Each pair needs the turn that drops its pin and its rings without
  // swinging the top ring's freed arm into a tube.
  36: {name: 'Twin mills', params: {pb: [220, 230, 240, 250]}, make(o = {}) { const b = new G();
    const A = b.at(-3, -1, C.yellow), B = b.at(-2, 0, C.yellow), Cg = b.at(2, 0, C.orange), D = b.at(3, -1, C.orange); b.gear(A, B).gear(Cg, D);
    const X = b.at(0, 0, C.red); b.link(X, B).link(X, Cg);
    const s1 = b.at(-1, 1, C.blue), s2 = b.at(1, 1, C.green), s0 = b.at(0, 2, C.purple); b.link(s1, B).link(s2, Cg).link(s0, s1).link(s0, s2);
    const a1 = b.at(-4, 0, C.blue), a2 = b.at(-2, -2, C.green), d1 = b.at(4, 0, C.green), d2 = b.at(2, -2, C.blue); b.link(a1, A).link(a2, A).link(d1, D).link(d2, D);
    const pb = o.pb ?? 240; b.pin(B, pb).pin(Cg, (540 - pb) % 360);
    if (o.x !== 0) { const x1 = b.at(-1, -1, C.orange), x2 = b.at(1, -1, C.cyan); b.link(x1, A).link(x2, D); } return b; }},
  // T5 + M3: the gate in the middle holds a wing on each side and its bottom pair, but a bar stands up in its gap and the
  // top-left ring hooks the bar (a knot). Only the bomb on the top-right ring breaks it: one nudge toward the hooker;
  // the other way it blows up the top ring and the gate never turns.
  37: {name: 'Gate fuse', params: {ba: [125, 130, 135, 140], bl: [.35, .4], pt: [.1, .15, .2]}, make(o = {}) { const b = new G(), Gt = b.at(0, 0, C.yellow);
    const W = b.at(-2, 0, C.blue), E = b.at(2, 0, C.green), SW = b.at(-1, 1, C.pink), SE = b.at(1, 1, C.cyan); for (const x of [W, E, SW, SE]) b.link(x, Gt);
    const NW = b.at(-1, -1, C.purple), NE = b.at(1, -1, C.orange), N = b.at(0, -2, C.red); b.link(N, NW).link(E, NE);
    const h = b.poke(Gt, 90, {in: .75, len: o.bl ?? .4, t: o.pt ?? .15, c: C.orange}); b.hookBar(NW, h, [b.R[Gt].x, b.R[Gt].y + .8 + (o.bl ?? .4) - .08]); if (o.ba !== -1) b.bomb(NE, o.ba ?? 130);
    const w1 = b.at(-3, -1, C.cyan), w2 = b.at(-3, 1, C.orange), e1 = b.at(3, -1, C.pink), e2 = b.at(3, 1, C.purple), d0 = b.at(0, 2, C.green);
    b.link(w1, W).link(w2, W).link(e1, E).link(e2, E).link(d0, SW).link(d0, SE); return b; }},
  // M1 + G1: the bomb rides the left gear. Turn the pair so the bomb meets the knot (closed purple ring, hooked by the
  // two rings above it); the other way it hits the far-left ring and the knot stays forever. The right gear turns the
  // left one the opposite way, and every turn also moves the gaps that hold the rings on both gears.
  39: {name: 'Bomb gear', params: {ba: [145, 150, 155], ka: [95, 100, 105]}, make(o = {}) { const b = new G();
    const A = b.at(-1, 0, C.yellow), B = b.at(1, 0, C.yellow); b.gear(A, B);
    const K = b.at(-2, -1, C.purple, {closed: true}), k1 = b.at(-3, -2, C.cyan), k2 = b.at(-1, -2, C.green); b.link(k1, K).link(k2, K);
    b.armTo(K, b.on(A, o.ka ?? 100)); if (o.ba !== -1) b.bomb(A, o.ba ?? 150);
    const X = b.at(-3, 0, C.pink), x1 = b.at(-4, 1, C.orange); b.link(X, x1);
    const a1 = b.at(-2, 1, C.blue), s = b.at(0, 1, C.red); b.link(a1, A).link(s, A).link(s, B); b.link(x1, a1);
    const t = b.at(0, -1, C.orange), b1 = b.at(3, 0, C.pink), b2 = b.at(2, -1, C.cyan), b3 = b.at(2, 1, C.purple); for (const x of [t, b1, b2, b3]) b.link(x, B);
    if (o.k3 !== 0) b.link(t, k2); return b; }},
  // T2 + J: the top ring must turn far to let its two kids go. It hangs on the lower-left ring; once that lets go, its
  // freed arm swings into whatever is next to it, and its stub hits a neighbour on the short way round. Clear the right
  // neighbours in the right order, then give the top ring its long turn.
  38: {name: 'Crank jam', params: {s: [0, 30, 90, 150, 180, 210], sl: [.3, .4]}, make(o = {}) { const b = new G(), T = b.at(0, 0, C.yellow);
    const S = b.at(1, 1, C.blue), SW = b.at(-1, 1, C.pink), L = b.at(-2, 0, C.green), R = b.at(2, 0, C.orange); b.link(T, SW);
    const k1 = b.at(-1, -1, C.cyan), k2 = b.at(1, -1, C.red); b.link(k1, T).link(k2, T);
    const n = b.at(0, -2, C.purple); b.link(n, k1).link(n, k2);
    const l1 = b.at(-3, 1, C.orange), r1 = b.at(3, 1, C.cyan), d0 = b.at(0, 2, C.green), d1 = b.at(2, 2, C.purple), d2 = b.at(-2, 2, C.blue);
    b.link(L, l1).link(l1, d2).link(R, r1).link(r1, d1).link(d0, SW).link(d2, SW).link(S, d0).link(S, d1);
    if (o.s !== -1) b.stub(T, o.s ?? 150, o.sl ?? .3); return b; }},
  // Finale (T5 + L1 + G1 + M2 twice): the big gate holds both wings and is locked; its key is the top ring, which hangs
  // on two gears that turn together, opposite ways: find the turn that lets it go from both. Each wing is also hooked on
  // a knot (closed purple ring), and each knot has one bomb ring under it, sitting between the knot and that wing:
  // aim both bombs right, or the wing blows up and its knot stays forever.
  40: {name: 'Grand gate', params: {bl: [25, 30, 35], br: [145, 150, 155], kl: [90, 95, 100], kr: [80, 85, 90], fg: [120, 150, 180, 210], pt: [.45, .5], u: [1], bars: [+(process.env.B40 ?? 1)]}, make(o = {}) { const b = new G(), V = b.bigAt(0, 1, C.red);
    const T = b.at(0, 0, C.blue), DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.pink); b.link(DL, V).link(DR, V); b.lock(V, T);
    const tl = b.at(-1, -1, C.yellow), tr = b.at(1, -1, C.yellow); b.gear(tl, tr); b.link(T, tl).link(T, tr);
    const n = b.at(0, -2, C.orange); b.link(n, tl).link(n, tr);
    if (o.bars === 0) { const w = b.at(-2, -2, C.cyan), e = b.at(2, -2, C.purple); b.link(w, tl).link(e, tr); }
    else { const f = b.at(-3, -3, C.red), fl = b.at(-1, -3, C.cyan), f2 = b.at(3, -3, C.red), fl2 = b.at(1, -3, C.purple); b.link(f, fl).link(f2, fl2); b.R[f].gap = o.fg ?? 180; b.R[f2].gap = (540 - (o.fg ?? 180)) % 360;
      b.poke(tl, 120, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .5, c: C.orange}); b.poke(tr, 60, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .5, c: C.orange}); }
    const KL = b.at(-3, 1, C.purple, {closed: true}), KR = b.at(3, 1, C.purple, {closed: true}), kl = b.at(-4, 0, C.blue), kr = b.at(4, 0, C.green);
    b.link(DL, KL).link(kl, KL).link(DR, KR).link(kr, KR);
    const ML = b.at(-4, 2, C.orange, {closed: true}), MR = b.at(4, 2, C.orange, {closed: true});
    b.armTo(KL, b.on(ML, o.kl ?? 95)); b.armTo(KR, b.on(MR, o.kr ?? 85)); if (o.ba !== -1) { b.bomb(ML, o.bl ?? 30); b.bomb(MR, o.br ?? 150); }
    if (o.u !== 0) { const u1 = b.at(-3, 3, C.yellow), u2 = b.at(3, 3, C.cyan); b.link(u1, ML).link(u1, DL).link(u2, MR).link(u2, DR); }
    if (o.d) { const b1 = b.at(-1, 3, C.cyan), b2 = b.at(1, 3, C.yellow); b.link(b1, DL).link(b2, DR); } return b; }},
};
