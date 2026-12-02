// Levels 1-5 v6: one big ring is the trap (its jar comes late); everything else is safe.
import fs from 'fs';
import {Lv, C, pol} from '../lib.mjs';
import {fullCheck, pressure} from './ev.mjs';
const S = 0.35, D = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const [x, y] = pol(D(b.R[i].r, o.r || 1), ang, {x: b.R[i].x, y: b.R[i].y}); return b.ring(x, y, o); };
// gap k of a level: o.gs[k] if given (sweep), else the default
const G = (o, k, d) => (o.gs && o.gs[k] !== undefined ? o.gs[k] : d);
const J = cs => cs.map(c => Array.isArray(c) ? {color: c[0], count: c[1]} : {color: c, count: 1});
export const L = {
  1: {name: 'Hang', make(o = {}) {
    const b = new Lv(), B = b.ring(0, 0, {r: 1.5, c: C.red, gap: 90}), H = nb(b, B, 250, {r: .85, c: C.yellow, gap: o.g ?? 345});
    b.arm(B, H);
    const p = [[170, C.blue], [250, C.green], [330, C.purple]].map(([a, c]) => { const k = nb(b, H, a, {r: .55, c, gap: a}); b.arm(k, H); return k; });
    return {b, trap: B, tut: H, jars: J([C.blue, C.green, C.purple, C.yellow, C.red])};
  }},
  // held chain: the big ring and a chain of small rings both hang on the small top hub
  2: {name: 'Chain', make(o = {}) {
    const b = new Lv(), A = b.ring(0, 2.2, {r: .8, c: C.yellow, gap: G(o, 0, 0)});
    const B = nb(b, A, 300, {r: 1.4, c: C.red, gap: G(o, 1, 0)});
    const M = nb(b, A, 200, {r: .7, c: C.cyan, gap: G(o, 2, 0)}), N = nb(b, M, 265, {r: .65, c: C.green, gap: G(o, 3, 90)}), P = nb(b, N, 300, {r: .55, c: C.pink, gap: G(o, 4, 0)});
    const Q = nb(b, M, 160, {r: .5, c: C.orange, gap: G(o, 5, 160)});
    b.arm(B, A).arm(M, A).arm(N, M).arm(P, N).arm(Q, M);
    return {b, trap: B, tut: A, jars: J([C.pink, C.orange, C.green, C.cyan, C.yellow, C.red])};
  }},
  // jar 0/2: two small hubs, each with two blue petals; the big ring hangs between them on both
  3: {name: 'Twins', make(o = {}) {
    const b = new Lv(), B = b.ring(0, .9, {r: 1.4, c: C.red, gap: G(o, 0, 90)});
    const H1 = nb(b, B, 230, {r: .8, c: C.yellow, gap: G(o, 1, 0)}), H2 = nb(b, B, 310, {r: .8, c: C.purple, gap: G(o, 2, 180)});
    const a1 = nb(b, H1, 180, {r: .55, c: C.blue, gap: G(o, 3, 180)}), a2 = nb(b, H1, 260, {r: .55, c: C.green, gap: G(o, 4, 260)});
    const b1 = nb(b, H2, 0, {r: .55, c: C.blue, gap: G(o, 5, 0)}), b2 = nb(b, H2, 280, {r: .55, c: C.green, gap: G(o, 6, 280)});
    b.arm(B, H1).arm(B, H2).arm(a1, H1).arm(a2, H1).arm(b1, H2).arm(b2, H2);
    return {b, trap: B, jars: J([[C.blue, 2], [C.green, 2], C.yellow, C.purple, C.red])};
  }},
  // solid parts: a row of three small rings; the middle one carries a stub that bumps, the big ring hangs under it
  4: {name: 'Row', make(o = {}) {
    const b = new Lv(), M = b.ring(0, 1.6, {r: .8, c: C.yellow, gap: G(o, 0, 270)});
    const Lr = nb(b, M, 180, {r: .75, c: C.cyan, gap: G(o, 1, 0)}), Rr = nb(b, M, 0, {r: .75, c: C.purple, gap: G(o, 2, 180)});
    const B = nb(b, M, 270, {r: 1.4, c: C.red, gap: G(o, 3, 90)});
    const l1 = nb(b, Lr, 120, {r: .5, c: C.blue, gap: G(o, 4, 120)}), l2 = nb(b, Lr, 220, {r: .5, c: C.green, gap: G(o, 5, 220)});
    const r1 = nb(b, Rr, 60, {r: .5, c: C.pink, gap: G(o, 6, 60)}), r2 = nb(b, Rr, 320, {r: .5, c: C.orange, gap: G(o, 7, 320)});
    b.arm(Lr, M).arm(Rr, M).arm(B, M).arm(l1, Lr).arm(l2, Lr).arm(r1, Rr).arm(r2, Rr);
    b.stub(M, G(o, 8, 90), .55);
    return {b, trap: B, jars: J([C.blue, C.green, C.pink, C.orange, C.cyan, C.purple, C.yellow, C.red])};
  }},
  // closed ring: the big closed ring hangs under the small top hub, which also holds a chain on each side
  5: {name: 'Closed', make(o = {}) {
    const b = new Lv(), H = b.ring(0, 2.3, {r: .8, c: C.yellow, gap: G(o, 0, 300)});
    const B = nb(b, H, 270, {r: 1.3, c: C.red, closed: true});
    const l1 = nb(b, H, 195, {r: .65, c: C.cyan, gap: G(o, 1, 0)}), l2 = nb(b, l1, 250, {r: .55, c: C.blue, gap: G(o, 2, 0)});
    const r1 = nb(b, H, 345, {r: .65, c: C.purple, gap: G(o, 3, 180)}), r2 = nb(b, r1, 290, {r: .55, c: C.blue, gap: G(o, 4, 0)});
    const l3 = nb(b, l1, 160, {r: .5, c: C.green, gap: G(o, 5, 160)}), r3 = nb(b, r1, 20, {r: .5, c: C.pink, gap: G(o, 6, 20)});
    b.arm(B, H).arm(l1, H).arm(l2, l1).arm(r1, H).arm(r2, r1).arm(l3, l1).arm(r3, r1);
    return {b, trap: B, jars: J([[C.blue, 2], C.green, C.pink, C.cyan, C.purple, C.yellow, C.red])};
  }},
};
if (process.argv[2]) {
  const n = +process.argv[2], T = L[n], {b, trap, tut, jars} = T.make(JSON.parse(process.argv[3] || '{}'));
  const lv = b.build({id: `level_${String(n).padStart(3, '0')}`, tier: 0, seed: 6000 + n, tutorialRing: tut}); lv.jars = jars;
  const o = JSON.parse(process.argv[3] || '{}');
  // o.jo: order of the jars before the trap's jar (indexes into the level's own list); the trap's jar stays last
  if (o.jo) { const t = lv.jars[lv.jars.length - 1], rest = lv.jars.slice(0, -1); lv.jars = [...o.jo.map(i => rest[i]), t]; }
  const r = fullCheck(lv, trap);
  if (!r.big && isFinite(r.min)) { const p = pressure(lv); r.ob = p.obvious && p.obvious.parked ? p.obviousCost : -1; }
  console.log(n, T.name, JSON.stringify({...r, other: r.other && r.other.slice(0, 4)}));
  fs.writeFileSync(new URL(`./out/l${n}.json`, import.meta.url), JSON.stringify({levels: [lv]}));
}
