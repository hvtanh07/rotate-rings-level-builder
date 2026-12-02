import fs from 'fs';
import {playtestFast, score} from '../lib.mjs';
import {JAR_RULE} from '../../src/engine.js';
const D = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url)));
const [a, b] = process.argv.slice(2).map(Number);
for (let n = a; n <= b; n++) {
  const lv = D.levels[n - 1], o = {n};
  for (const w of [false, true]) { JAR_RULE.solidWait = w; const r = playtestFast(lv, {runs: 60}); o[w ? 'on' : 'off'] = Math.round(r.stuckRate * 100) + (r.canWin ? '' : 'X') + ' d' + score(r); }
  console.log(JSON.stringify(o));
}
