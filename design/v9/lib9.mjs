// v9 helpers: strict layout check (designer rules up to 2026-12-08), frame, connectivity
import {check, analyze, isRing, barPoints} from '../../src/format.js';
export const BAD = /starts inside|lie on each other|lies on the tube|touch|own ring|through the tube|gaps: a ring|hook each other|too close|blocks nothing|no pin holds|nothing holds|not stand/;
export function strict(lv) {
  const w = check(lv).filter(p => p.lvl === 'bad' || BAD.test(p.text)).map(p => p.text);
  const R = lv.rings, rings = R.map((r, i) => i).filter(i => isRing(R[i]));
  if (rings.length < 8 || rings.length > 16) w.push(`ring count ${rings.length}`);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  R.forEach(r => { const e = isRing(r) ? r.shape.radius + r.shape.tubeRadius : .25; const pts = r.shape.type === 10 ? barPoints(r) : [r.position]; for (const p of pts) { x0 = Math.min(x0, p.x - e); x1 = Math.max(x1, p.x + e); y0 = Math.min(y0, p.y - e); y1 = Math.max(y1, p.y + e); } });
  if (x1 - x0 > 10.01 || y1 - y0 > 13.01) w.push(`frame ${(x1 - x0).toFixed(1)}x${(y1 - y0).toFixed(1)}`);
  // one connected group: arms, pins on rings do not link; bars link the rings they run into; gears link
  const {locks, owner, thru} = analyze(lv), par = R.map((_, i) => i), f = i => par[i] === i ? i : (par[i] = f(par[i])), u = (a, b) => { par[f(a)] = f(b); };
  locks.forEach(k => { if (k.kind === 'arm' && owner[k.piece] !== undefined) u(owner[k.piece], k.ring); });
  thru.forEach(t => u(t.bar, t.ring)); locks.forEach(k => { if (k.onBar && owner[k.piece] !== undefined) u(owner[k.piece], k.ring); });
  R.forEach((r, i) => r.gearWith.forEach(j => u(i, j)));
  const roots = new Set(rings.map(f)); if (roots.size > 1) w.push(`${roots.size} groups`);
  return {w, frame: [+(x1 - x0).toFixed(1), +(y1 - y0).toFixed(1)], rings: rings.length};
}
