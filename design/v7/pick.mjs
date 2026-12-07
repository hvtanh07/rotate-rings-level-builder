// Pick one variant per level 6-40 from out/g{n}_*.json: closest to the target difficulty, jar pressure, no layout repeat,
// and no two levels in a row with the same first trap shape and side. Hard levels must beat everything before them.
import fs from 'fs';
import {target, HARD} from './target.mjs';
import {overlap} from './sim.mjs';
const dir = new URL('./out/', import.meta.url);
const load = n => fs.readdirSync(dir).filter(x => x.startsWith(`g${n}_`) && x.endsWith('.json')).flatMap(x => JSON.parse(fs.readFileSync(new URL(x, dir))).res);
const CUR = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url))).levels;
const picked = CUR.slice(0, 5).map(l => ({lv: l, d: l.difficulty}));
const press = r => r.blind === 'lose' ? 6 : Math.min(r.blind - r.min, 6);
const out = {};
for (let n = 6; n <= 40; n++) {
  const T = target(n), prev = picked[n - 2], maxBefore = Math.max(...picked.map(p => p.d));
  const rs = load(n).map(r => {
    const ov = Math.max(...picked.map(p => overlap(p.lv, r.lv)));
    const same = prev.mods && prev.mods[0].fam === r.mods[0].fam && prev.mods[0].where === r.mods[0].where;
    const hardBad = HARD[n] && r.d <= maxBefore;
    return {...r, ov, cost: Math.abs(r.d - T) + (6 - press(r)) * 1.5 + (same ? 8 : 0) + (ov >= .4 ? 100 : 0) + (hardBad ? 50 : 0)};
  }).sort((a, b) => a.cost - b.cost);
  if (!rs.length) { console.log(n, 'NO CANDIDATES'); picked.push({lv: CUR[n - 1], d: CUR[n - 1].difficulty}); continue; }
  const p = rs[0]; picked.push(p); out[n] = p.v;
  console.log(n, 'T', T, 'd', p.d, 'v', p.v, p.mods.map(m => `${m.fam}${m.k}/${m.where}`).join('+'), 'min', p.min, 'blind', p.blind, 'ov', p.ov.toFixed(2), 'of', rs.length);
}
fs.writeFileSync(new URL('./pick.json', dir), JSON.stringify(out));
