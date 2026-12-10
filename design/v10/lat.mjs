// v10 lattice helpers (designer 2026-12-10: layout like the reference game: triangular lattice, one ring size, wide gaps,
// connectors where two tubes almost touch; keep one puzzle per level and the difficulty check).
import {Lv, C} from '../lib.mjs';
import {jarOrder, searchSolve, newGame, playMove, jarPiece} from '../../src/engine.js';
import {playtestFast, score} from '../lib.mjs';
import {strict} from '../v9/lib9.mjs';
export {C};
export const BR = 1.1, BGW = +(process.env.BGW || 100);
export const R = 0.8, SEP = 0.35, D = 2 * R + SEP, H = D * Math.sqrt(3) / 2, GW = +(process.env.GW || 110);
// lattice cell (c, r): column c in half steps (x = c * D / 2), row r going down (y = -r * H). c + r even for a true lattice.
export const xy = (c, r) => [+(c * D / 2).toFixed(4), +(-r * H).toFixed(4)];
export class G extends Lv {
  constructor() { super(); this.cell = []; }
  // ring at lattice cell; o: c color, gap (deg), closed, gw
  at(c, r, col, o = {}) { const [x, y] = xy(c, r); const i = this.ring(x, y, {r: R, c: col, gw: o.gw ?? GW, ...o, c: col}); this.cell[i] = [c, r]; return i; }
  link(owner, target) { return this.arm(owner, target); }
  // big ring (accent): r 1.1 at the centroid of a lattice triangle; touches 3 cells. down: vertices (c-1,r),(c+1,r),(c,r+1)
  // -> touches (c, r-1), (c-2, r+1), (c+2, r+1). up (o.up): vertices (c-1,r),(c+1,r),(c,r-1) -> touches (c, r+1), (c-2, r-1), (c+2, r-1).
  bigAt(c, r, col, o = {}) { const [x, y] = xy(c, r + (o.up ? -1 : 1) / 3); return this.ring(x, y, {r: o.r ?? BR, c: col, gw: o.gw ?? BGW, gap: o.gap, closed: o.closed}); }
  // a ring of radius o.r touching rings i and j (side +1 = left of i->j)
  touch2(i, j, col, o = {}) { const A = this.R[i], B = this.R[j], r = o.r ?? BR, da = A.r + r + SEP, db = B.r + r + SEP, dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy);
    const a = (da * da - db * db + d * d) / (2 * d), h = Math.sqrt(Math.max(0, da * da - a * a)), s = o.side ?? 1, ux = dx / d, uy = dy / d;
    return this.ring(+(A.x + a * ux - s * h * uy).toFixed(4), +(A.y + a * uy + s * h * ux).toFixed(4), {r, c: col, gw: o.gw ?? (r > R ? BGW : GW), gap: o.gap, closed: o.closed}); }
  // a ring touching ring i at angle a (world degrees)
  nb(i, a, col, o = {}) { const A = this.R[i], r = o.r ?? R, d = A.r + r + SEP; return this.ring(+(A.x + d * Math.cos(a * Math.PI / 180)).toFixed(4), +(A.y + d * Math.sin(a * Math.PI / 180)).toFixed(4), {r, c: col, gw: o.gw ?? (r > R ? BGW : GW), gap: o.gap, closed: o.closed}); }
  // directions from ring i to the gears it meshes with: a gap there at the start would leave the pair unmeshed (designer 2026-12-10)
  meshDirs(i) { return this.gears.filter(p => p.includes(i)).map(([a, b]) => { const o = this.R[a === i ? b : a], q = this.R[i]; return Math.atan2(o.y - q.y, o.x - q.x) * 180 / Math.PI; }); }
  // gap as far as possible from every hook on the ring and every arm it owns (wide gaps leave little room)
  autoGap(i) {
    const q = this.R[i], gw = q.gw || GW, h = [...this.holds(i), ...this.tails(i), ...this.bombs.filter(([b]) => b === i).map(([, a]) => a), ...this.meshDirs(i)];
    if (!h.length) return 90;
    let best = 90, bs = -1;
    for (let a = 0; a < 360; a += 5) { const d = Math.min(...h.map(x => Math.abs(((a - x) % 360 + 540) % 360 - 180))); if (d > bs + 1e-9) { bs = d; best = a; } }
    return best;
  }
}
// build a level: jars from the bot's clear order, same color next to each other share a jar of 2 (reference style)
export function finish(b, n, o = {}) {
  const lv = b.build({id: `level_${String(n).padStart(3, '0')}`, tier: 0, seed: 10000 + n, G: o.G});
  lv.jars = [];
  let line = null;
  if (o.quick && (strict(lv).w.some(w => /group|frame/.test(w)) || !(line = searchSolve(lv, 'block', o.quick)))) return null;
  lv.jars = line ? jarsFrom(lv, line, o.cap ?? 2, o.look ?? 2) : jarOrder(lv, {cap: o.cap ?? 2, look: o.look ?? 2});
  return lv;
}
export function measure(lv, {quick = 0} = {}) {
  const st = strict(lv);
  if (quick && !searchSolve(lv, 'block', quick)) return {d: null, line: null, w: st.w, rings: st.rings, frame: st.frame};
  const line = searchSolve(lv, 'block', 40000), t = playtestFast(lv);
  return {d: score(t), min: t.minMoves, stuck: t.stuckRate, rings: st.rings, frame: st.frame, line: line ? line.length : null, w: st.w};
}

// jar queue from a known winning line (same rule as engine jarOrder, without the slow bot)
export function jarsFrom(lv, line, cap = 2, look = 2) {
  const g = newGame(JSON.parse(JSON.stringify({...lv, jars: []}))), ord = [];
  const take = () => g.alive.forEach((a, i) => { if (!a && jarPiece(lv.rings[i]) && !ord.includes(i)) ord.push(i); });
  take(); for (const m of line) { playMove(g, m.ring, m.delta); take(); }
  lv.rings.forEach((q, i) => { if (jarPiece(q) && !ord.includes(i)) ord.push(i); });
  const order = ord.map(i => lv.rings[i].colorIndex), used = order.map(() => false), out = [];
  order.forEach((c, k) => { if (used[k]) return; used[k] = true; let n = 1;
    for (let j = k + 1; j < order.length && j <= k + look && n < cap; j++) if (!used[j] && order[j] === c) { used[j] = true; n++; }
    out.push({color: c, count: n}); });
  return out;
}
