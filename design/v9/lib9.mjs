// v9 helpers: strict layout check (designer rules up to 2026-12-08), frame, connectivity
import {check, analyze, isRing, barPoints} from '../../src/format.js';
export const BAD = /starts inside|lie on each other|lies on the tube|touch|own ring|through the tube|gaps: a ring|hook each other|too close|blocks nothing|no pin holds|nothing holds|not stand/;
export function strict(lv) {
  const w = check(lv).filter(p => p.lvl === 'bad' || BAD.test(p.text)).map(p => p.text);
  const R = lv.rings, rings = R.map((r, i) => i).filter(i => isRing(R[i]));
  if (rings.length < 7 || rings.length > 16) w.push(`ring count ${rings.length}`);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  R.forEach(r => { const e = isRing(r) ? r.shape.radius + r.shape.tubeRadius : .25; const pts = r.shape.type === 10 ? barPoints(r) : [r.position]; for (const p of pts) { x0 = Math.min(x0, p.x - e); x1 = Math.max(x1, p.x + e); y0 = Math.min(y0, p.y - e); y1 = Math.max(y1, p.y + e); } });
  if (x1 - x0 > 10.01 || y1 - y0 > 13.01) w.push(`frame ${(x1 - x0).toFixed(1)}x${(y1 - y0).toFixed(1)}`);
  // one connected group: arms, pins on rings do not link; bars link the rings they run into; gears link
  const {locks, owner, thru} = analyze(lv), par = R.map((_, i) => i), f = i => par[i] === i ? i : (par[i] = f(par[i])), u = (a, b) => { par[f(a)] = f(b); };
  locks.forEach(k => { if (k.kind === 'arm' && owner[k.piece] !== undefined) u(owner[k.piece], k.ring); });
  thru.forEach(t => u(t.bar, t.ring)); locks.forEach(k => { if (k.onBar && owner[k.piece] !== undefined) u(owner[k.piece], k.ring); });
  R.forEach((r, i) => r.gearWith.forEach(j => u(i, j)));
  // rings that sit side by side (tubes within 0.65) read as one cluster too
  for (const i of rings) for (const j of rings) if (i < j) { const a = R[i], c = R[j], d = Math.hypot(a.position.x - c.position.x, a.position.y - c.position.y) - a.shape.radius - c.shape.radius - a.shape.tubeRadius - c.shape.tubeRadius; if (d < .65) u(i, j); }
  // a bar that runs right next to a ring tube reads as part of that cluster
  R.forEach((b, i) => { if (b.shape.type !== 10) return; const pts = barPoints(b); for (const j of rings) { const q = R[j], c = q.position; let m = 1e9;
    for (let k = 0; k + 1 < pts.length; k++) { const a = pts[k], e = pts[k + 1]; for (let s = 0; s <= 40; s++) { const x = a.x + (e.x - a.x) * s / 40, y = a.y + (e.y - a.y) * s / 40; m = Math.min(m, Math.abs(Math.hypot(x - c.x, y - c.y) - q.shape.radius)); } }
    if (m < .6) u(i, j); } });
  const roots = new Set(rings.map(f)); if (roots.size > 1) w.push(`${roots.size} groups`);
  return {w, frame: [+(x1 - x0).toFixed(1), +(y1 - y0).toFixed(1)], rings: rings.length};
}
