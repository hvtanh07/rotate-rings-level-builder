import fs from 'fs';
import {playtestFast, score} from '../lib.mjs';
import {JAR_RULE} from '../../src/engine.js';
const D = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url)));
const [a, b] = process.argv.slice(2).map(Number);
for (let n = a; n <= b; n++) {
  const lv = D.levels[n - 1], o = {n, colors: new Set(lv.jars.map(j => j.color)).size, jars: lv.jars.length};
  for (const t of [1, 2, 3]) { JAR_RULE.tray = t; const r = playtestFast(lv, {runs: 60}); o['t' + t] = Math.round(r.stuckRate * 100) + (r.canWin ? '' : 'X'); }
  console.log(JSON.stringify(o));
}
