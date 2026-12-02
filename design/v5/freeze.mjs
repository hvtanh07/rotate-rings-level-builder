// stuck rate of random play with and without the freeze rule, per level
import fs from 'fs';
import {playtestFast, score} from '../lib.mjs';
import {JAR_RULE as RULES} from '../../src/engine.js';
const D = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url)));
const [a, b] = process.argv.slice(2).map(Number);
for (let n = a; n <= b; n++) {
  const lv = D.levels[n - 1];
  RULES.freeze = false; const t0 = playtestFast(lv, {runs: 60});
  RULES.freeze = true; const t1 = playtestFast(lv, {runs: 60});
  console.log(JSON.stringify({n, d0: score(t0), d1: score(t1), s0: t0.stuckRate, s1: t1.stuckRate, w1: t1.canWin, min0: t0.minMoves, min1: t1.minMoves}));
}
