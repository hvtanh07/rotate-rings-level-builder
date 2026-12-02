// Levels 6-40 v6: v5 layout + a trap module below it (big ring on a small hub). node m40.mjs n [kind] [variant]
import fs from 'fs';
import {playtestFast, score} from '../lib.mjs';
import {clearOrder, searchSolve, jarPiece} from '../../src/engine.js';
import {check} from '../../src/format.js';
import {bounds} from '../../src/render.js';
import {blind} from './blind.mjs';
import {makeModule, graft} from './module.mjs';
const D = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url)));
const n = +process.argv[2], KINDS = ['hang', 'fan', 'chain'];
const lv0 = JSON.parse(JSON.stringify(D.levels[n - 1]));
const mainCols = lv0.rings.filter(jarPiece).map(r => r.colorIndex);
const freq = c => mainCols.filter(x => x === c).length;
const all = [0, 1, 2, 3, 4, 5, 6, 7];
export function variant(v) {
  let s = 1000 * n + v; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const kind = process.argv[3] ? process.argv[3] : KINDS[(n + v) % 3];
  // trap color: one the main layout uses least (best: not at all)
  const trapC = [...all].sort((a, b) => freq(a) - freq(b) || rnd() - .5)[0];
  const others = all.filter(c => c !== trapC).sort(() => rnd() - .5);
  const cols = [others[0], trapC, others[1], others[2], others[3], others[4]];
  const where = ['below', 'above'][v % 2];
  // the big ring points at the main layout, so it sits in the middle of the board
  const rot = {below: 90, above: 270, left: 0, right: 180}[where] + (rnd() - .5) * 40, side = rnd() < .5 ? 1 : -1;
  const M = makeModule(kind, {rot, side, cols, gapOff: 18 + Math.floor(rnd() * 16), spread: .9 + rnd() * .25});
  const lvM = M.b.build({id: 'm', tier: 0, seed: 1});
  const bm = bounds(lvM), b0 = bounds(lv0);
  // place the module next to the main layout: the side away from where its big ring points is towards the layout
  const cx = b => b.x + b.w / 2 + (rnd() - .5) * 1.2, cy = b => b.y + b.h / 2, gap = -0.6;
  let dx = 0, dy = 0;
  if (where === 'below') { dx = cx(b0) - cx(bm); dy = b0.y - (bm.y + bm.h) - gap; }
  if (where === 'above') { dx = cx(b0) - cx(bm); dy = b0.y + b0.h - bm.y + gap; }
  if (where === 'left') { dy = cy(b0) - cy(bm); dx = b0.x - (bm.x + bm.w) - gap; }
  if (where === 'right') { dy = cy(b0) - cy(bm); dx = b0.x + b0.w - bm.x + gap; }
  const {lv, map} = graft(lv0, lvM, dx, dy);
  const hub = map[M.hub], trap = map[M.trap], small = M.small.map(i => map[i]);
  if (check(lv).some(p => p.lvl === 'bad')) return {v, bad: check(lv).filter(p => p.lvl === 'bad').map(p => p.text).slice(0, 2)};
  const co = clearOrder(lv), mod = new Set([hub, trap, ...small]);
  const mainOrder = co.filter(i => !mod.has(i));
  const smallOrder = co.filter(i => small.includes(i));
  const q = [...smallOrder, hub, ...mainOrder.slice(0, 2), trap, ...mainOrder.slice(2)];
  lv.jars = q.map(i => ({color: lv.rings[i].colorIndex, count: 1}));
  lv.id = lv0.id;
  return {v, kind, where, lv, hub, trap};
}
const res = [];
const V0 = +(process.env.VSTART || 0);
for (let v = V0; v < V0 + +(process.argv[4] || 4); v++) {
  const r = variant(v);
  if (r.bad) { console.error(n, 'v', v, 'bad', r.bad); continue; }
  const line = searchSolve(r.lv, 'block', 40000);
  if (!line) { console.error(n, 'v', v, r.kind, r.where, 'no win'); continue; }
  const b = blind(r.lv), t = playtestFast(r.lv);
  res.push({...r, min: t.minMoves, blind: b.won ? b.moves : 'lose', stuck: t.stuckRate, d: score(t)});
  console.error(n, 'v', v, r.kind, r.where, 'min', t.minMoves, 'blind', b.won ? b.moves : 'lose', 'stuck', t.stuckRate, 'd', score(t));
}
fs.writeFileSync(new URL(`./out/m${n}${V0 ? "_" + V0 : ""}.json`, import.meta.url), JSON.stringify({n, res}));
