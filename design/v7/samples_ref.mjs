// Style samples after the user's 16 reference shots (2026-11-30): portrait board filled edge to edge,
// rings linked by short connectors, L- and U-shaped bars with sleeves, free stubs, closed rings and bombs.
// Board: x in about [-4.8, 4.8], y in about [-8, 8].
import {Lv, C, pol} from '../lib.mjs';
const S = 0.35, D = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const q = b.R[i], [x, y] = pol(D(q.r, o.r || 1), ang, q); return b.ring(x, y, o); };

export const SAMPLES = [];
const L = (o) => SAMPLES.push(o);

// 1. Easy: a tree of rings, one long chain and two closed rings at the root. Stubs make one turn bump.
L({name: 'Tree', make() {
  const b = new Lv(), r = .95, X = 2.25;
  const A = b.ring(-X, 5.6, {r, c: C.blue}), Bm = b.ring(0, 5.6, {r, c: C.green}), Cc = b.ring(X, 5.6, {r, c: C.red, closed: true});
  const E = b.ring(0, 3.35, {r, c: C.cyan}), F = b.ring(X, 3.35, {r, c: C.orange});
  const G = b.ring(-X, 1.1, {r, c: C.green}), H = b.ring(0, 1.1, {r, c: C.cyan});
  const I = b.ring(0, -1.15, {r, c: C.red}), J = b.ring(X, -1.15, {r, c: C.purple});
  const K1 = b.ring(-1.45, -3.2, {r, c: C.green, closed: true}), K2 = b.ring(1.45, -3.2, {r, c: C.purple, closed: true});
  b.arm(Bm, A).arm(Cc, Bm).arm(E, Bm).arm(F, E).arm(H, E).arm(G, H).arm(I, H).arm(J, I).arm(K1, I).arm(K2, I);
  b.stub(A, 150, .55).stub(J, 330, .55);
  return {b};
}});

// 2. Mid: two L bars run into ring gaps; each bar's leg is blocked by a ring that must go first.
L({name: 'Pipes', make() {
  const b = new Lv();
  const R1 = b.ring(-2, 3.4, {c: C.cyan, gap: 0}), R2 = b.ring(2.7, 3.9, {r: .9, c: C.purple}), R3 = b.ring(2.7, 1.55, {r: .9, c: C.green, gap: 270});
  const R4 = b.ring(-2, 1.05, {c: C.orange}), K = b.ring(-2, -1.3, {c: C.blue, closed: true});
  const R5 = b.ring(1.7, -3.2, {r: .9, c: C.red}), R6 = b.ring(-.55, -3.2, {r: .9, c: C.yellow});
  const Ba = b.bar([[-1.35, 3.4], [1.25, 3.4], [1.25, 5]], {c: C.orange}); b.pinBar(Ba, .5, 1, 0);
  const Bb = b.bar([[2.7, 1.0], [2.7, -1.35], [.8, -1.35]], {c: C.blue}); b.pinBar(Bb, .5, -1, 0);
  b.arm(R2, R3).arm(R4, R1).arm(K, R4).arm(R5, R6);
  b.stub(R6, 180, .55);
  return {b};
}});

// 3. Hard: a U frame holds the two towers, a bomb bar sits between two knots (only one is a real knot),
// and an L bar in the foundations waits for a straight bar to move.
L({name: 'Castle', make() {
  const b = new Lv(), X = 2.35;
  const Q = b.ring(0, 8, {r: .7, c: C.yellow, gap: 270}); b.pin(Q, 90);
  const T0 = b.ring(0, 5.2, {c: C.blue, closed: true}), TL = b.ring(-X, 5.2, {c: C.green, gap: 90}), TR = b.ring(X, 5.2, {c: C.orange, gap: 90});
  const U = b.bar([[-X, 5.55], [-X, 7.05], [X, 7.05], [X, 5.55]], {c: C.purple}); b.pinBar(U, .5, -1, 0);
  const ML = b.ring(-X, 2.85, {c: C.cyan}), MR = b.ring(X, 2.85, {c: C.purple});
  b.arm(T0, TL).arm(T0, TR).arm(TL, ML).arm(TR, MR);
  b.stub(ML, 300, .5).stub(MR, 240, .5);
  const KL = b.ring(-3.4, .2, {r: .9, c: C.red, closed: true}), KR = b.ring(3.4, .2, {r: .9, c: C.red, gap: 0});
  b.pin(KL, 270).pin(KR, 270);
  const bb = b.bar([[-1.9, .2], [1.9, .2]], {c: C.cyan}); b.pinBar(bb, .5, 1);
  b.barBomb(bb, 0).barBomb(bb, 1);
  const B1 = b.ring(-1.2, -2.2, {c: C.red}), B2 = b.ring(1.2, -2.2, {c: C.green});
  const B3 = b.ring(-1.2, -4.55, {c: C.cyan, closed: true}), B4 = b.ring(1.2, -4.55, {c: C.orange, gap: 0});
  b.arm(B1, B2).arm(B3, B1).arm(B2, B4);
  const Lb = b.bar([[1.55, -4.55], [3.6, -4.55], [3.6, -6.6]], {c: C.blue}); b.pinBar(Lb, .6, 1, 0);
  const V = b.bar([[4.3, -3.5], [4.3, -7]], {c: C.green}); b.pinBar(V, .3, 1);
  const B5 = b.ring(-1.2, -6.9, {r: .9, c: C.purple}); b.arm(B3, B5); b.stub(B5, 0, .55);
  return {b};
}});
