import fs from 'fs';
import {playtestFast} from '../lib.mjs';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const [a, b] = process.argv.slice(2).map(Number);
for (let n = a; n <= b; n++) {
  const lv = L[n - 1];
  const t0 = Date.now();
  const nj = {...JSON.parse(JSON.stringify(lv)), jars: []};
  const rev = {...JSON.parse(JSON.stringify(lv)), jars: [...lv.jars].reverse()};
  const r = [nj, lv, rev].map(x => playtestFast(x));
  console.log(n, r.map(t => `${t.canWin ? 'W' : 'X'} m${t.minMoves} s${Math.round(t.stuckRate * 100)} d${t.difficulty ?? ''}`).join(' | '), Date.now() - t0 + 'ms');
}
