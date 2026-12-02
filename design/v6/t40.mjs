// Levels 6-40 v6: v5 layout + K big trap rings on the hubs that hold the most; jars: trap colors last. node t40.mjs n [K]
import fs from 'fs';
import {playtestFast, score} from '../lib.mjs';
import {clearOrder, searchSolve, jarPiece} from '../../src/engine.js';
import {analyze, suggestTime} from '../../src/format.js';
import {blind} from './blind.mjs';
import {addTrap, holders, turnable, heldBy} from './trap.mjs';
const D = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url)));
const n = +process.argv[2], K = +(process.argv[3] || (n <= 10 ? 1 : n <= 25 ? 2 : 3));
const lv0 = JSON.parse(JSON.stringify(D.levels[n - 1]));
const used = new Set(lv0.rings.filter(jarPiece).map(r => r.colorIndex));
const free = [0, 1, 2, 3, 4, 5, 6, 7].filter(c => !used.has(c));
const hold = holders(lv0), tn = turnable(lv0);
// hubs: turnable at the start first, then by how much they hold
const bl0 = blind({...lv0, jars: []}).line.map(m => m.ring).filter((v, i, a) => a.indexOf(v) === i);
// a trap only bites when the hub holds at least 3 rings: with the hub they fill the 4 jars on screen while the trap waits
const MINH = +(process.env.MINH || 3);
const hubs = [...bl0.filter(i => hold[i] >= MINH), ...lv0.rings.map((r, i) => i).filter(i => hold[i] >= MINH && !bl0.includes(i)).sort((a, b) => hold[b] - hold[a])];
console.error(n, 'hubs', hubs.map(h => h + ':' + hold[h]).join(' '));
// jars: the pieces the trap hubs hold come first (they jam the slots while a trap waits), then the rest, traps last
function jarsFor(lv, late, hs) {
  const co = clearOrder(lv), c = i => lv.rings[i].colorIndex, dep = new Set();
  if (process.env.DEPFIRST !== '0') for (const h of hs) { for (const j of heldBy(lv, h)) dep.add(j); dep.add(h); }
  const notLate = co.filter(i => !late.includes(c(i)));
  return [...notLate.filter(i => dep.has(i)), ...notLate.filter(i => !dep.has(i)), ...co.filter(i => late.includes(c(i)))].map(i => ({color: c(i), count: 1}));
}
const res = [];
function attempt(hs) {
  let lv = lv0; const traps = [], late = [];
  for (let k = 0; k < hs.length; k++) {
    // the trap goes on the side the blind player turns this hub (its gap reaches the hook first)
    const bl = blind({...lv, jars: []}).line.find(m => m.ring === hs[k]), sides = bl ? [Math.sign(bl.delta)] : [1, -1];
    // a trap's color: a free color, else reuse one (then the whole color goes late)
    const col = free[k] ?? [...used][k];
    const t = addTrap(lv, hs[k], col, {sides}); if (!t) return null;
    lv = t.lv; traps.push(t.trap); late.push(col);
  }
  lv.jars = jarsFor(lv, late, hs);
  const line = searchSolve(lv, 'block', 40000); if (!line) return {hs, nowin: true};
  const b = blind(lv), t = playtestFast(lv);
  return {hs, traps, line: line.length, min: t.minMoves, blind: b.won ? b.moves : 'lose', stuck: t.stuckRate, d: score(t), lv};
}
const combos = [];
for (let a = 0; a < hubs.length && combos.length < 12; a++) {
  if (K === 1) { combos.push([hubs[a]]); continue; }
  for (let b2 = a + 1; b2 < hubs.length && combos.length < 12; b2++) {
    if (K === 2) { combos.push([hubs[a], hubs[b2]]); continue; }
    for (let c = b2 + 1; c < hubs.length && combos.length < 12; c++) combos.push([hubs[a], hubs[b2], hubs[c]]);
  }
}
for (const hs of combos) {
  const r = attempt(hs); if (!r) continue;
  if (r.nowin) { console.error(n, 'hubs', hs, 'no win'); continue; }
  res.push(r); console.error(n, 'hubs', hs, 'min', r.min, 'blind', r.blind, 'stuck', r.stuck, 'd', r.d);
  if (res.filter(x => x.blind === 'lose' || x.blind > x.min + 2).length >= 3) break;
}
fs.writeFileSync(new URL(`./out/t${n}.json`, import.meta.url), JSON.stringify({n, K, res}));
