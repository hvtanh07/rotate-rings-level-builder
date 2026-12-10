// v10 levels 11-20 on the lattice. Big rings (r 1.1) only where they carry the challenge: 12 bomb ring, 15 closed core, 17 lock, 20 gate.
import {G, C} from './lat.mjs';
export const L = {
  // J jam: the top ring must turn far to let its kids go, but its freed arm swings into a side ring on the way.
  // Clear that side first (from the bottom up), then the top ring can turn.
  11: {name: 'Jam', make(o = {}) { const b = new G(), A = b.at(-1, 1, C.red), B = b.at(1, 1, C.blue);
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.orange);
    b.link(T, A).link(A, B).link(DL, A).link(DR, B);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan), Lf = b.at(-2, 0, C.orange), Rt = b.at(2, 0, C.purple);
    b.link(tl, T).link(tr, T); if (o.tt) { const tt = b.at(0, -2, C.yellow); b.link(tt, tl).link(tt, tr); }
    const l1 = b.at(-3, 1, C.cyan), r1 = b.at(3, 1, C.pink); b.link(Lf, l1).link(Rt, r1).link(l1, DL).link(r1, DR); return b; }},
  // M1 bomb tutorial: the big closed ring carries a bomb. The top ring is a knot (closed, hooked by two rings).
  // Turn the big ring toward the knot; the other way the bomb hits a ring you need and the knot stays forever.
  12: {name: 'Fuse', params: {ba: [140, 150, 160]}, make(o = {}) { const b = new G(), M = b.bigAt(0, 1, C.orange, {closed: true});
    const K = b.at(0, 0, C.purple, {closed: true}), DL = b.at(-2, 2, C.yellow), DR = b.at(2, 2, C.green);
    b.link(DL, M).link(DR, M); if (o.ba !== -1) b.bomb(M, o.ba ?? 150);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan); b.link(tl, K).link(tr, K);
    const Lf = b.at(-2, 0, C.blue), Rt = b.at(2, 0, C.red); b.link(Lf, tl).link(Rt, tr);
    const d1 = b.at(-3, 3, C.cyan), d2 = b.at(3, 3, C.pink); b.link(d1, DL).link(d2, DR); return b; }},
  // B4 bars in each other's way: the left bar can only slide out toward the middle, where the diagonal bar lies.
  // The diagonal bar leaves first, and only once the bottom-left ring turns its gap to meet it. Big ring hangs below.
  13: {name: 'Crossbars', params: {xt: [.63, .65, .67], yt: [.6, .62, .64], ya: [248, 250, 252]}, make(o = {}) { const b = new G();
    const E = b.at(2, 0, C.cyan), NE = b.at(1, -1, C.blue), NW = b.at(-1, -1, C.green), W = b.at(-2, 0, C.pink), SW = b.at(-1, 1, C.yellow), SE = b.at(1, 1, C.purple);
    const Bg = b.at(0, 2, C.red);
    b.link(SW, Bg).link(SE, Bg).link(E, SE).link(NW, NE).link(W, NW);
    const n = b.at(0, -2, C.orange), e1 = b.at(3, -1, C.yellow), w1 = b.at(-3, 1, C.cyan); b.link(n, NW).link(n, NE).link(e1, E).link(w1, W);
    b.poke(W, 0, {in: .75, len: 1.25, t: o.xt ?? .65, c: C.orange}); b.poke(NE, o.ya ?? 250, {in: .75, len: 1.4, t: o.yt ?? .62, c: C.purple}); return b; }},
  // M2 aim once: one closed bomb ring sits between the knot (closed purple ring) and a pink ring the right side needs.
  // One nudge toward the knot breaks it; the other way blows up the pink ring and the knot stays forever.
  // The rest is a slow untangle: the right-hand cluster comes apart in order, the knot's holders each keep a tail.
  14: {name: 'Aim', params: {ba: [205, 210, 215], q: [1]}, make(o = {}) { const b = new G();
    const B = b.at(0, 0, C.orange, {closed: true}), K = b.at(-2, 0, C.purple, {closed: true}); if (o.ba !== -1) b.bomb(B, o.ba ?? 210);
    const p1 = b.at(-3, -1, C.green), p2 = b.at(-3, 1, C.yellow); b.link(p1, K).link(p2, K);
    if (o.q) { const q1 = b.at(-4, -2, C.cyan), q2 = b.at(-4, 2, C.blue); b.link(q1, p1).link(q2, p2); }
    const t = b.at(-1, -1, C.red); b.link(t, B);
    const h = b.at(-1, 1, C.pink), S = b.at(1, 1, C.cyan), N = b.at(1, -1, C.yellow), E = b.at(2, 0, C.red); b.link(h, S).link(S, E).link(N, E);
    const n1 = b.at(0, -2, C.blue), s1 = b.at(2, 2, C.green), e1 = b.at(3, -1, C.orange);
    b.link(n1, N).link(s1, S).link(e1, E); if (o.e2) { const e2 = b.at(3, 1, C.purple); b.link(e2, s1); } return b; }},
  // M3 + T6 hard: a bar pokes into the top ring; the left ring hooks the bar (a knot), so only the bomb on the right
  // ring can break it. Then the top ring turns, and the big closed ring in the middle leaves last.
  15: {name: 'Crown', params: {bl: [.35, .4], ba: [120, 130, 140], pt: [.1, .15, .2]}, make(o = {}) { const b = new G(), Cc = b.bigAt(0, 1, C.red, {closed: true});
    const T = b.at(0, 0, C.blue), DL = b.at(-2, 2, C.yellow), DR = b.at(2, 2, C.green); b.link(Cc, T).link(Cc, DL).link(Cc, DR);
    const NW = b.at(-1, -1, C.pink), NE = b.at(1, -1, C.cyan), Lf = b.at(-2, 0, C.orange), Rt = b.at(2, 0, C.purple);
    const h = b.poke(T, 90, {in: .75, len: o.bl ?? .4, t: o.pt ?? .15, c: C.orange});
    const q = b.R[NW]; b.hookBar(NW, h, [b.R[T].x, b.R[T].y + .8 + (o.bl ?? .4) - .08]); if (o.ba !== -1) b.bomb(NE, o.ba ?? 130);
    b.link(Lf, T).link(Rt, T).link(Rt, NE).link(Lf, NW);
    const dl1 = b.at(-3, 3, C.cyan), dl2 = b.at(-3, 1, C.pink), dr1 = b.at(3, 3, C.orange), dr2 = b.at(3, 1, C.blue);
    b.link(dl1, DL).link(dl2, DL).link(dr1, DR).link(dr2, DR);
    if (o.x !== 0) { const x1 = b.at(-4, 2, C.green), x2 = b.at(4, 2, C.yellow); b.link(x1, dl2).link(x2, dr2); } return b; }},
  // B3 pins: two pins stand on the big ring's tube and one on the top ring. A ring leaves only when its gap has passed
  // every pin and hook on it, and freed arms bump into pins on the way: pick the turn order that drops the pins first.
  16: {name: 'Pins', params: {ph: [80, 90, 100], pw: [170, 180, 190]}, make(o = {}) { const b = new G(), h = b.at(0, 0, C.yellow);
    const W = b.at(-2, 0, C.blue), SW = b.at(-1, 1, C.pink), SE = b.at(1, 1, C.cyan), E = b.at(2, 0, C.green); b.link(W, h).link(SW, h).link(SE, h).link(E, SE);
    b.pin(h, o.ph ?? 90).pin(W, o.pw ?? 180).pin(E, (540 - (o.pw ?? 180)) % 360);
    const w1 = b.at(-3, -1, C.orange), s1 = b.at(-2, 2, C.purple), s2 = b.at(2, 2, C.orange), e1 = b.at(3, -1, C.purple); b.link(w1, W).link(s1, SW).link(s2, SE).link(e1, E);
    if (o.n !== 0) { const n1 = b.at(-1, -1, C.red), n2 = b.at(1, -1, C.red); b.link(n1, W).link(n2, E); } return b; }},
  // L1 lock tutorial: the big ring is locked and holds the base. Its key is the pink ring on top: free it first.
  17: {name: 'Keyhole', make(o = {}) { const b = new G(), Lk = b.bigAt(0, 1, C.blue);
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(2, 2, C.orange); b.link(Lk, T).link(DL, Lk).link(DR, Lk);
    const K = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan); b.link(K, T).link(tr, T); b.lock(Lk, K);
    const d1 = b.at(-3, 3, C.purple), d2 = b.at(3, 3, C.red); b.link(d1, DL).link(d2, DR); return b; }},
  // T4 one turn, many go: the two bottom rings both hold the big ring. Turn the hub to the angle that lets both
  // bottom rings go, and the big ring falls with them.
  18: {name: 'Cascade', params: {bl: [1, 1.2, 1.4], pt: [.5, .6, .7]}, make(o = {}) { const b = new G(), h = b.at(0, 0, C.yellow);
    const W = b.at(-2, 0, C.blue), E = b.at(2, 0, C.green), SW = b.at(-1, 1, C.pink), SE = b.at(1, 1, C.cyan); for (const k of [W, E, SW, SE]) b.link(k, h);
    const Bg = b.at(0, 2, C.red); b.link(Bg, SW).link(Bg, SE);
    const w1 = b.at(-3, -1, C.orange), w2 = b.at(-3, 1, C.purple), e1 = b.at(3, -1, C.purple), e2 = b.at(3, 1, C.orange); b.link(w1, W).link(w2, W).link(e1, E).link(e2, E);
    if (o.bar !== 0) b.poke(h, 90, {in: .55, len: o.bl ?? 1.2, t: o.pt ?? .6, c: C.orange}); return b; }},
  // L2 key on a bar: the bar in the top ring is the key of the big locked ring. It slides out to the right, but the
  // far ring blocks it: clear the right branch first, then the bar, then the lock opens.
  19: {name: 'Bolt', params: {pt: [.35, .4, .45], ln: [1.5, 1.65], fg: [300, 330, 0, 30]}, make(o = {}) { const b = new G(), Lk = b.at(-1, 1, C.blue);
    const T = b.at(0, 0, C.yellow), DL = b.at(-2, 2, C.green), DR = b.at(1, 1, C.orange); b.link(Lk, T).link(DL, Lk).link(DR, Lk);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan), fe = b.at(3, -1, C.purple), f = b.at(4, 0, C.red); b.link(tl, T).link(T, tr).link(fe, tr).link(f, fe); b.R[f].gap = o.fg ?? 0;
    const h = b.poke(T, 0, {in: .55, len: o.ln ?? 1.5, t: o.pt ?? .4, c: C.orange}); b.lock(Lk, h);
    const d1 = b.at(-3, 3, C.purple), d2 = b.at(2, 2, C.pink); b.link(d1, DL).link(d2, DR); return b; }},
  // T5 + M1 hard: the big gate ring holds both wings. The right wing has a knot (closed ring hooked by its neighbour);
  // the closed bomb ring below it breaks the knot if turned toward it; the other way it blows up the gate's wing ring.
  20: {name: 'Gatehouse', params: {ba: [140, 150, 160]}, make(o = {}) { const b = new G(), Gt = b.bigAt(0, 1, C.red);
    const T = b.at(0, 0, C.blue), DL = b.at(-2, 2, C.yellow), DR = b.at(2, 2, C.green); b.link(T, Gt).link(DL, Gt).link(DR, Gt);
    const tl = b.at(-1, -1, C.pink), tr = b.at(1, -1, C.cyan); b.link(tl, T).link(tr, T);
    const l1 = b.at(-3, 1, C.orange), l2 = b.at(-3, 3, C.purple); b.link(l1, DL).link(l2, DL);
    const K = b.at(3, 1, C.purple, {closed: true}), r1 = b.at(4, 0, C.pink); b.link(r1, K);
    const M = b.at(4, 2, C.orange, {closed: true}), r2 = b.at(5, 3, C.cyan); b.link(r2, M); if (o.ba !== -1) b.bomb(M, o.ba ?? 150);
    if (o.rr !== 0) { const rr = b.at(5, -1, C.yellow); b.link(rr, r1); }
    if (o.tt !== 0) { const tt = b.at(0, -2, C.green); b.link(tt, tl).link(tt, tr); }
    if (o.d2 !== 0) { const d2 = b.at(3, 3, C.blue); b.link(d2, DR); if (o.y !== 0) { const y1 = b.at(-2, 4, C.cyan), y2 = b.at(4, 4, C.pink); b.link(y1, l2).link(y2, d2); } } return b; }},
};
