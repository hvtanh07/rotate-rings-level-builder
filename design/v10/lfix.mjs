// 2026-12-11 fixes (designer): a ring breaks only while no hook holds it (engine HOOK_RULE.rehook), so a ring held by
// hooks of rings that stay must catch them all in its gap at once. Owners hold two arms, targets are leaves.
import {G, C} from './lat.mjs';

export const L = {
  // T-order: the hub holds three rings. The two right ones also hold an outer ring: free the outer rings first,
  // or the hub's gap passes their hooks and catches them again. (no stub: designer 2026-12-11)
  6: {name: 'Crank', make(o = {}) { const b = new G(), h = b.at(0, 0, C.yellow);
    const w = b.at(-2, 0, C.blue), ne = b.at(1, -1, C.green), se = b.at(1, 1, C.pink);
    for (const k of [w, ne, se]) b.link(k, h);
    const n1 = b.at(2, -2, C.cyan), s1 = b.at(2, 2, C.purple); b.link(ne, n1).link(se, s1);
    if (o.w1) b.link(w, b.at(-3, 1, C.orange)); return b; }},
  // B1 bar tutorial: a bar pokes into the right ring through its gap; slide it out, then the ring can turn.
  // The middle ring hangs on both wings and breaks once both let it go. (designer 2026-12-11: rings break only when unheld)
  7: {name: 'Latch', params: {pt: [.6, .7, .8], x: [1]}, make(o = {}) { const b = new G();
    const a = b.at(-2, 0, C.red), m = b.at(0, 0, C.yellow), z = b.at(2, 0, C.blue), d1 = b.at(-1, 1, C.green), d2 = b.at(1, 1, C.cyan), u1 = b.at(-1, -1, C.pink), u2 = b.at(1, -1, C.orange);
    b.link(m, a).link(m, z).link(u1, a).link(d1, a).link(u2, z).link(d2, z);
    if (o.x) { const x1 = b.at(-3, 1, C.purple), x2 = b.at(3, 1, C.yellow); b.link(d1, x1).link(d2, x2); }
    b.poke(z, 0, {in: .55, len: 1.1, t: o.pt ?? .7, c: C.purple}); return b; }},
  // T4 one turn, two clips: NW and NE hang on both the hub and the top ring. Each of the two must catch both clips
  // in its gap at the same moment; one exact turn breaks it. W and E hang on the hub and leave on their own.
  9: {name: 'Fan', params: {t: [1], x: [0, 1]}, make(o = {}) { const b = new G(), h = b.at(0, 0, C.yellow), T = b.at(0, -2, C.red);
    const NW = b.at(-1, -1, C.green), NE = b.at(1, -1, C.pink); b.link(NW, h).link(NW, T).link(NE, h).link(NE, T);
    const W = b.at(-2, 0, C.blue), E = b.at(2, 0, C.cyan); b.link(W, h).link(E, h);
    const s1 = b.at(-1, 1, C.purple), s2 = b.at(1, 1, C.orange); b.link(W, s1).link(E, s2);
    if (o.t) { const t1 = b.at(-2, -2, C.orange), t2 = b.at(2, -2, C.purple); b.link(t1, T).link(t2, T); }
    if (o.x) { const x1 = b.at(-3, 1, C.red), x2 = b.at(3, 1, C.green); b.link(W, x1).link(E, x2); } return b; }},
  // T5 gate + B2 (hard): the gate hangs on both wings; each wing holds two clips that also hang on the top or bottom
  // ring. Clear the clips, then park each wing's gap on the gate's hook. A bar pokes into the left wing; the far ring
  // blocks its slide until it is gone.
  10: {name: 'Gate', params: {pt: [.4, .5, .6], ln: [1.5, 1.65], fg: [150, 180, 210, 240, 270]}, make(o = {}) { const b = new G(), g = b.at(0, 0, C.yellow);
    const l = b.at(-2, 0, C.blue), r = b.at(2, 0, C.red); b.link(g, l).link(g, r);
    const t = b.at(0, -2, C.cyan), u = b.at(0, 2, C.purple);
    const l1 = b.at(-1, -1, C.green), l2 = b.at(-1, 1, C.pink), r1 = b.at(1, -1, C.orange), r2 = b.at(1, 1, C.green);
    b.link(l1, l).link(l1, t).link(r1, r).link(r1, t).link(l2, l).link(l2, u).link(r2, r).link(r2, u);
    const k = b.at(-3, -1, C.yellow), fl = b.at(-5, -1, C.cyan), f = b.at(-6, 0, C.red); b.link(k, l).link(k, fl).link(f, fl); b.R[f].gap = o.fg ?? 210;
    b.poke(l, 180, {in: .55, len: o.ln ?? 1.5, t: o.pt ?? .6, c: C.orange}); return b; }},
  // J jam: B lets A's clip go, then A must turn to drop T and DL, and its freed arm jams on a neighbour the short way.
  // Outer chains point outward (owner -> target), so a ring that is let go stays held by its own clip: no nudging.
  11: {name: 'Jam', params: {tt: [0], lr: [0]}, make(o = {}) { const b = new G(), A = b.at(-1, 1, C.red), B = b.at(1, 1, C.blue);
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.orange);
    b.link(T, A).link(A, B).link(DL, A).link(DR, B);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan), Lf = o.lr !== 0 ? b.at(-2, 0, C.orange) : -1, Rt = o.lr !== 0 ? b.at(2, 0, C.purple) : -1;
    b.link(T, tl).link(T, tr); if (o.tt) { const tt = b.at(0, -2, C.yellow); b.link(tl, tt).link(tr, tt); }
    const l1 = b.at(-3, 1, C.cyan), r1 = b.at(3, 1, C.pink); b.link(DL, l1).link(DR, r1); if (o.lr !== 0) b.link(l1, Lf).link(r1, Rt); return b; }},
  // 14 and 19 (designer 2026-12-11): outer clips point outward, so a ring let go stays locked by its own clip and cannot be nudged
  14: {name: 'Aim', params: {ba: [205, 210, 215], q: [1]}, make(o = {}) { const b = new G();
    const B = b.at(0, 0, C.orange, {closed: true}), K = b.at(-2, 0, C.purple, {closed: true}); if (o.ba !== -1) b.bomb(B, o.ba ?? 210);
    const p1 = b.at(-3, -1, C.green), p2 = b.at(-3, 1, C.yellow); b.link(p1, K).link(p2, K);
    if (o.q) { const q1 = b.at(-4, -2, C.cyan), q2 = b.at(-4, 2, C.blue); b.link(q1, p1).link(q2, p2); }
    const t = b.at(-1, -1, C.red); b.link(t, B);
    const h = b.at(-1, 1, C.pink), S = b.at(1, 1, C.cyan), N = b.at(1, -1, C.yellow), E = b.at(2, 0, C.red); b.link(h, S).link(S, E).link(N, E);
    const n1 = b.at(0, -2, C.blue), s1 = b.at(2, 2, C.green), e1 = b.at(3, -1, C.orange);
    b.link(N, n1).link(S, s1).link(e1, E); if (o.e2) { const e2 = b.at(3, 1, C.purple); b.link(e2, s1); } return b; }},
  19: {name: 'Bolt', params: {pt: [.35, .4, .45], ln: [1.5, 1.65], fg: [300, 330, 0, 30]}, make(o = {}) { const b = new G(), Lk = b.at(-1, 1, C.blue);
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(1, 1, C.orange); b.link(Lk, T).link(DL, Lk).link(DR, Lk);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan), fe = b.at(3, -1, C.purple), f = b.at(4, 0, C.red); b.link(tl, T).link(T, tr).link(fe, tr).link(f, fe); b.R[f].gap = o.fg ?? 0;
    const h = b.poke(T, 0, {in: .55, len: o.ln ?? 1.5, t: o.pt ?? .4, c: C.orange}); b.lock(Lk, h);
    const d1 = b.at(-3, 3, C.purple), d2 = b.at(2, 2, C.pink); b.link(DL, d1).link(DR, d2); return b; }},
  // M2 + T6 (hard). No hook on a bar (designer 2026-12-11). The knot: the top-left ring hooks the closed pink ring on top
  // and the hub. The hub can't leave that hook and the big core's at once, so only the bomb on the top-right ring helps:
  // turned toward the pink ring it breaks it; the other way it blows up the hub and the knot stays forever.
  15: {name: 'Crown', params: {ba: [165, 170, 175, 180, 185, 190]}, make(o = {}) { const b = new G(), Cc = b.bigAt(0, 1, C.red, {closed: true});
    const T = b.at(0, 0, C.blue), DL = b.at(-2, 2, C.yellow), DR = b.at(2, 2, C.green); b.link(Cc, T).link(Cc, DL).link(Cc, DR);
    const Kt = b.at(0, -2, C.pink, {closed: true}), NW = b.at(-1, -1, C.purple), NE = b.at(1, -1, C.cyan), Lf = b.at(-2, 0, C.orange), Rt = b.at(2, 0, C.purple);
    b.link(Lf, T).link(Rt, T).link(NW, T).link(NW, Kt).link(Rt, NE); if (o.ba !== -1) b.bomb(NE, o.ba ?? 180);
    const dl1 = b.at(-3, 3, C.cyan), dl2 = b.at(-3, 1, C.pink), dr1 = b.at(3, 3, C.orange), dr2 = b.at(3, 1, C.blue);
    b.link(DL, dl1).link(DL, dl2).link(DR, dr1).link(DR, dr2);
    if (o.x) { const x1 = b.at(-4, 2, C.green), x2 = b.at(4, 2, C.yellow); b.link(dl2, x1).link(dr2, x2); } return b; }},
  // L1 lock tutorial (designer 2026-12-11): the big ring would free everything in one turn, but it is locked (tap: it
  // shakes). Its own clip holds the pink key ring on top: turn the pink ring, it breaks, the key opens the lock.
  // L lock tutorial (designer 2026-12-11): the locked ring is free at once (both its hooks fit in its gap), so the
  // player tries it first and sees the lock. The key ring sits on top on the same two hooks: one turn frees it.
  17: {name: 'Keyhole', make(o = {}) { const b = new G(), Lk = b.at(0, 0, C.blue), K = b.at(0, -2, C.pink);
    const A = b.at(-1, -1, C.green), B = b.at(1, -1, C.orange); b.link(A, K).link(B, K).link(A, Lk).link(B, Lk); b.lock(Lk, K);
    if (o.w !== 0) { const W1 = b.at(-2, 0, C.purple), W2 = b.at(2, 0, C.red); b.link(A, W1).link(B, W2);
      if (o.s !== 0) { const S1 = b.at(-1, 1, C.cyan), S2 = b.at(1, 1, C.yellow); b.link(W1, S1).link(W2, S2); } }
    return b; }},
  // 20, 21, 38 (2026-12-11 re-hook rule): wing rings that hang on the core now own the clips to their outer rings
  // (owner -> outer ring), so the core never waits on a wing ring nudged aside.
  20: {name: 'Gatehouse', params: {ba: [140, 150, 160]}, make(o = {}) { const b = new G(), Gt = b.bigAt(0, 1, C.red);
    const T = b.at(0, 0, C.blue), DL = b.at(-2, 2, C.yellow), DR = b.at(2, 2, C.green); b.link(T, Gt).link(DL, Gt).link(DR, Gt);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan); b.link(T, tl).link(T, tr);
    const l1 = b.at(-3, 1, C.orange), l2 = b.at(-3, 3, C.purple); b.link(DL, l1).link(DL, l2);
    const K = b.at(3, 1, C.purple, {closed: true}), r1 = b.at(4, 0, C.pink); b.link(r1, K);
    const M = b.at(4, 2, C.orange, {closed: true}), r2 = b.at(5, 3, C.cyan); b.link(r2, M); if (o.ba !== -1) b.bomb(M, o.ba ?? 150);
    if (o.rr !== 0) { const rr = b.at(5, -1, C.yellow); b.link(rr, r1); }
    if (o.tt !== 0) { const tt = b.at(0, -2, C.green); b.link(tt, tl).link(tt, tr); }
    if (o.d2 !== 0) { const d2 = b.at(3, 3, C.blue); b.link(DR, d2); if (o.y !== 0) { const y1 = b.at(-2, 4, C.cyan), y2 = b.at(4, 4, C.pink); b.link(y1, l2).link(y2, d2); } } return b; }},
  21: {name: 'Jammed lock', make(o = {}) { const b = new G(), A = b.at(-1, 1, C.red), B = b.at(1, 1, C.blue);
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.orange);
    b.link(T, A).link(A, B).link(DL, A).link(DR, B);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan), Lf = b.at(-2, 0, C.orange), Rt = b.at(2, 0, C.purple);
    b.link(o.tf ? T : tl, o.tf ? tl : T).link(o.tf ? T : tr, o.tf ? tr : T); const tt = b.at(0, -2, C.green); b.link(tt, tl).link(tt, tr);
    const l1 = b.at(-3, 1, C.cyan), r1 = b.at(3, 1, C.pink); b.link(Lf, l1).link(Rt, r1).link(DL, l1).link(DR, r1); b.lock(A, r1);
    if (o.dd !== 0) { const d1 = b.at(-3, 3, C.purple), d2 = b.at(3, 3, C.yellow); b.link(DL, d1).link(DR, d2); } return b; }},
  38: {name: 'Crank jam', params: {s: [0, 30, 90, 150, 180, 210], sl: [.3, .4]}, make(o = {}) { const b = new G(), T = b.at(0, 0, C.yellow);
    const S = b.at(1, 1, C.blue), SW = b.at(-1, 1, C.pink), L = b.at(-2, 0, C.green), R = b.at(2, 0, C.orange); b.link(T, SW);
    const k1 = b.at(-1, -1, C.cyan), k2 = b.at(1, -1, C.red); b.link(k1, T).link(k2, T);
    const n = b.at(0, -2, C.purple); b.link(n, k1).link(n, k2);
    const l1 = b.at(-3, 1, C.orange), r1 = b.at(3, 1, C.cyan), d0 = b.at(0, 2, C.green), d1 = b.at(2, 2, C.purple), d2 = b.at(-2, 2, C.blue);
    b.link(L, l1).link(l1, d2).link(R, r1).link(r1, d1).link(SW, d0).link(SW, d2).link(S, d0).link(S, d1);
    if (o.s !== -1) b.stub(T, o.s ?? 150, o.sl ?? .3); return b; }},
  // 24 (2026-12-11): the re-hook rule made it harder than the hard level after it; w = 0 drops the tail ring under the bomb.
  24: {name: 'Blast gate', params: {pt: [.4, .5], ln: [1.5, 1.65], ba: [175, 180, 185]}, make(o = {}) { const b = new G(), g = b.at(0, 0, C.yellow);
    const l = b.at(-2, 0, C.blue), r = b.at(2, 0, C.red); b.link(g, l).link(g, r);
    const l1 = b.at(-1, -1, C.green), l2 = b.at(-1, 1, C.pink), r1 = b.at(1, -1, C.orange), r2 = b.at(1, 1, C.green);
    b.link(l1, l).link(l2, l).link(r1, r).link(r2, r);
    const t = b.at(0, -2, C.cyan); b.link(t, l1).link(t, r1); if (o.u !== 0) { const u = b.at(0, 2, C.purple); b.link(u, l2).link(u, r2); }
    const k = b.at(-3, -1, C.yellow), fl = b.at(-5, -1, C.cyan), f = b.at(-6, 0, C.red, {closed: true}); b.link(l1, k).link(fl, k).link(fl, f);
    const M = b.at(-5, 1, C.orange, {closed: true}), m = b.at(-4, 2, C.green); b.link(m, M); if (o.w !== 0) { const w = b.at(-6, 2, C.pink); b.link(w, m); } if (o.ba !== -1) b.bomb(M, o.ba ?? 180);
    b.poke(l, 180, {in: .55, len: o.ln ?? 1.65, t: o.pt ?? .5, c: C.orange}); return b; }},
  // 40 (2026-12-11): uf = 1: the wing rings own the clips to the bottom rings, so the gate never waits on a nudged wing.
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
    if (o.u !== 0) { const u1 = b.at(-3, 3, C.yellow), u2 = b.at(3, 3, C.cyan); b.link(u1, ML).link(u2, MR); if (o.uf) b.link(DL, u1).link(DR, u2); else b.link(u1, DL).link(u2, DR); }
    if (o.d) { const b1 = b.at(-1, 3, C.cyan), b2 = b.at(1, 3, C.yellow); b.link(b1, DL).link(b2, DR); } return b; }},
  // Gate fuse (plays as level 39, see lv.mjs). No hook on a bar (designer 2026-12-11): the knot is the closed purple ring
  // top-left. It holds the gate and is hooked by the red ring on top. The bomb on the top-right ring breaks it when turned
  // toward it; the other way it blows up the red ring and the closed ring keeps the gate forever.
  37: {name: 'Gate fuse', params: {ba: [140, 145, 150, 155, 160]}, make(o = {}) { const b = new G(), Gt = b.at(0, 0, C.yellow);
    const W = b.at(-2, 0, C.blue), E = b.at(2, 0, C.green), SW = b.at(-1, 1, C.pink), SE = b.at(1, 1, C.cyan); for (const x of [W, E, SW, SE]) b.link(x, Gt);
    const NW = b.at(-1, -1, C.purple, {closed: true}), NE = b.at(1, -1, C.orange), N = b.at(0, -2, C.red); b.link(NW, Gt).link(N, NW).link(E, NE);
    if (o.ba !== -1) b.bomb(NE, o.ba ?? 150);
    const w1 = b.at(-3, -1, C.cyan), w2 = b.at(-3, 1, C.orange), e1 = b.at(3, -1, C.pink), e2 = b.at(3, 1, C.purple), d0 = b.at(0, 2, C.green);
    b.link(w1, W).link(w2, W).link(e1, E).link(e2, E).link(d0, SW).link(d0, SE); return b; }},
  // 29 Jam fuse, no hook on a bar (designer 2026-12-11): the knot is the top-left ring, hooked on the closed pink ring and
  // on the middle ring. The middle ring can't leave that hook and the lower-right ring's at once, so only the bomb on the
  // top-right ring helps: toward the pink ring it breaks it; the other way it blows up the middle ring and the knot stays.
  29: {name: 'Jam fuse', params: {ba: [165, 170, 175, 180, 185, 190]}, make(o = {}) { const b = new G();
    const T = b.at(0, 0, C.blue), A = b.at(-1, 1, C.red), B = b.at(1, 1, C.yellow); b.link(T, A).link(B, T);
    const DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.orange), Lf = b.at(-2, 0, C.orange), l1 = b.at(-3, 1, C.cyan), r1 = b.at(3, 1, C.pink);
    b.link(DL, A).link(Lf, l1).link(DR, B); if (o.fl) b.link(DL, l1).link(DR, r1); else b.link(l1, DL).link(r1, DR);
    const NE = b.at(1, -1, C.cyan), Rt = b.at(2, 0, C.purple), Kt = b.at(0, -2, C.pink, {closed: true}), NW = b.at(-1, -1, C.purple); b.link(Rt, NE);
    b.link(NW, T).link(NW, Kt); if (o.ba !== -1) b.bomb(NE, o.ba ?? 180);
    if (o.dd !== 0) { const d1 = b.at(-3, 3, C.purple), d2 = b.at(3, 3, C.blue); if (o.fl) b.link(DL, d1).link(DR, d2); else b.link(d1, DL).link(d2, DR); } return b; }},
};
