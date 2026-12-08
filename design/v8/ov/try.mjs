// node try.mjs N id  -> try rotating part id around its host
import fs from 'fs';
import {overlaps, hostOf, spin} from './lib.mjs';
import {searchSolve} from '../../../src/engine.js';
import {check} from '../../../src/format.js';
import {playtestFast, score} from '../../lib.mjs';
const [n, ...ids] = process.argv.slice(2), L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[n - 1];
const warns = lv => check(lv).filter(p => p.lvl !== 'info').length;
const w0 = warns(lv0);
for (const id of ids) {
  const i = lv0.rings.findIndex(r => r.shape.id === id), h = hostOf(lv0, i);
  for (const D of (process.env.ALL ? (process.env.ALL === "pos" ? Array.from({length: 35}, (_, k) => 5 + 5 * k) : Array.from({length: 71}, (_, k) => -175 + 5 * k)) : [10, -10, 15, -15, 20, -20, 25, -25, 30, -30, 40, -40, 50, -50, 60, -60])) {
    const lv = JSON.parse(JSON.stringify(lv0)); spin(lv, i, h, D);
    const ov = overlaps(lv).filter(o => o.a === i || o.b === i), w = warns(lv);
    if (ov.length || w > w0) { continue; }
    const s = searchSolve(lv, 'block', +(process.env.CAP || 30000)); if (!s) continue;
    console.log(n, id, 'host', lv0.rings[h].shape.id, 'D', D, 'ok line', s.length, 'd', score(playtestFast(lv)), 'old', lv0.difficulty);
  }
}
