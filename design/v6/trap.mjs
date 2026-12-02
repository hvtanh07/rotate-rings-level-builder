// Add a big trap ring to an existing level: it hangs on hub H just past H's gap (a short turn of H lets it go first).
import {TYPE, makePiece, placeArm, check, analyze, P, isRing} from '../../src/format.js';
const wrap = a => ((a % 360) + 540) % 360 - 180, toDeg = Math.atan2;
// rings each ring holds up (pieces whose arm hooks it), counted through the chain
// the rings ring i holds up, through the chain (a set)
export function heldBy(lv, i) {
  const {locks, owner} = analyze(lv), on = {};
  for (const L of locks) if (L.kind === 'arm') (on[L.ring] ||= []).push(owner[L.piece]);
  const seen = new Set(), go = j => { for (const o of on[j] || []) if (!seen.has(o)) { seen.add(o); go(o); } }; go(i); return seen;
}
export function holders(lv) {
  const {locks, owner} = analyze(lv), on = {};
  for (const L of locks) if (L.kind === 'arm') (on[L.ring] ||= []).push(owner[L.piece]);
  const count = (i, seen = new Set()) => { for (const o of on[i] || []) if (!seen.has(o)) { seen.add(o); count(o, seen); } return seen.size; };
  return lv.rings.map((r, i) => isRing(r) ? count(i) : 0);
}
// rings that can turn at the start: no arm of their own hooks anything
export function turnable(lv) {
  const {locks, owner} = analyze(lv), held = new Set(locks.filter(L => L.kind === 'arm').map(L => owner[L.piece]));
  return lv.rings.map((r, i) => isRing(r) && !r.locked && !held.has(i) && r.shape.type === TYPE.RING);
}
// try to hang a ring of radius rB on H, the hook lo..hi degrees past an edge of H's gap. Returns the new level or null.
export function addTrap(lv0, H, color, {radii = [1.4, 1.25, 1.1], lo = 12, hi = 40, sides = [1, -1]} = {}) {
  const h = lv0.rings[H], c = P(h), g = h.shape.gaps[0]; if (!g) return null;
  const half = g.widthDegrees / 2, tries = [];
  for (const side of sides) for (let d = lo; d <= hi; d += 4) tries.push(g.centerDegrees + side * (half + d));
  for (const rB of radii) for (const a of tries) {
    const lv = JSON.parse(JSON.stringify(lv0)), D = h.shape.radius + rB + 0.35, ar = a * Math.PI / 180;
    const B = makePiece(lv, TYPE.RING, {position: {x: +(c.x + D * Math.cos(ar)).toFixed(4), y: +(c.y + D * Math.sin(ar)).toFixed(4)}, colorIndex: color});
    B.shape.radius = rB; B.shape.gaps = [{centerDegrees: Math.round(wrap(a) / 5) * 5, widthDegrees: 46.982540130615234}];
    lv.rings.push(B); const bi = lv.rings.length - 1;
    const k = makePiece(lv, TYPE.CONNECTOR); lv.rings.push(k); placeArm(lv, lv.rings.length - 1, bi, H);
    if (check(lv).some(p => p.lvl === 'bad' || /touch|own ring|gap of its/i.test(p.text))) continue;
    const {locks, owner} = analyze(lv);
    if (!locks.some(L => L.kind === 'arm' && owner[L.piece] === bi && L.ring === H)) continue;
    return {lv, trap: bi, angle: a, r: rB};
  }
  return null;
}
