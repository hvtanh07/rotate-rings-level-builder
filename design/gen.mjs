// Grid pictures in the reference style: rings on a grid (mask), linked by short arms to their neighbours, free stubs into
// the holes between rings, closed rings. The arm directions follow a random order, so the "who holds whom" graph has no loop.
// gridLevel(spec) -> {b, cell(c, r) -> ring index, cells: [[c, r, i]]}
import {Lv, C, pol} from './lib.mjs';
export const S = .35;
export function rng(seed) { let s = seed % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const COLS = [C.red, C.blue, C.green, C.yellow, C.pink, C.orange, C.purple, C.cyan];
// spec: mask (rows of '#', 'C' closed, 'o' small, '.'), r (ring radius), seed, extra (extra arms beyond the tree), stubs,
// colors (how many colors), y0 (shift), pins (count of pins on top-border rings)
export function gridLevel(spec) {
  const rnd = rng(spec.seed || 1), b = new Lv(), r = spec.r || .9, d = 2 * r + S, M = spec.mask;
  const rows = M.length, cols = Math.max(...M.map(s => s.length));
  const id = {}, cells = [];
  const pick = a => a[Math.floor(rnd() * a.length)];
  const palette = [...COLS].sort(() => rnd() - .5).slice(0, spec.colors || 5);
  M.forEach((row, ry) => [...row].forEach((ch, cx) => {
    if (ch === '.' || ch === ' ') return;
    const x = (cx - (cols - 1) / 2) * d + (spec.x0 || 0), y = ((rows - 1) / 2 - ry) * d + (spec.y0 || 0);
    const i = b.ring(x, y, {r: ch === 'o' ? r * .7 : r, c: pick(palette), closed: ch === 'C'});
    id[cx + ',' + ry] = i; cells.push([cx, ry, i]);
  }));
  const cell = (c, ry) => id[c + ',' + ry];
  // neighbour pairs (4-neighbours), small rings only link where they touch at the same spacing (skip them)
  const small = i => b.R[i].r < r;
  const pairs = [];
  for (const [c, ry, i] of cells) for (const [dc, dr] of [[1, 0], [0, 1]]) { const j = cell(c + dc, ry + dr); if (j !== undefined && !small(i) && !small(j)) pairs.push([i, j]); }
  pairs.sort(() => rnd() - .5);
  // order: who may hold whom (owner before target in the order = owner waits for target). Closed rings are never targets.
  const order = cells.map(([, , i]) => i).sort(() => rnd() - .5);
  const pos = new Map(order.map((i, k) => [i, k]));
  const parent = new Map(cells.map(([, , i]) => [i, i])), find = i => parent.get(i) === i ? i : find(parent.get(i));
  const used = [], dir = (i, j) => {
    const ci = b.R[i].closed, cj = b.R[j].closed;
    if (ci && cj) return null;
    if (cj) return [j, i]; if (ci) return [i, j];
    return pos.get(i) < pos.get(j) ? [i, j] : [j, i];
  };
  for (const [i, j] of pairs) { if (find(i) === find(j)) continue; const e = dir(i, j); if (!e) continue; parent.set(find(i), find(j)); used.push(e); }
  let extra = spec.extra || 0;
  for (const [i, j] of pairs) { if (extra <= 0) break; if (used.some(([a, c]) => (a === i && c === j) || (a === j && c === i))) continue; const e = dir(i, j); if (!e) continue; used.push(e); extra--; }
  for (const [o, t] of used) b.arm(o, t);
  // small rings: hang on a neighbour (diagonal hole), the small ring holds its big neighbour
  for (const [c, ry, i] of cells) if (small(i)) { const j = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dc, dr]) => cell(c + dc, ry + dr)).find(j => j !== undefined && !small(j)); if (j !== undefined) { const q = b.R[i], p = b.R[j]; const a = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI; const [x, y] = pol(p.r + q.r + S, a, p); q.x = x; q.y = y; b.arm(i, j); } }
  // stubs into the diagonal holes
  let st = spec.stubs || 0; const tries = cells.filter(([, , i]) => !small(i)).sort(() => rnd() - .5);
  for (const [c, ry, i] of tries) { if (st <= 0) break; const a = pick([45, 135, 225, 315]); const dc = Math.round(Math.cos(a * Math.PI / 180)), dr = -Math.round(Math.sin(a * Math.PI / 180)); if (cell(c + dc, ry + dr) !== undefined && rnd() < .5) continue; b.stub(i, a, .42); st--; }
  if (spec.near !== false) b.near = {s: (spec.seed || 1) * 7919 % 2147483647 || 1, lo: spec.lo ?? 8, hi: spec.hi ?? 35};
  return {b, cell, cells, d, r};
}
