// helpers to edit work.json levels: load(n), save(n, lv), del(lv, ...ids), closed(lv, id)
import fs from 'fs';
export const W = 'work.json';
export const load = n => JSON.parse(fs.readFileSync(W)).levels[n - 1];
export function save(n, lv) { const D = JSON.parse(fs.readFileSync(W)); D.levels[n - 1] = lv; fs.writeFileSync(W, JSON.stringify(D)); }
export const ix = (lv, id) => lv.rings.findIndex(r => r.shape.id === id);
// remove pieces by id; fixes gearWith / keyHolder indexes
export function del(lv, ...ids) {
  const gone = ids.map(id => ix(lv, id)).filter(i => i >= 0).sort((a, b) => b - a);
  for (const i of gone) { lv.rings.splice(i, 1);
    lv.rings.forEach(r => { r.gearWith = r.gearWith.filter(j => j !== i).map(j => j > i ? j - 1 : j); if (r.keyHolder === i) r.keyHolder = -1; else if (r.keyHolder > i) r.keyHolder--; }); }
  return lv;
}
export function closed(lv, id) { const r = lv.rings[ix(lv, id)]; r.shape.type = 0; r.shape.gaps = []; return lv; }
// drop one jar unit per removed colored piece (last matching jar first)
export function dropJars(lv, colors) { for (const c of colors) { for (let k = lv.jars.length - 1; k >= 0; k--) if (lv.jars[k].color === c) { if (lv.jars[k].count > 1) lv.jars[k].count--; else lv.jars.splice(k, 1); break; } } return lv; }
// jars check: every colored piece has a unit
export function jarOk(lv) { const need = {}, have = {}; lv.rings.forEach(r => { if ((r.shape.type <= 1 || r.shape.type === 10) && r.colorIndex >= 0) need[r.colorIndex] = (need[r.colorIndex] || 0) + 1; }); lv.jars.forEach(j => have[j.color] = (have[j.color] || 0) + j.count); return JSON.stringify(Object.entries(need).sort()) === JSON.stringify(Object.entries(have).sort()); }
// append a ring cloned from ring `like`, at (x, y), radius r, gap g, color c (adds one jar unit at the end)
export function addRing(lv, like, x, y, r, g, c, id) { const q = JSON.parse(JSON.stringify(lv.rings[ix(lv, like)])); q.shape.id = id; q.position.x = x; q.position.y = y; q.shape.radius = r; q.shape.type = 1;
  q.shape.gaps = [{centerDegrees: g, widthDegrees: q.shape.gaps[0]?.widthDegrees || 46.98}]; q.colorIndex = c; q.gearWith = []; q.locked = false; q.keyHolder = -1; lv.rings.push(q); lv.jars.push({color: c, count: 1}); return lv.rings.length - 1; }
export function move(lv, ids, dx, dy) { for (const id of ids) { const r = lv.rings[ix(lv, id)]; r.position.x = +(r.position.x + dx).toFixed(4); r.position.y = +(r.position.y + dy).toFixed(4); } }
// spin pieces around a center by D degrees (rings keep their gap relative to the turn)
export function spinAround(lv, ids, c, D) { const a = D * Math.PI / 180; for (const id of ids) { const r = lv.rings[ix(lv, id)], dx = r.position.x - c.x, dy = r.position.y - c.y;
  r.position.x = +(c.x + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(4); r.position.y = +(c.y + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(4);
  if (r.shape.type === 1) r.shape.gaps.forEach(g => g.centerDegrees = ((g.centerDegrees + D) % 360 + 360) % 360); else r.eulerAngles.z = +(r.eulerAngles.z + D).toFixed(3); } }
