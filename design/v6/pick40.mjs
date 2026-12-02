// pick a variant per level 11-40 from out/m{n}.json: most jar pressure, kind varies, sawtooth difficulty
import fs from 'fs';
const HARD = {15: 1, 20: 3, 25: 2, 30: 1, 35: 1, 40: +(process.env.V40 ?? 2)};
const load = n => { const f = new URL(`./out/m${n}.json`, import.meta.url); const r = JSON.parse(fs.readFileSync(f)).res;
  for (const x of fs.readdirSync(new URL('./out/', import.meta.url)).filter(x => x.startsWith(`m${n}_`) && x.endsWith('.json')))
    r.push(...JSON.parse(fs.readFileSync(new URL('./out/' + x, import.meta.url))).res);
  return r; };
const press = r => r.blind === 'lose' ? 12 : Math.min(r.blind - r.min, 11);
const out = {}; let prev = null;
for (let n = 11; n <= 40; n++) {
  const rs = load(n);
  const nextHard = Math.ceil(n / 5) * 5, cap = n % 5 ? (HARD[nextHard] != null ? (load(nextHard).find(r => r.v === HARD[nextHard])?.d ?? 99) - 3 : 99) : 999;
  let pick;
  if (n % 5 === 0) pick = rs.find(r => r.v === HARD[n]);
  else pick = rs.filter(r => r.d <= cap).sort((a, b) => press(b) - press(a) - (a.kind === prev?.kind ? -2 : 0) + (b.kind === prev?.kind ? -2 : 0) || b.d - a.d)[0] || rs.sort((a, b) => a.d - b.d)[0];
  out[n] = pick; prev = pick;
  console.log(n, 'v', pick.v, pick.kind, pick.where, 'min', pick.min, 'blind', pick.blind, 'stuck', pick.stuck, 'd', pick.d);
}
fs.writeFileSync(new URL('./out/pick40.json', import.meta.url), JSON.stringify(Object.fromEntries(Object.entries(out).map(([n, r]) => [n, r.v]))));
