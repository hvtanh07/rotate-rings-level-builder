// v10 lattice helpers (designer 2026-12-10: layout like the reference game: triangular lattice, one ring size, wide gaps,
// connectors where two tubes almost touch; keep one puzzle per level and the difficulty check).
import {Lv, C} from '../lib.mjs';
import {jarOrder, searchSolve} from '../../src/engine.js';
import {playtestFast, score} from '../lib.mjs';
import {strict} from '../v9/lib9.mjs';
export {C};
export const R = 0.8, SEP = 0.35, D = 2 * R + SEP, H = D * Math.sqrt(3) / 2, GW = +(process.env.GW || 110);
// lattice cell (c, r): column c in half steps (x = c * D / 2), row r going down (y = -r * H). c + r even for a true lattice.
export const xy = (c, r) => [+(c * D / 2).toFixed(4), +(-r * H).toFixed(4)];
export class G extends Lv {
  constructor() { super(); this.cell = []; }
  // ring at lattice cell; o: c color, gap (deg), closed, gw
  at(c, r, col, o = {}) { const [x, y] = xy(c, r); const i = this.ring(x, y, {r: R, c: col, gw: o.gw ?? GW, ...o, c: col}); this.cell[i] = [c, r]; return i; }
  link(owner, target) { return this.arm(owner, target); }
  // gap as far as possible from every hook on the ring and every arm it owns (wide gaps leave little room)
  autoGap(i) {
    const q = this.R[i], gw = q.gw || GW, h = [...this.holds(i), ...this.tails(i), ...this.bombs.filter(([b]) => b === i).map(([, a]) => a)];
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
  if (o.quick && (strict(lv).w.some(w => /group|frame/.test(w)) || !searchSolve(lv, 'block', o.quick))) return null;
  lv.jars = jarOrder(lv, {cap: o.cap ?? 2, look: o.look ?? 2});
  return lv;
}
export function measure(lv, {quick = 0} = {}) {
  const st = strict(lv);
  if (quick && !searchSolve(lv, 'block', quick)) return {d: null, line: null, w: st.w, rings: st.rings, frame: st.frame};
  const line = searchSolve(lv, 'block', 40000), t = playtestFast(lv);
  return {d: score(t), min: t.minMoves, stuck: t.stuckRate, rings: st.rings, frame: st.frame, line: line ? line.length : null, w: st.w};
}
