// Levels 1-5 v5: each level teaches one core rule, difficulty climbs steadily up to level 6 (d 29).
import fs from 'fs';
import {Lv, C, pol, playtestFast, score} from '../lib.mjs';
import {jarOrder} from '../../src/engine.js';
import {suggestTime} from '../../src/format.js';
const S = 0.35, D = (a, b) => a + b + S;
const at = (b, r, ang, c, o) => { const [x, y] = pol(r, ang, c); return b.ring(x, y, o); };
const ctr = (b, i) => ({x: b.R[i].x, y: b.R[i].y});
const nb = (b, i, ang, o = {}) => at(b, D(b.R[i].r, o.r || 1), ang, ctr(b, i), o);
export const TUT = [
 {name: 'First turn', rule: 'Turn a ring: a gap passing a hook frees it; a freed ring flies into the jar of its color', make() {
  const b = new Lv(), top = b.ring(0, 1.175, {c: C.blue, gap: 90}), bot = b.ring(0, -1.175, {c: C.orange, gap: 0});
  b.arm(top, bot); return {b, tutorialRing: bot};
 }},
 {name: 'Held', rule: 'A ring whose arm hooks another cannot turn; freeing one ring frees the next in the chain', make() {
  const b = new Lv(), a = b.ring(-2.2, 1.6, {c: C.green, gap: 135}), m = nb(b, a, -30, {c: C.blue, gap: 230}), e = nb(b, m, -45, {c: C.pink, gap: 300}), f = nb(b, e, 10, {r: .8, c: C.yellow, gap: 200});
  b.arm(a, m).arm(m, e).arm(e, f); return {b, tutorialRing: f};
 }},
 {name: 'Flower', rule: 'One turn frees many hooks; a ring with no jar of its color turns grey and waits for its jar', jars: 'late', make() {
  const b = new Lv(), c = b.ring(0, 0, {c: C.yellow, gap: 30});
  const P = [[90, C.pink], [18, C.purple], [306, C.cyan], [234, C.green], [162, C.orange]].map(([a, col]) => { const k = nb(b, c, a, {r: .7, c: col}); b.arm(k, c); return k; });
  b.arm(nb(b, P[2], 306, {r: .6, c: C.blue, gap: 306}), P[2]); return {b};
 }},
 {name: 'Swing', rule: 'Parts are solid: a free arm bumps, turn the other way; a jar 0/2 takes two rings', cap: 2, make() {
  const b = new Lv(), m = b.ring(0, 0, {c: C.cyan, gap: 300}), h = nb(b, m, 90, {c: C.orange, gap: 30}), q = nb(b, m, 0, {r: .75, c: C.yellow, gap: 90});
  const p = nb(b, h, 90, {r: .7, c: C.pink, gap: 0}), g = nb(b, m, 225, {r: .7, c: C.green, gap: 180}), g2 = nb(b, q, 300, {r: .6, c: C.green, gap: 240});
  b.arm(h, m).arm(m, q).arm(h, p).arm(g, m).arm(g2, q).arm(nb(b, p, 150, {r: .6, c: C.purple, gap: 150}), p); return {b};
 }},
 {name: 'Bridge', rule: 'A closed ring has no gap: free it from its neighbours', cap: 2, make() {
  const b = new Lv(), c = b.ring(0, 0, {c: C.red, closed: true}), l = nb(b, c, 180, {r: .85, c: C.blue}), r = nb(b, c, 0, {r: .85, c: C.blue});
  b.arm(c, l).arm(c, r);
  const gl = nb(b, l, 225, {r: .7, c: C.green});
  const y = nb(b, r, 45, {r: .7, c: C.yellow});
  b.arm(gl, l).arm(nb(b, r, 315, {r: .7, c: C.green}), r).arm(r, y).arm(nb(b, l, 135, {r: .7, c: C.pink}), l);
  b.arm(y, nb(b, y, 90, {r: .6, c: C.purple, gap: 270}));
  return {b};
 }},
];
const only = process.argv[2] ? [+process.argv[2]] : [1, 2, 3, 4, 5];
const out = {};
for (const n of only) {
  const T = TUT[n - 1], {b, tutorialRing} = T.make();
  const lv = b.build({id: `level_${String(n).padStart(3, '0')}`, tier: 0, seed: 4000 + n, tutorialRing});
  lv.jars = jarOrder(lv, {cap: T.cap || 1});
  // the petals beside the center's gap get the last jars: whichever way the center turns first, a freed petal has no jar and waits grey
  if (T.jars === 'late') lv.jars = [C.yellow, C.cyan, C.green, C.orange, C.pink, C.blue, C.purple].map(c => ({color: c, count: 1}));
  const t = playtestFast(lv); lv.difficulty = score(t); lv.timeLimit = suggestTime(lv.difficulty);
  out[n] = lv;
  console.log(n, T.name, 'd', lv.difficulty, 'rings', t.rings, 'min', t.minMoves, 'stuck', Math.round(t.stuckRate * 100), t.canWin ? 'W' : 'X', 'jars', JSON.stringify(lv.jars));
}
fs.writeFileSync(new URL('./out/tut' + (process.argv[2] || '') + '.json', import.meta.url), JSON.stringify(out));
