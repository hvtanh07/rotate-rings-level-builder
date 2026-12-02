// random gap sweep for one level of l15: node sweep.mjs n tries seed nGaps
import {execFileSync} from 'child_process';
import fs from 'fs';
const [n, tries, seed, k, nj] = process.argv.slice(2).map(Number); let s = seed;
const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const res = [];
for (let t = 0; t < tries; t++) {
  const gs = Array.from({length: k}, () => Math.floor(rnd() * 24) * 15);
  if (process.env.FIX) for (const f of process.env.FIX.split(",")) { const [i, vals] = f.split(":"); const vs = vals.split("|").map(Number); gs[+i] = vs[Math.floor(rnd() * vs.length)]; }
  const jo = Array.from({length: nj}, (_, i) => i); for (let i = nj - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [jo[i], jo[j]] = [jo[j], jo[i]]; }
  let out; try { out = execFileSync('node', ['design/v6/l15.mjs', String(n), JSON.stringify({gs, jo})], {timeout: 60000}).toString(); } catch { continue; }
  const r = JSON.parse(out.slice(out.indexOf('{')));
  if (r.big || r.min === Infinity) continue;
  res.push({gs, jo, ...r});
}
res.sort((a, b) => (Math.min(b.ob ?? -1, 3) - Math.min(a.ob ?? -1, 3)) || (b.other.length === 0) - (a.other.length === 0) || Math.min(b.maxTrapCost, 4) - Math.min(a.maxTrapCost, 4) || b.firstChoices - a.firstChoices || b.min - a.min);
fs.writeFileSync(`design/v6/out/sw${n}_${seed}.json`, JSON.stringify(res));
for (const r of res.slice(0, 5)) console.log(n, JSON.stringify(r.gs), JSON.stringify(r.jo), 'min', r.min, 'choices', r.firstChoices, 'trapBad', r.trapBad, 'other', r.other.length, 'cost', r.maxTrapCost, 'ob', r.ob, 'dead', r.dead);
