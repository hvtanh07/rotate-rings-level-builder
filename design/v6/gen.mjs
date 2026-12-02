// Flower-family generator for levels 1-5: hub(s) + petals (+ sub-petals), random gaps/colors/jar order; keeps the ones
// where the obvious first move (shortest turn that lets go of a hook) is wrong. node gen.mjs kind tries seed
import fs from 'fs';
import {Lv, C, pol, playtestFast, score} from '../lib.mjs';
import {check} from '../../src/format.js';
import {pressure} from './ev.mjs';
const S = 0.35, D = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const [x, y] = pol(D(b.R[i].r, o.r || 1), ang, {x: b.R[i].x, y: b.R[i].y}); return b.ring(x, y, o); };
const [kind, tries, seed0] = process.argv.slice(2); let s = +seed0 || 1;
const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
const COLS = [C.red, C.blue, C.green, C.yellow, C.pink, C.orange, C.purple, C.cyan];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const KINDS = {
  // L1: one hub, 4-5 petals
  flower(b) { const n = 4 + (rnd() < .5 ? 1 : 0), Y = b.ring(0, 0, {gap: Math.floor(rnd() * 360)}), a0 = rnd() * 360;
    for (let k = 0; k < n; k++) { const a = a0 + k * 360 / n + (rnd() - .5) * 20, p = nb(b, Y, a, {r: .72, gap: a + pick([0, 90, 180, 270])}); b.arm(p, Y); } },
  // L2: hub + petals, 2 petals hold a sub-petal (held chain)
  held(b) { const n = 4, Y = b.ring(0, 0, {gap: Math.floor(rnd() * 360)}), a0 = rnd() * 360;
    for (let k = 0; k < n; k++) { const a = a0 + k * 90 + (rnd() - .5) * 16, p = nb(b, Y, a, {r: .75, gap: a + 180 + (rnd() - .5) * 120}); b.arm(p, Y);
      if (k % 2 === 0) { const q = nb(b, p, a + (rnd() - .5) * 50, {r: .6, gap: Math.floor(rnd() * 360)}); b.arm(q, p); } } },
  // L3: two hubs side by side sharing a bridge ring
  twin(b) { const A = b.ring(-1.45, 0, {gap: Math.floor(rnd() * 360)}), B = b.ring(1.45, 0, {gap: Math.floor(rnd() * 360)});
    for (const [H, base] of [[A, 180], [B, 0]]) for (const d of [-75, 0, 75]) { const a = base + d + (rnd() - .5) * 14, p = nb(b, H, a, {r: .7, gap: a + pick([90, 180, 270])}); b.arm(p, H); }
    const t = b.ring(0, 1.9, {r: .75, gap: Math.floor(rnd() * 360)}); b.arm(t, A).arm(t, B); },
};
const out = [];
for (let n = 0; n < +tries; n++) {
  const b = new Lv(); KINDS[kind](b);
  const k = b.R.length, cols = shuffle(COLS).slice(0, Math.min(k, 6 + (rnd() < .5 ? 1 : 0)));
  b.R.forEach((r, i) => r.c = i < cols.length ? cols[i] : pick(cols));
  let lv; try { lv = b.build({id: 'g', tier: 0, seed: n}); } catch { continue; }
  if (check(lv).some(p => p.lvl === 'bad')) continue;
  const colorsOf = lv.rings.filter(r => r.shape.type <= 1 && r.colorIndex >= 0).map(r => r.colorIndex);
  for (let j = 0; j < 6; j++) {
    lv.jars = shuffle(colorsOf).map(c => ({color: c, count: 1}));
    const p = pressure(lv);
    if (!isFinite(p.min) || !p.obvious || p.obviousCost < 2) continue;
    out.push({kind, n, j, min: p.min, choices: p.choices, wrong: p.wrong, oc: p.obviousCost, lv: JSON.parse(JSON.stringify(lv))});
    break;
  }
}
fs.writeFileSync(new URL(`./out/g_${kind}_${seed0}.json`, import.meta.url), JSON.stringify(out));
console.log(kind, seed0, 'kept', out.length, out.map(o => `${o.min}/${o.choices}/${o.wrong}/${o.oc}`).join(' '));
