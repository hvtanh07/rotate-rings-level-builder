// GDD jar rule: try delaying each jar (move it later in the queue) so a ring the player frees early has to wait on the board.
import fs from 'fs';
import {playtestFast} from '../lib.mjs';
import {jarOrder} from '../../src/engine.js';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const n = +process.argv[2];
const lv = JSON.parse(JSON.stringify(L[n - 1]));
const cap = +(process.env.CAP || (n <= 10 ? 1 : 2));
const nat = jarOrder(lv, {cap});
const sig = js => js.map(j => j.color + 'x' + j.count).join(',');
const cands = new Map([[sig(nat), nat]]);
for (let k = 0; k < nat.length; k++) for (const to of [nat.length - 1, Math.min(nat.length - 1, k + 4)]) {
  if (to <= k) continue; const js = nat.map(j => ({...j})); const [x] = js.splice(k, 1); js.splice(to, 0, x); cands.set(sig(js), js);
}
const ev = jars => { const t = playtestFast({...JSON.parse(JSON.stringify(lv)), jars}); return {jars, win: t.canWin, min: t.minMoves, stuck: t.stuckRate, d: +(2 * t.rings + 2.5 * t.minMoves + 40 * t.stuckRate).toFixed(1)}; };
let res = [...cands.values()].map(ev);
// pair the two best single delays
const good = res.slice(1).filter(r => r.win && r.d > res[0].d).sort((a, b) => b.d - a.d);
fs.writeFileSync(new URL(`./out/d${process.env.CAP || ""}${n}.json`, import.meta.url), JSON.stringify({n, res}));
console.log(n, 'nat', res[0].d, 'of', res.length, 'win', res.filter(r => r.win).length, 'better', good.map(r => r.d + '/s' + Math.round(r.stuck * 100)).slice(0, 6).join(' '));
