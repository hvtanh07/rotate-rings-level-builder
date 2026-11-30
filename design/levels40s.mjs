// The 40 levels, v4 (2026-11-30): the reference style the user approved (portrait board filled with a picture of rings,
// short arms, free stubs, L and U bars with sleeves, bombs on bars) and the color-jar rule (GDD 1.1-1.2).
// 1-7, 12, 17 and 22 stay the small tutorials that each teach one rule (v3 levels). 8, 9 and 15 are the approved samples.
// The rest are grid pictures from design/gen.mjs (mask + seed) with the level's element added on top.
// Each entry: name, element, hard, rule, make() -> {b, tutorialRing}. Generated ones also keep spec (mask, seed, ...).
import {Lv, C, pol} from './lib.mjs';
import {LEVELS as V3} from './levels40.mjs';
import {SAMPLES} from './samples.mjs';
import {gridLevel} from './gen.mjs';
import fs from 'fs';
// chosen seed per level name (design/seeds4.json, picked by design/pick4.mjs from the seed search)
const SEEDS = (() => { try { return JSON.parse(fs.readFileSync(new URL('./seeds4.json', import.meta.url))); } catch { return {}; } })();

export const LEVELS = [];
const L = (o) => { const n = LEVELS.length + 1; if (o.spec && n >= 16) o.spec = {empty: o.hard ? 2 : 1, ...o.spec}; if (o.spec && SEEDS[o.name]) o.spec = {...o.spec, ...SEEDS[o.name]}; LEVELS.push(o); };
const old = (n, o = {}) => ({...V3[n - 1], ...o});
const sample = (k, o) => ({...SAMPLES[k], ...o});
// a generated picture: spec = gridLevel spec (mask, seed, stubs, extra, colors, r), add(g) puts the element on it
// gap offsets past the hook: short turns in breathers, long turns (free arms can jam: traps) in hard levels
const band = o => o.hard ? {lo: 30, hi: 100} : /^Breather/.test(o.rule) ? {lo: 8, hi: 35} : {lo: 15, hi: 60};
const gen = (o) => ({...o, spec: {...band(o), ...o.spec}, make() { const g = gridLevel({...band(o), ...o.spec, ...(this?.spec || {})}); if (o.add) o.add(g); if (g.lockReq) doLock(g, g.lockReq.pref);
  // empty rings (no color, GDD 1.2): they need no jar. Picked with their own random numbers, so the layout stays the same.
  const sp = {...band(o), ...o.spec, ...(this?.spec || {})};
  if (sp.empty) { let z = (sp.seed || 1) * 104729 % 2147483647 || 1; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647;
    const open = g.cells.map(([, , i]) => i).filter(i => !g.b.locks.some(([x, k]) => x === i || k === i) && !g.b.gears.some(([a, c]) => a === i || c === i));
    for (let k = 0; k < sp.empty && open.length; k++) g.b.R[open.splice(Math.floor(rnd() * open.length), 1)[0]].c = -1; }
  return {b: g.b, tutorialRing: -1}; }});

/* ---------- element helpers on a generated grid ---------- */
const OUT = {L: 180, R: 0, T: 90, B: 270};
// a straight bar run into the ring at cell (c, r) from outside, pinned as a sleeve: slide it out, then the ring turns
const pokeOut = (g, c, r, side, o = {}) => g.b.poke(g.cell(c, r), OUT[side], {c: o.c ?? C.purple, len: o.len ?? 1, side: o.side ?? 1, t: o.t});
// a knot: the two neighbour rings hook each other, no turn can free them; a bomb must clear one
const has = (g, a, b) => g.b.arms.some(([o, t]) => o === a && t === b);
const knot = (g, a, b) => { if (!has(g, a, b)) g.b.arm(a, b); if (!has(g, b, a)) g.b.arm(b, a); };
// meshed gears: no arm between the two (their teeth hold them together)
const gears = (g, a, b) => { g.b.arms = g.b.arms.filter(([o, t]) => !((o === a && t === b) || (o === b && t === a))); g.b.gear(a, b); return g; };
const at = (g, c, r) => g.cell(c, r);
// a knot of rings a and b, and a bomb on a neighbour of a, 45 degrees off the line to a: turned one way it hits the knot,
// the other way it hits the next neighbour (a decoy)
const knotBomb = (g, a, b) => {
  knot(g, a, b);
  const free = x => { const [c, r] = g.cells.find(([, , i]) => i === x); return [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([dc, dr]) => g.cell(c + dc, r + dr)).filter(n => n !== undefined && n !== a && n !== b && !g.b.R[n].closed).length; };
  if (!free(a) && free(b)) [a, b] = [b, a];
  const [ca, ra] = g.cells.find(([, , i]) => i === a), inKnot = i => g.b.arms.some(([o, t]) => g.b.arms.some(([o2, t2]) => o === t2 && t === o2 && (o === i || t === i)));
  // the bomb ring must get free without the knot: it may not wait (through its arms) on a or b
  const waits = (x, seen = new Set()) => { if (x === a || x === b) return true; if (seen.has(x)) return false; seen.add(x); return g.b.arms.some(([o, t]) => o === x && waits(t, seen)); };
  let ns = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([dc, dr]) => g.cell(ca + dc, ra + dr)).filter(n => n !== undefined && n !== b && !inKnot(n) && !g.b.bombs.some(([h]) => h === n) && !g.b.R[n].closed);
  // an arm between n and a sits on the bomb's path (a bomb is solid): n must not be linked to a
  const linked = n => g.b.arms.some(([o, t]) => (o === n && t === a) || (o === a && t === n));
  ns = ns.filter(n => !waits(n) || linked(n));
  const n = ns.filter(x => !linked(x))[0] ?? ns[(g.cells.length + a) % Math.max(1, ns.length)]; if (n === undefined) return;
  g.b.arms = g.b.arms.filter(([o, t]) => !((o === n && t === a) || (o === a && t === n)));
  if (waits(n)) return;
  if (!g.b.arms.some(([o, t]) => o === n || t === n)) g.b.pin(n, Math.atan2(g.b.R[n].y - g.b.R[a].y, g.b.R[n].x - g.b.R[a].x) * 180 / Math.PI);
  const A = g.b.R[a], N = g.b.R[n], ang = Math.atan2(A.y - N.y, A.x - N.x) * 180 / Math.PI;
  g.b.bomb(n, ((Math.round(ang + ((a + b) % 2 ? 45 : -45)) % 360) + 360) % 360);
};
// a lock the bot's own line can open: the locked ring is one that turns late, its key a ring that is gone just before
import {solve, newGame, playMove} from '../src/engine.js';
const autoLock = (g, pref) => { g.lockReq = {pref}; };
const doLock = (g, pref) => {
  const lv = g.b.build({id: 'x'}), sol = solve(lv, 'block', 400, 800); if (!sol.won) return;
  const gm = newGame(JSON.parse(JSON.stringify(lv))), first = {}, gone = {};
  sol.moves.forEach((m, k) => { if (first[m.ring] === undefined) first[m.ring] = k; playMove(gm, m.ring, m.delta); gm.alive.forEach((a, i) => { if (!a && gone[i] === undefined) gone[i] = k; }); });
  const rings = g.cells.map(([, , i]) => i).filter(i => !g.b.R[i].closed && first[i] !== undefined && !g.b.locks.some(([x]) => x === i));
  const X = pref !== undefined && rings.includes(pref) ? pref : rings.sort((a, b) => first[b] - first[a])[0]; if (X === undefined) return;
  const keys = g.cells.map(([, , i]) => i).filter(i => i !== X && gone[i] !== undefined && gone[i] < first[X]).sort((a, b) => gone[b] - gone[a]);
  if (keys.length) g.b.lock(X, keys[0]);
};

/* ---------- 1-7: tutorials (one rule each) ---------- */
L(old(1)); L(old(2)); L(old(3)); L(old(4)); L(old(5)); L(old(6)); L(old(7));

/* ---------- 8-11: bars in the picture ---------- */
L(sample(1, {element: 'Straight Bar + Pin', rule: 'L bars: a bar\'s leg can be in a ring\'s way'}));
L(sample(0, {element: 'Ring', rule: 'Breather: a tree of rings with stubs'}));
L(gen({name: 'House', element: 'Bar + Pin', hard: true, rule: 'Hard: a full house, two bars run into the walls',
  spec: {mask: ['.##.', '####', '#..#', '####', '####'], stubs: 4, extra: 1, colors: 5},
  add(g) { pokeOut(g, 0, 2, 'L'); pokeOut(g, 3, 2, 'R', {side: -1}); }}));
L(gen({name: 'Cup', element: 'Bar + Pin', rule: 'Breather: a cup with a bar in its handle',
  spec: {mask: ['#..#', '####', '.##.', '.##.'], stubs: 2, colors: 4},
  add(g) { pokeOut(g, 3, 1, 'R', {side: -1}); }}));

/* ---------- 12-16: Bomb ---------- */
L(old(12));
L(gen({name: 'Arrow', element: 'Bomb', rule: 'A knot in the arrow head: only a bomb clears it',
  spec: {mask: ['.##.', '####', '.##.', '.##.', '.##.'], stubs: 3, colors: 5},
  add(g) { knotBomb(g, at(g, 1, 0), at(g, 2, 0)); }}));
L(gen({name: 'Heart', element: 'Bar + Bomb', rule: 'A bar and a bomb: blow the knot, slide the bar',
  spec: {mask: ['##.##', '#####', '.###.', '..#..'], r: .78, stubs: 3, colors: 5},
  add(g) { knotBomb(g, at(g, 0, 0), at(g, 1, 0)); pokeOut(g, 4, 1, 'R', {side: -1}); }}));
L(sample(2, {hard: true, element: 'Bar + Bomb', rule: 'Hard: a U frame, a bomb bar between two knots, bars in the way of bars'}));
L(gen({name: 'Hourglass', element: 'Ring', rule: 'Breather: an hourglass of rings',
  spec: {mask: ['####', '.##.', '.##.', '####'], stubs: 3, extra: 1, colors: 4}}));

/* ---------- 17-21: Locked Ring ---------- */
L(old(17));
L(gen({name: 'Cross', element: 'Locked Ring', rule: 'The center is locked: its key is on an arm of the cross',
  spec: {mask: ['.##.', '####', '####', '.##.'], stubs: 3, colors: 5},
  add(g) { autoLock(g, at(g, 1, 1)); }}));
L(gen({name: 'Rocket', element: 'Locked Ring + Bar', rule: 'The key is on a bar: slide it out to open the lock',
  spec: {mask: ['.##.', '.##.', '####', '####', '#..#'], stubs: 3, colors: 5},
  add(g) { const h = pokeOut(g, 0, 2, 'L', {len: 1.4}); g.b.lock(at(g, 2, 1), h); }}));
L(gen({name: 'Butterfly', element: 'Lock + Bomb + Bar', hard: true, rule: 'Hard: two wings, a locked bomb, a knot',
  spec: {mask: ['##.##', '#####', '..#..', '#####', '##.##'], r: .78, stubs: 4, extra: 1, colors: 6},
  add(g) { knotBomb(g, at(g, 0, 0), at(g, 1, 0)); autoLock(g, at(g, 1, 1)); pokeOut(g, 4, 1, 'R', {side: -1}); }}));
L(gen({name: 'Frame', element: 'Ring', rule: 'Breather: a picture frame',
  spec: {mask: ['####', '#..#', '#..#', '####'], stubs: 4, colors: 4}}));

/* ---------- 22-25: Gear Ring (unlock 22) ---------- */
L(old(22));
L(gen({name: 'Mill', element: 'Gear Ring', rule: 'Two gears in the middle turn the other way',
  spec: {mask: ['.##.', '####', '.##.', '####'], stubs: 2, colors: 5},
  add(g) { gears(g, at(g, 1, 2), at(g, 2, 2)); }}));
L(gen({name: 'Train', element: 'Gear + Bar', rule: 'A gear wheel under a bar',
  spec: {mask: ['###.', '####', '####', '#..#'], stubs: 3, colors: 5},
  add(g) { gears(g, at(g, 0, 3), at(g, 0, 2)); pokeOut(g, 3, 3, 'R', {side: -1}); }}));
L(gen({name: 'Tower', element: 'All so far', hard: true, rule: 'Hard: a tall tower, every element',
  spec: {mask: ['.##.', '####', '####', '####', '####', '.##.'], stubs: 4, extra: 1, colors: 6},
  add(g) { knotBomb(g, at(g, 1, 0), at(g, 2, 0)); gears(g, at(g, 1, 3), at(g, 2, 3)); autoLock(g); pokeOut(g, 3, 4, 'R', {side: -1}); }}));

/* ---------- 26-30: everything ---------- */
L(gen({name: 'Flowerbed', element: 'Ring', rule: 'Breather: a bed of rings',
  spec: {mask: ['#.#.', '####', '.#.#', '####'], stubs: 3, colors: 5}}));
L(gen({name: 'Lantern', element: 'Lock + Gear', rule: 'The key holder is a gear',
  spec: {mask: ['.##.', '####', '####', '####', '.##.'], stubs: 3, colors: 5},
  add(g) { gears(g, at(g, 1, 1), at(g, 2, 1)); autoLock(g, at(g, 1, 3)); }}));
L(gen({name: 'Factory', element: 'Gear + Bar', rule: 'Gears and bars side by side',
  spec: {mask: ['####', '####', '#..#', '####'], stubs: 3, colors: 5},
  add(g) { gears(g, at(g, 1, 1), at(g, 2, 1)); pokeOut(g, 0, 2, 'L'); pokeOut(g, 3, 2, 'R', {side: -1}); }}));
L(gen({name: 'Twin knots', element: 'Bomb', rule: 'Two knots, two bombs: aim each one',
  spec: {mask: ['####', '####', '.##.', '####'], stubs: 3, colors: 5},
  add(g) { knotBomb(g, at(g, 0, 0), at(g, 1, 0)); knotBomb(g, at(g, 2, 3), at(g, 3, 3)); }}));
L(gen({name: 'Crown', element: 'Gear + Lock + Bomb', hard: true, rule: 'Hard: gears, a lock, a knot under the crown',
  spec: {mask: ['#.#.#', '#####', '#####', '#####', '#####', '.###.'], r: .78, stubs: 5, extra: 1, colors: 6, lo: 15, hi: 60},
  add(g) { gears(g, at(g, 1, 2), at(g, 2, 2)); autoLock(g); knotBomb(g, at(g, 1, 5), at(g, 2, 5)); knotBomb(g, at(g, 4, 0), at(g, 4, 1)); }}));

/* ---------- 31-35: everything ---------- */
L(gen({name: 'Arch', element: 'Bomb + Lock', rule: 'The bomb ring holds the key',
  spec: {mask: ['#..#', '####', '####', '#..#'], stubs: 3, colors: 5},
  add(g) { knotBomb(g, at(g, 0, 3), at(g, 0, 2)); autoLock(g, at(g, 3, 2)); }}));
L(gen({name: 'Diamond', element: 'All so far', rule: 'A diamond with a locked heart',
  spec: {mask: ['..#..', '.###.', '#####', '.###.', '..#..'], r: .78, stubs: 4, colors: 5},
  add(g) { autoLock(g, at(g, 2, 2)); gears(g, at(g, 1, 2), at(g, 1, 3)); pokeOut(g, 4, 2, 'R', {side: -1}); }}));
L(gen({name: 'Window', element: 'Ring + Bar', rule: 'Breather: a window with a bar',
  spec: {mask: ['####', '#..#', '####', '#..#', '####'], stubs: 3, colors: 5},
  add(g) { pokeOut(g, 0, 1, 'L'); }}));
L(gen({name: 'Robot', element: 'Gear + Bomb', rule: 'A bomb on a gear turns the other way',
  spec: {mask: ['.##.', '####', '.##.', '####', '#..#'], stubs: 3, colors: 6},
  add(g) { gears(g, at(g, 1, 2), at(g, 2, 2)); knotBomb(g, at(g, 3, 3), at(g, 3, 4)); }}));
L(gen({name: 'Fortress', element: 'Lock + Bomb + Gear', hard: true, rule: 'Hard: two knots, a locked bomb, gears',
  spec: {mask: ['#.#.#', '#####', '#####', '#####', '#####', '#####'], r: .78, stubs: 5, extra: 1, colors: 7},
  add(g) { knotBomb(g, at(g, 0, 0), at(g, 0, 1)); knotBomb(g, at(g, 4, 0), at(g, 4, 1)); autoLock(g); gears(g, at(g, 1, 2), at(g, 2, 2)); pokeOut(g, 0, 3, 'L'); }}));

/* ---------- 36-40: everything ---------- */
L(gen({name: 'Snake', element: 'Ring', rule: 'Breather: a long winding snake',
  spec: {mask: ['###.', '..#.', '.##.', '.#..', '.###', '...#'], stubs: 3, colors: 5}}));
L(gen({name: 'Spiral', element: 'All so far', rule: 'A spiral: the key is at the far end',
  spec: {mask: ['####', '...#', '##.#', '#..#', '####'], stubs: 3, colors: 6},
  add(g) { autoLock(g); gears(g, at(g, 3, 3), at(g, 3, 2)); pokeOut(g, 0, 4, 'L'); }}));
L(gen({name: 'Cage', element: 'Ring + Bar', rule: 'A cage of rings, bars in the sides',
  spec: {mask: ['####', '#..#', '#..#', '#..#', '####'], stubs: 4, colors: 5},
  add(g) { pokeOut(g, 0, 2, 'L'); pokeOut(g, 3, 2, 'R', {side: -1}); }}));
L(gen({name: 'Gear bridge', element: 'Gear + Bar + Bomb', rule: 'A row of gears: every other one turns the other way',
  spec: {mask: ['####', '####', '.##.', '####'], stubs: 3, colors: 5},
  add(g) { gears(g, at(g, 0, 1), at(g, 1, 1)); gears(g, at(g, 1, 1), at(g, 2, 1)); knotBomb(g, at(g, 0, 3), at(g, 1, 3)); }}));
L(gen({name: 'Palace', element: 'All', hard: true, rule: 'Finale: a palace with every rule',
  spec: {mask: ['##.##', '#####', '#####', '#####', '#####', '#####', '#.#.#'], r: .78, stubs: 6, extra: 2, colors: 8, lo: 15, hi: 60},
  add(g) { knotBomb(g, at(g, 0, 0), at(g, 1, 0)); knotBomb(g, at(g, 4, 5), at(g, 4, 6)); gears(g, at(g, 1, 2), at(g, 2, 2)); gears(g, at(g, 2, 4), at(g, 3, 4)); autoLock(g); pokeOut(g, 0, 3, 'L'); pokeOut(g, 4, 3, 'R', {side: -1}); }}));
