// v7 level n: base layout (v5, or a new one) + one or two trap modules of varied shape. node gen.mjs n count [start]
import fs from 'fs';
import {playtestFast, score} from '../lib.mjs';
import {clearOrder, searchSolve, jarPiece} from '../../src/engine.js';
import {check} from '../../src/format.js';
import {bounds} from '../../src/render.js';
import {blind} from '../v6/blind.mjs';
import {graft} from '../v6/module.mjs';
import {makeModule2, FAMILIES} from './mod.mjs';
import {base} from './bases.mjs';
import {addTrap, holders, heldBy} from '../v6/trap.mjs';
const n = +process.argv[2], N = +(process.argv[3] || 6), V0 = +(process.argv[4] || 0);
const FAM = process.env.FAM ? process.env.FAM.split(',') : FAMILIES;
const KS = process.env.K ? process.env.K.split(',').map(Number) : [3, 4];
const TWO = process.env.TWO === '1', SM = process.env.SMALL === '1';
const lv0 = base(n);
const all = [0, 1, 2, 3, 4, 5, 6, 7];
// board frame (the reference board is about 9.6 x 16): a level may not be longer than this
export const MAXW = 12, MAXH = 17;
function place(lv0, lvM, where, rnd) {
  const bm = bounds(lvM), bb = bounds(lv0), j = () => (rnd() - .5) * 1.2, gap = -0.6;
  const cx = bb.x + bb.w / 2, cy = bb.y + bb.h / 2;
  const sx = {L: -1, R: 1}[where.slice(-1)] || 0, w0 = where.replace(/[LR]$/, '');
  let dx = 0, dy = 0;
  const hx = sx ? cx + sx * .15 - (sx < 0 ? bm.x + bm.w : bm.x) : cx + j() - (bm.x + bm.w / 2);
  if (w0 === 'below') { dx = hx; dy = bb.y - (bm.y + bm.h) - gap; }
  if (w0 === 'above') { dx = hx; dy = bb.y + bb.h - bm.y + gap; }
  if (w0 === 'left') { dy = cy + j() - (bm.y + bm.h / 2); dx = bb.x - (bm.x + bm.w) - gap; }
  if (w0 === 'right') { dy = cy + j() - (bm.y + bm.h / 2); dx = bb.x + bb.w - bm.x + gap; }
  return [dx, dy];
}
const ROT = {below: 90, above: 270, left: 0, right: 180};
export function variant(v) {
  let s = 7919 * n + 104729 * v + 13; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) rnd();
  const b0 = bounds(lv0), maxW = Math.max(MAXW, b0.w + .5);
  const opts0 = TWO ? [['belowL', 'belowR'], ['aboveL', 'aboveR'], ['below', 'above'], ['left', 'right'], ['belowL', 'aboveR'], ['left', 'below'], ['right', 'above']]
    : [['below'], ['above'], ['left'], ['right'], ['belowL'], ['belowR'], ['aboveL'], ['aboveR']];
  const opts = opts0.sort(() => rnd() - .5);
  if (process.env.INLINE === '1' || rnd() < .2) return inline(v, rnd, []);
  const famA = FAM[Math.floor(rnd() * FAM.length)], famB = FAM.filter(f => f !== famA)[Math.floor(rnd() * (FAM.length - 1))] || famA;
  const ks = [KS[Math.floor(rnd() * KS.length)], KS[Math.floor(rnd() * KS.length)]];
  const seed = s, why = [];
  for (const places of opts) {
    s = seed; let lv = JSON.parse(JSON.stringify(lv0)); const mods = [];
    for (const [mi, where] of places.entries()) {
      const fam = mi ? famB : famA, k = ks[mi], w0 = where.replace(/[LR]$/, '');
      const mainCols = lv.rings.filter(jarPiece).map(r => r.colorIndex), freq = c => mainCols.filter(x => x === c).length;
      const trapC = [...all].sort((a, b) => freq(a) - freq(b) || rnd() - .5)[0];
      const others = all.filter(c => c !== trapC).sort(() => rnd() - .5);
      const rot = ROT[w0] + (rnd() - .5) * 40, side = rnd() < .5 ? 1 : -1;
      const M = makeModule2(fam, k, {rot, side, cols: [others[0], trapC, ...others.slice(1)], rnd, rTrap: +(SM ? .95 + rnd() * .15 : 1.1 + rnd() * .35).toFixed(2), rHub: +(SM ? .55 + rnd() * .12 : .65 + rnd() * .25).toFixed(2)});
      const lvM = M.b.build({id: 'm', tier: 0, seed: 1});
      const [dx, dy] = place(lv0, lvM, where, rnd);
      const g = graft(lv, lvM, dx, dy); lv = g.lv;
      mods.push({fam, k, where, hub: g.map[M.hub], trap: g.map[M.trap], small: M.small.map(i => g.map[i])});
    }
    const B = bounds(lv); if (B.w > maxW || B.h > MAXH) { why.push(places.join('+') + ' ' + B.w.toFixed(1) + 'x' + B.h.toFixed(1)); continue; }
    const bad = check(lv).filter(p => p.lvl === 'bad'); if (bad.length) { why.push(places.join('+') + ' ' + bad[0].text.slice(0, 40)); continue; }
    return finish(v, lv, mods);
  }
  return inline(v, rnd, why);
}
// trap inside the layout: a big ring hangs on a base ring that holds others (no module, the board stays small)
function inline(v, rnd, why) {
  const hold = holders(lv0), b0 = bounds(lv0), maxW = Math.max(MAXW, b0.w + .5);
  const bo = blind({...lv0, jars: []}).line.map(m => m.ring).filter((x, i, a) => a.indexOf(x) === i);
  const hubs = lv0.rings.map((r, i) => i).filter(i => hold[i] >= 2).sort((a, b) => (bo.indexOf(a) + 1 || 99) - (bo.indexOf(b) + 1 || 99) + (rnd() - .5) * 6);
  const used = lv0.rings.filter(jarPiece).map(r => r.colorIndex), freq = c => used.filter(x => x === c).length;
  for (const H of hubs) {
    const col = [...all].sort((a, b) => freq(a) - freq(b) || rnd() - .5)[0];
    const t = addTrap(lv0, H, col, {sides: rnd() < .5 ? [1, -1] : [-1, 1]}); if (!t) continue;
    const B = bounds(t.lv); if (B.w > maxW || B.h > MAXH) continue;
    const lv = t.lv, co = clearOrder(lv), dep = new Set([...heldBy(lv, H), H]), c = i => lv.rings[i].colorIndex;
    const notLate = co.filter(i => c(i) !== col);
    lv.jars = [...notLate.filter(i => dep.has(i)), ...notLate.filter(i => !dep.has(i)), ...co.filter(i => c(i) === col)].map(i => ({color: c(i), count: 1}));
    lv.id = `level_${String(n).padStart(3, '0')}`;
    return {v, mods: [{fam: 'inline', k: hold[H], where: 'in'}], lv};
  }
  return {v, bad: why.slice(0, 3)};
}
function finish(v, lv, mods) {
  // jars: module rings (small, then hub) first, then main rings; each trap after its module and two main rings
  const co = clearOrder(lv), inMod = new Set(mods.flatMap(m => [m.hub, m.trap, ...m.small]));
  const mainOrder = co.filter(i => !inMod.has(i));
  let q = [...mods.flatMap(m => [...co.filter(i => m.small.includes(i)), m.hub]), ...mainOrder];
  for (const [j, m] of mods.entries()) q.splice(Math.min(q.length, q.indexOf(m.hub) + 3 + j * 2), 0, m.trap);
  lv.jars = q.map(i => ({color: lv.rings[i].colorIndex, count: 1}));
  lv.id = `level_${String(n).padStart(3, '0')}`;
  return {v, mods: mods.map(({fam, k, where}) => ({fam, k, where})), lv};
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const res = [];
  for (let v = V0; v < V0 + N; v++) {
    const r = variant(v);
    if (r.bad) { console.error(n, 'v', v, 'bad', r.bad); continue; }
    const tag = r.mods.map(m => `${m.fam}${m.k}/${m.where}`).join('+');
    const line = searchSolve(r.lv, 'block', 40000);
    if (!line) { console.error(n, 'v', v, tag, 'no win'); continue; }
    const b = blind(r.lv), t = playtestFast(r.lv);
    res.push({...r, min: t.minMoves, blind: b.won ? b.moves : 'lose', stuck: t.stuckRate, d: score(t)});
    console.error(n, 'v', v, tag, 'min', t.minMoves, 'blind', b.won ? b.moves : 'lose', 'stuck', t.stuckRate, 'd', score(t));
  }
  const f = new URL(`./out/g${n}_${V0}${process.env.TAG || ''}.json`, import.meta.url);
  fs.writeFileSync(f, JSON.stringify({n, res}));
}
