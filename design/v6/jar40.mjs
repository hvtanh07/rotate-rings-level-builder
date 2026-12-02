// Levels 6-40 v6: keep the v5 layouts, make the jar queue a puzzle. The rings a jar-blind player frees first become traps:
// each gets a color of its own and its jar goes as late as the bot's line allows. node jar40.mjs n [K]
import fs from 'fs';
import {playtestFast, score, moves} from '../lib.mjs';
import {newGame, won, clearOrder, searchSolve, playMove, jarPiece} from '../../src/engine.js';
import {suggestTime, analyze} from '../../src/format.js';
import {blind} from './blind.mjs';
const D = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url)));
const n = +process.argv[2], K = +(process.argv[3] || (n <= 10 ? 1 : n <= 20 ? 2 : 3) + (n % 5 === 0 ? 1 : 0));
const lv0 = JSON.parse(JSON.stringify(D.levels[n - 1]));
const R = lv0.rings, pieces = R.map((r, i) => i).filter(i => jarPiece(R[i]));
// order the blind player frees pieces in (no jars: everything clears)
function blindOrder(lv) {
  let g = newGame(JSON.parse(JSON.stringify({...lv, jars: []}))); const out = [], seen = new Set();
  const on = x => x.locks.filter(L => L.on).length;
  for (let k = 0; k < 80 && !won(g); k++) {
    const l0 = on(g), a0 = g.alive.filter(Boolean).length;
    const ms = moves(g).filter(m => !seen.has(JSON.stringify(m.g.turn) + m.g.alive.join(''))); if (!ms.length) break;
    const rank = m => (on(m.g) < l0 || m.g.alive.filter(Boolean).length < a0 ? 0 : 1000) + Math.abs(m.delta);
    ms.sort((a, b) => rank(a) - rank(b)); const ng = ms[0].g; seen.add(JSON.stringify(ng.turn) + ng.alive.join(''));
    g.alive.forEach((a, i) => { if (a && !ng.alive[i] && jarPiece(R[i]) && !out.includes(i)) out.push(i); }); g = ng;
  }
  return out;
}
const bo = blindOrder(lv0), co = clearOrder(lv0);
const used = new Set(R.filter((r, i) => jarPiece(r)).map(r => r.colorIndex));
const free = [0, 1, 2, 3, 4, 5, 6, 7].filter(c => !used.has(c));
function build(traps) {
  const lv = JSON.parse(JSON.stringify(lv0));
  // a trap shares its color with no other piece: give it a free color, else keep its color and move the whole color late
  const late = [];
  traps.forEach((t, k) => { if (free[k] !== undefined) lv.rings[t].colorIndex = free[k]; late.push(lv.rings[t].colorIndex); });
  // connectors share their ring's color
  const {owner} = analyze(lv0); for (const [c, o] of Object.entries(owner)) lv.rings[c].colorIndex = lv.rings[o].colorIndex;
  const order = co.filter(i => !late.includes(lv.rings[i].colorIndex)).map(i => lv.rings[i].colorIndex);
  const lateOrder = co.filter(i => late.includes(lv.rings[i].colorIndex)).map(i => lv.rings[i].colorIndex);
  lv.jars = [...order, ...lateOrder].map(c => ({color: c, count: 1}));
  return lv;
}
const res = [];
const cand = bo.filter(i => isRing(R[i]) && co.indexOf(i) > 0);
function isRing(r) { return r.shape.type <= 1; }
// try trap sets: the first K blind-freed rings, then sliding windows
for (let s = 0; s + 1 <= cand.length && res.length < 6; s++) {
  const traps = cand.slice(s, s + K); if (traps.length < Math.min(K, cand.length)) break;
  const lv = build(traps), line = searchSolve(lv, 'block', 40000);
  if (!line) { console.error(n, 'traps', traps, 'no win'); continue; }
  const b = blind(lv), t = playtestFast(lv);
  res.push({traps, line: line.length, blind: b.won ? b.moves : 'lose', stuck: t.stuckRate, d: score(t), lv});
  console.error(n, 'traps', traps, 'win', line.length, 'blind', b.won ? b.moves : 'lose', 'stuck', t.stuckRate, 'd', score(t));
}
fs.writeFileSync(new URL(`./out/j${n}.json`, import.meta.url), JSON.stringify({n, K, bo, co, res}));
