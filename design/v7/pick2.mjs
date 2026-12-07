// v7 pick with base reassignment: any base layout may move to a later slot (never before its newest piece unlocks).
// Tutorial slots 7, 12, 17, 22 keep their own base. Local search over (slot -> base, variant).
// Cost: distance to the target curve, jar pressure, same trap shape+side in a row, layout overlap >= .4, hard levels not on top.
import fs from 'fs';
import {overlap} from './sim.mjs';
import {check} from '../../src/format.js';
const touch = lv => check(lv).some(p => /touch|gap of its own/.test(p.text));
const dir = new URL('./out/', import.meta.url);
const CUR = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url))).levels;
const feat = lv => { let f = 0; for (const r of lv.rings) { const t = r.shape.type;
  if (t === 9 || t === 10) f = Math.max(f, 7); if (t === 11) f = Math.max(f, 12);
  if (r.locked || r.keyHolder >= 0) f = Math.max(f, 17); if ((r.gearWith || []).length || r.shape.gearTeeth > 0) f = Math.max(f, 22); } return f; };
const press = r => r.blind === 'lose' ? 6 : Math.min(r.blind - r.min, 6);
const V = {}; // base -> variants
for (let n = 6; n <= 40; n++) {
  const rs = fs.readdirSync(dir).filter(x => x.startsWith(`g${n}_`) && x.endsWith('.json')).flatMap(x => JSON.parse(fs.readFileSync(new URL(x, dir))).res);
  // keep distinct d/mods variants only
  const seen = new Set(); V[n] = rs.filter(r => { const k = r.d + '|' + r.mods.map(m => m.fam + m.k + m.where).join(); if (seen.has(k)) return false; seen.add(k); return true; });
  V[n] = V[n].filter(r => !touch(r.lv)); V[n].forEach(r => r.f = feat(r.lv));
}
const bases = Object.keys(V).map(Number).filter(n => V[n].length);
export const HARD = {10: 62, 15: 70, 20: 77, 25: 83, 30: 88, 35: 93, 40: 98};
const TUT = {7: 7, 12: 12, 17: 17, 22: 22};
export function target(n) {
  if (HARD[n]) return HARD[n];
  if (n < 10) return 36 + 1.5 * (n - 6);
  const b = Math.floor((n - 11) / 5), j = (n - 11) % 5;
  return 40 + 3.7 * b + 1.3 * j - (TUT[n] ? 4 : 0);
}
const slots = []; for (let n = 6; n <= 40; n++) slots.push(n);
// base overlap from one variant each
const rep = {}; bases.forEach(b => rep[b] = V[b][0].lv);
const pick3 = b => [0, Math.floor(V[b].length / 2), V[b].length - 1].map(i => V[b][i].lv);
const OV = {}; for (const a of bases) for (const b of bases) if (a < b) OV[a + ',' + b] = Math.max(...pick3(a).flatMap(x => pick3(b).map(y => overlap(x, y))));
const bov = (a, b) => a === b ? 1 : OV[Math.min(a, b) + ',' + Math.max(a, b)];
const VC = new Map(); let vid = 0; const key = r => r._k ??= ++vid;
const vov = (A, B) => { const o = bov(A.b, B.b); if (o < .2 || A.b === B.b) return o; const k = Math.min(key(A.r), key(B.r)) + ',' + Math.max(key(A.r), key(B.r));
  if (!VC.has(k)) VC.set(k, overlap(A.r.lv, B.r.lv)); return VC.get(k); };
const early = CUR.slice(0, 5);
const EOV = {}; for (const b of bases) EOV[b] = Math.max(...early.map(l => overlap(l, rep[b])));
const fam = r => r.mods[0].fam + '/' + r.mods[0].where.replace(/[LR]$/, '');
function cost(S) { // S: slot -> {b, r}
  let c = 0, hmax = 0, maxBefore = Math.max(...early.map(l => l.difficulty));
  for (const n of slots) { const {b, r} = S[n];
    if (r.f > n) c += 1000;
    c += Math.abs(r.d - target(n)) + (6 - press(r)) * 1.5;
    if (HARD[n]) { if (r.d <= maxBefore + 2) c += 60; }
    maxBefore = Math.max(maxBefore, r.d);
    const p = S[n - 1]; if (p && fam(p.r) === fam(r)) c += 8;
    const p2 = S[n - 2]; if (p && p2 && p.r.mods[0].fam === r.mods[0].fam && p2.r.mods[0].fam === r.mods[0].fam) c += 15;
  }
  // levels 6-9 each above the one before (from level 5)
  for (let n = 6; n <= 9; n++) { const p = n === 6 ? early[4].difficulty : S[n - 1].r.d; if (S[n].r.d < p + 1.5) c += 4 * (p + 1.5 - S[n].r.d); }
  // floor of normal levels must rise every block (6-9, 11-14, ...)
  let prevF = 0; for (let b0 = 6; b0 <= 36; b0 += 5) { const ds = [0, 1, 2, 3].map(j => b0 + j).filter(n => !TUT[n] && S[n]).map(n => S[n].r.d);
    const f = Math.min(...ds); if (f < prevF + 2) c += 4 * (prevF + 2 - f); prevF = Math.max(prevF, f); }
  for (let i = 0; i < slots.length; i++) { for (let j = i + 1; j < slots.length; j++) if (vov(S[slots[i]], S[slots[j]]) >= .4) c += 100;
    if (EOV[S[slots[i]].b] >= .4) c += 100; }
  return c;
}
// start: own base, best variant
let S = {}; for (const n of slots) { const b = V[n].length ? n : bases.find(x => !slots.some(m => S[m] && S[m].b === x));
  S[n] = {b, r: V[b].slice().sort((x, y) => Math.abs(x.d - target(n)) - Math.abs(y.d - target(n)))[0]}; }
const S0 = S; let best = null, bestC = 1e9;
for (const seed of [12345, 777, 4242, 9001, 31337, 2024]) { S = {...S0};
let C = cost(S); let rng = seed; const rnd = () => (rng = (rng * 16807) % 2147483647) / 2147483647;
const free = slots.filter(n => !TUT[n]);
for (let it = 0; it < 150000; it++) {
  const T = 3 * (1 - it / 150000);
  const N = {...S};
  if (rnd() < .5) { const a = free[Math.floor(rnd() * free.length)], b = free[Math.floor(rnd() * free.length)]; if (a === b) continue;
    N[a] = {b: S[b].b, r: S[b].r}; N[b] = {b: S[a].b, r: S[a].r};
    for (const n of [a, b]) { const vs = V[N[n].b]; N[n] = {b: N[n].b, r: vs[Math.floor(rnd() * vs.length)]}; }
  } else { const n = slots[Math.floor(rnd() * slots.length)], vs = V[S[n].b]; N[n] = {b: S[n].b, r: vs[Math.floor(rnd() * vs.length)]}; }
  const c = cost(N); if (c <= C || rnd() < Math.exp((C - c) / Math.max(T, .01))) { S = N; C = c; }
}
if (C < bestC) { bestC = C; best = S; } }
S = best; const C = bestC;
// final: real overlap of picked variants
const all = [...early.map((l, i) => ({n: i + 1, lv: l})), ...slots.map(n => ({n, lv: S[n].r.lv}))], bad = [];
for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const o = overlap(all[i].lv, all[j].lv); if (o >= .3) bad.push(`${all[i].n}-${all[j].n} ${o.toFixed(2)}`); }
const B = lv => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const r of lv.rings) { const R = (r.shape.radius || .3) + .2;
  x0 = Math.min(x0, r.position.x - R); x1 = Math.max(x1, r.position.x + R); y0 = Math.min(y0, r.position.y - R); y1 = Math.max(y1, r.position.y + R); } return (x1 - x0).toFixed(1) + 'x' + (y1 - y0).toFixed(1); };
const out = {};
for (const n of slots) { const {b, r} = S[n]; out[n] = {base: b, v: r.v, d: r.d};
  console.log(n, 'T', target(n).toFixed(1), 'base', b, 'd', r.d, 'v', r.v, r.mods.map(m => `${m.fam}${m.k}/${m.where}`).join('+'), 'min', r.min, 'blind', r.blind, 'size', B(r.lv)); }
console.log('cost', C.toFixed(1), 'overlap>=.3:', bad.join(', ') || 'none');
fs.writeFileSync(new URL('./pick2.json', dir), JSON.stringify(out));
