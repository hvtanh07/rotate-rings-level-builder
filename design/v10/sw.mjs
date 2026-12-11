// node sw.mjs N tries seed [target] -> JSON lines {d, min, stuck, line, G}: random valid gaps (away from hooks/arms) for level N
import {L} from './lv.mjs'; import {shortest} from './nudge.mjs'; import {finish, measure, GW} from './lat.mjs';
const [N, tries, sd, target] = process.argv.slice(2).map(Number);
let s = sd || 1; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const P = L[N].params || {}, base = L[N].make({}), out = [];
const free = base.R.map((q, i) => i).filter(i => !base.R[i].closed && base.R[i].gap === undefined);
const ok = (i, a) => { const q = base.R[i], gw = q.gw || GW, h = [...base.holds(i), ...base.tails(i), ...base.bombs.filter(([x]) => x === i).map(([, a]) => a), ...base.meshDirs(i)]; return h.every(x => Math.abs(((a - x) % 360 + 540) % 360 - 180) > gw / 2 + (+process.env.M || 5)); };
const cand = free.map(i => { const c = []; for (let a = 0; a < 360; a += 5) if (ok(i, a)) c.push(a); return c; });
for (let t = 0; t < tries; t++) {
  const Gs = {}, o = {}; free.forEach((i, k) => { if (t > 0 && cand[k].length) Gs[i] = cand[k][Math.floor(rnd() * cand[k].length)]; });
  for (const [k, v] of Object.entries(P)) o[k] = v[Math.floor(rnd() * v.length)];
  const b = L[N].make(o), ok2 = free.every(i => Gs[i] === undefined || [...b.holds(i), ...b.tails(i), ...b.bombs.filter(([x]) => x === i).map(([, a]) => a), ...b.meshDirs(i)].every(x => Math.abs(((Gs[i] - x) % 360 + 540) % 360 - 180) > (b.R[i].gw || GW) / 2 + (+process.env.M || 5)));
  if (!ok2) continue;
  const lv = finish(b, N, {G: Gs, quick: +(process.env.Q || 3000)}); if (!lv) { if (process.env.V) console.log('x quick'); continue; } const m = measure(lv);
  if (m.w.filter(w => !/ring count/.test(w)).length || !m.line) { if (process.env.V) console.log('x', m.w[0], m.line); continue; }
  let nn; if (process.env.NN) { const q = shortest(lv, true); if (!q) { if (process.env.V) console.log('x needs nudge'); continue; } nn = q.length; }
  let cost;
  if (process.env.FEAT) { const o2 = {...o, [process.env.FEAT]: -1}, m2 = measure(finish(L[N].make(o2), N, {G: Gs})); cost = m2.line ? m.min - m2.min : 'x'; }
  const r = {nn, cost, d: m.d, min: m.min, stuck: m.stuck, line: m.line, rings: m.rings, frame: m.frame, o, G: Gs}; out.push(r); console.log(JSON.stringify(r));
}
if (target) { out.sort((a, b) => Math.abs(a.d - target) - Math.abs(b.d - target)); console.log('best', JSON.stringify(out[0])); }
