import {newGame, shapeAt, partGap, carrierOf} from '../../../src/_eng_tmp.js';
import {analyze} from '../../../src/format.js';
const SOL = new Set([6, 9, 10, 11]);
export function overlaps(lv) {
  const g = newGame(JSON.parse(JSON.stringify(lv))), R = lv.rings, {locks} = analyze(lv), out = [];
  const linked = (a, b) => locks.some(k => (k.piece === a && k.ring === b) || (k.piece === b && k.ring === a)) || g.host[a] === b || g.host[b] === a || g.owner[a] === b || g.owner[b] === a;
  for (let a = 0; a < R.length; a++) for (let b = a + 1; b < R.length; b++) {
    if (!SOL.has(R[a].shape.type) || !SOL.has(R[b].shape.type) || linked(a, b)) continue;
    const ca = carrierOf(g, a), cb = carrierOf(g, b); if (ca !== undefined && ca === cb) continue;
    const d = partGap(shapeAt(g, a, g.turn), shapeAt(g, b, g.turn));
    if (d < 0.02) out.push({a, b, d, t: `${R[a].shape.id}x${R[b].shape.id} ${d.toFixed(2)}`});
  }
  return out;
}
export const hostOf = (lv, i) => { const {locks, host} = analyze(lv); const L = locks.find(k => k.piece === i && k.kind === 'pin' && lv.rings[k.ring].shape.type <= 1); return L ? L.ring : host[i]; };
export function spin(lv, i, h, D) { // rotate part i around ring h's center by D degrees
  const r = lv.rings[i], c = lv.rings[h].position, a = D * Math.PI / 180, dx = r.position.x - c.x, dy = r.position.y - c.y;
  r.position.x = +(c.x + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(4); r.position.y = +(c.y + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(4); r.eulerAngles.z = +(r.eulerAngles.z + D).toFixed(3);
}
export function shiftArm(lv, i, o, t, s) { // arm i from ring o to ring t, moved sideways by s
  const A = lv.rings[o], B = lv.rings[t], ca = A.position, cb = B.position, L = Math.hypot(cb.x - ca.x, cb.y - ca.y), u = {x: (cb.x - ca.x) / L, y: (cb.y - ca.y) / L}, n = {x: -u.y, y: u.x};
  const ra = Math.sqrt(A.shape.radius ** 2 - s * s), rb = Math.sqrt(B.shape.radius ** 2 - s * s);
  const tail = {x: ca.x + n.x * s + u.x * ra, y: ca.y + n.y * s + u.y * ra}, head = {x: cb.x + n.x * s - u.x * rb, y: cb.y + n.y * s - u.y * rb};
  const r = lv.rings[i]; r.position.x = +((tail.x + head.x) / 2).toFixed(4); r.position.y = +((tail.y + head.y) / 2).toFixed(4);
  r.eulerAngles.z = +(Math.atan2(u.y, u.x) * 180 / Math.PI).toFixed(3); r.shape.legLength = +Math.hypot(head.x - tail.x, head.y - tail.y).toFixed(4);
}
export function slidePin(lv, i, s) { const r = lv.rings[i], bar = lv.rings[hostBar(lv, i)], a = bar.eulerAngles.z * Math.PI / 180; r.position.x = +(r.position.x + Math.cos(a) * s).toFixed(4); r.position.y = +(r.position.y + Math.sin(a) * s).toFixed(4); }
export const hostBar = (lv, i) => analyze(lv).locks.find(k => k.piece === i && k.kind === 'pin').ring;
import {barPoints, isRing, inGap} from '../../../src/format.js';
export function barTube(lv) { // bar lying on a ring tube outside its gaps
  const out = [];
  lv.rings.forEach((b, i) => { if (b.shape.type !== 10) return; const pts = barPoints(b), tb = b.shape.tubeRadius;
    lv.rings.forEach((q, j) => { if (!isRing(q)) return; const c = q.position, band = q.shape.tubeRadius + tb; let worst = 0;
      for (let k = 0; k + 1 < pts.length; k++) { const a = pts[k], e = pts[k + 1], n = Math.ceil(Math.hypot(e.x - a.x, e.y - a.y) / .03);
        for (let s = 0; s <= n; s++) { const p = {x: a.x + (e.x - a.x) * s / n, y: a.y + (e.y - a.y) * s / n}, d = band - Math.abs(Math.hypot(p.x - c.x, p.y - c.y) - q.shape.radius);
          if (d > .02 && !inGap(q, 0, p)) worst = Math.max(worst, d); } }
      if (worst) out.push(`${b.shape.id} on tube of ${q.shape.id} ${worst.toFixed(2)}`); }); });
  return out;
}
