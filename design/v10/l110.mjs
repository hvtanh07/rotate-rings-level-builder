// v10 levels 1-10 on the lattice. make(o) returns the builder; o.G = gap overrides by ring index (sweeps).
import {G, C} from './lat.mjs';
export const L = {
  // tutorial: one clip. Turn the cyan ring until its gap lets the pink clip go.
  1: {name: 'Clip', make() { const b = new G(), a = b.at(-1, 0, C.pink), z = b.at(1, 0, C.cyan); b.link(a, z); return b; }},
  // order: blue hangs on yellow, red hangs on blue. Free blue first (turn yellow), then blue lets red go.
  2: {name: 'Chain', make() { const b = new G(), r = b.at(-2, 0, C.red), u = b.at(0, 0, C.blue), y = b.at(1, 1, C.yellow); b.link(r, u).link(u, y); return b; }},
  // closed ring: it has no gap, so it can only hang on others and leaves when they let it go.
  3: {name: 'Steps', make() { const b = new G(), s = b.at(-3, -1, C.blue, {closed: true}), p = b.at(-2, 0, C.pink), g = b.at(-1, 1, C.green), h = b.at(1, 1, C.orange, {closed: true});
    b.link(s, p).link(p, g).link(h, g); return b; }},
  // one turn, two clips: both top rings hang on the middle bottom ring.
  4: {name: 'Pyramid', make() { const b = new G(), t = b.at(0, 0, C.purple), l = b.at(-1, 1, C.red), r = b.at(1, 1, C.blue), bl = b.at(-2, 2, C.yellow), bm = b.at(0, 2, C.green), br = b.at(2, 2, C.orange);
    b.link(t, l).link(t, r).link(l, bm).link(r, bm).link(bl, l).link(br, r); return b; }},
  // tower: a zigzag column, two short branches. Read it from the bottom ring up.
  5: {name: 'Tower', make() { const b = new G(), c = [[0, 0], [1, 1], [0, 2], [1, 3], [0, 4]].map(([x, y], k) => b.at(x, y, [C.pink, C.blue, C.yellow, C.green, C.cyan][k]));
    for (let k = 0; k < 4; k++) b.link(c[k], c[k + 1]);
    const l = b.at(-2, 0, C.orange), r = b.at(3, 1, C.red), q = b.at(-1, 3, C.purple); b.link(l, c[0]).link(r, c[1]).link(q, c[3]); return b; }},
  // T2 turn the long way: the hub's stub hits a neighbour on the short way round.
  6: {name: 'Crank', params: {s: [0, 30, 90, 150, 210, 240, 270, 330]}, make(o = {}) { const b = new G(), h = b.at(0, 0, C.yellow);
    const w = b.at(-2, 0, C.blue), ne = b.at(1, -1, C.green), se = b.at(1, 1, C.pink);
    for (const k of [w, ne, se]) b.link(k, h);
    const n1 = b.at(2, -2, C.cyan), s1 = b.at(2, 2, C.purple); b.link(n1, ne).link(s1, se);
    if (o.w1) b.link(b.at(-3, 1, C.orange), w);
    if (o.s !== -1) b.stub(h, o.s ?? 270, o.sl ?? .3); return b; }},
  // B1 bar tutorial: a bar pokes into the right ring through its gap; slide it out, then the ring can turn.
  7: {name: 'Latch', params: {pt: [.6, .7, .8]}, make(o = {}) { const b = new G();
    const a = b.at(-2, 0, C.red), m = b.at(0, 0, C.yellow), z = b.at(2, 0, C.blue), d1 = b.at(-1, 1, C.green), d2 = b.at(1, 1, C.cyan), u1 = b.at(-1, -1, C.pink), u2 = b.at(1, -1, C.orange);
    b.link(a, m).link(u1, m).link(u2, z).link(m, z).link(d1, a).link(d2, z);
    b.poke(z, 0, {in: .55, len: 1.1, t: o.pt ?? .7, c: C.purple}); return b; }},
  // T6 closed ring holds four rings with its own clips; it leaves last.
  8: {name: 'Heart', make() { const b = new G(), c = b.at(0, 0, C.purple, {closed: true});
    const w = b.at(-2, 0, C.blue), e = b.at(2, 0, C.yellow), sw = b.at(-1, 1, C.cyan), se = b.at(1, 1, C.green);
    for (const k of [w, e, sw, se]) b.link(c, k);
    const nw = b.at(-1, -1, C.red), ne = b.at(1, -1, C.orange), b1 = b.at(0, 2, C.pink), w1 = b.at(-3, -1, C.green), e1 = b.at(3, -1, C.blue);
    b.link(nw, w).link(ne, e).link(b1, sw).link(b1, se).link(w1, w).link(e1, e); return b; }},
  // T4 one turn, many clips: four rings hang on the top half of the middle ring; one long turn lets all of them go.
  9: {name: 'Fan', make() { const b = new G(), h = b.at(0, 0, C.yellow);
    const ks = [[-2, 0, C.blue], [-1, -1, C.green], [1, -1, C.pink], [2, 0, C.cyan]].map(([x, y, c]) => b.at(x, y, c));
    for (const k of ks) b.link(k, h);
    const t1 = b.at(-3, -1, C.orange), t2 = b.at(0, -2, C.red), t3 = b.at(3, -1, C.purple), s1 = b.at(-1, 1, C.purple), s2 = b.at(1, 1, C.orange);
    b.link(t1, ks[0]).link(t2, ks[1]).link(t2, ks[2]).link(t3, ks[3]).link(s1, ks[0]).link(s2, ks[3]); return b; }},
  // T5 gate + B2 (hard): the gate holds a wing on each side; it also hangs on the right wing, so the right side goes first,
  // and a bar pokes into the left wing: it slides out only when the far ring turns its gap to it.
  10: {name: 'Gate', params: {pt: [.4, .5, .6], ln: [1.5, 1.65], fg: [150, 180, 210, 240, 270]}, make(o = {}) { const b = new G(), g = b.at(0, 0, C.yellow);
    const l = b.at(-2, 0, C.blue), r = b.at(2, 0, C.red); b.link(g, l).link(g, r);
    const l1 = b.at(-1, -1, C.green), l2 = b.at(-1, 1, C.pink), r1 = b.at(1, -1, C.orange), r2 = b.at(1, 1, C.green);
    b.link(l1, l).link(l2, l).link(r1, r).link(r2, r);
    const t = b.at(0, -2, C.cyan), u = b.at(0, 2, C.purple); b.link(t, l1).link(t, r1).link(u, l2).link(u, r2);
    // B2: bar pokes out of the left wing across an empty cell; the far ring f blocks its slide until f is gone
    const k = b.at(-3, -1, C.yellow), fl = b.at(-5, -1, C.cyan), f = b.at(-6, 0, C.red); b.link(l1, k).link(fl, k).link(f, fl); b.R[f].gap = o.fg ?? 210;
    b.poke(l, 180, {in: .55, len: o.ln ?? 1.5, t: o.pt ?? .6, c: C.orange}); return b; }},
};
