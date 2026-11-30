// For one v3 level: try jar orders other than the natural clear order; keep those the bot still wins.
import fs from 'fs';
import {playtestFast} from '../lib.mjs';
import {jarOrder} from '../../src/engine.js';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const [n, K = 14, seed = 1] = process.argv.slice(2).map(Number);
let s = seed * 9301 + n * 49297; const rnd = () => (s = (s * 233280 + 49297) % 2147483647) / 2147483647;
const lv = {...JSON.parse(JSON.stringify(L[n - 1])), jarGate: true};
const cap = n <= 10 ? 1 : 2;
const nat = jarOrder(lv, {cap});
const units = nat.flatMap(j => Array(j.count).fill(j.color));
const group = seq => { const out = []; for (const c of seq) { const t = out.at(-1); if (t && t.color === c && t.count < cap) t.count++; else out.push({color: c, count: 1}); } return out; };
const sig = js => js.map(j => j.color + 'x' + j.count).join(',');
const cands = new Map([[sig(nat), nat]]);
for (let t = 0; t < K * 6 && cands.size < K + 1; t++) {
  const u = [...units]; const kind = rnd();
  if (kind < 0.5) { for (let i = u.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [u[i], u[j]] = [u[j], u[i]]; } }
  else { const w = 2 + Math.floor(rnd() * Math.min(5, u.length - 1)), i = Math.floor(rnd() * (u.length - w + 1)); const seg = u.splice(i, w).reverse(); u.splice(i, 0, ...seg);
    if (rnd() < 0.5) { const a = Math.floor(rnd() * u.length), b = Math.floor(rnd() * u.length); const [x] = u.splice(a, 1); u.splice(b, 0, x); } }
  const js = group(u); cands.set(sig(js), js);
}
const ev = jars => { const x = {...JSON.parse(JSON.stringify(lv)), jars}; const t = playtestFast(x); return {jars, win: t.canWin, min: t.minMoves, stuck: t.stuckRate, d: +(2 * t.rings + 2.5 * t.minMoves + 40 * t.stuckRate).toFixed(1)}; };
const base = ev([]);
const res = [...cands.values()].map(ev);
fs.writeFileSync(new URL(`./out/g${n}.json`, import.meta.url), JSON.stringify({n, base, res}));
console.log(n, 'base', base.d, 'nat', res[0].d, 'of', res.length, 'wins', res.filter(r => r.win).map(r => r.d + '/s' + Math.round(r.stuck*100)).join(' '));
