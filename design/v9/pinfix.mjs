// node pinfix.mjs N.. -> moves pins that sit too close to a ring or lie on a part: pins on rings spin along the ring,
// pins on bars slide along the bar. Keeps the level solvable. Prints the fixed level JSON per line (n, lv) to out/pinfix.jsonl
import fs from 'fs'; import {analyze, barPoints} from '../../src/format.js'; import {searchSolve} from '../../src/engine.js'; import {strict} from './lib9.mjs';
const L = JSON.parse(fs.readFileSync(process.env.F || '../../src/data/levels.json')).levels;
const pinBad = (lv, i) => strict(lv).w.filter(t => t.includes(lv.rings[i].shape.id + ' ') || t.includes(lv.rings[i].shape.id + ' and'));
function spin(lv, i, c, D) { const r = lv.rings[i], a = D * Math.PI / 180, dx = r.position.x - c.x, dy = r.position.y - c.y;
  r.position.x = +(c.x + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(4); r.position.y = +(c.y + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(4); r.eulerAngles.z = +(r.eulerAngles.z + D).toFixed(3); }
function slide(lv, i, bar, s) { const pts = barPoints(lv.rings[bar]), a = pts[0], b = pts[pts.length - 1], L = Math.hypot(b.x - a.x, b.y - a.y), u = {x: (b.x - a.x) / L, y: (b.y - a.y) / L}, r = lv.rings[i];
  r.position.x = +(r.position.x + u.x * s).toFixed(4); r.position.y = +(r.position.y + u.y * s).toFixed(4);
  const t = (r.position.x - a.x) * u.x + (r.position.y - a.y) * u.y; return t > .15 && t < L - .15; }
const out = [];
for (const n of process.argv.slice(2).map(Number)) {
  let lv = JSON.parse(JSON.stringify(L[n - 1])); const w0 = strict(lv).w.length;
  const pins = lv.rings.map((r, i) => i).filter(i => lv.rings[i].shape.type === 9 && pinBad(lv, i).length);
  for (const i of pins) {
    const k = analyze(lv).locks.find(q => q.piece === i && q.kind === 'pin'); let best = null;
    const steps = k.onBar ? [.05, -.05, .1, -.1, .15, -.15, .2, -.2, .25, -.25, .3, -.3, .4, -.4, .5, -.5, .6, -.6] : [5, -5, 10, -10, 15, -15, 20, -20, 25, -25, 30, -30, 40, -40, 50, -50, 60, -60, 75, -75, 90, -90];
    for (const s of steps) { const t = JSON.parse(JSON.stringify(lv));
      if (k.onBar) { if (!slide(t, i, k.ring, s)) continue; } else spin(t, i, lv.rings[k.ring].position, s);
      if (pinBad(t, i).length || strict(t).w.length >= strict(lv).w.length) continue;
      if (!searchSolve(t, 'block', 20000)) continue; best = {t, s}; break; }
    if (best) { lv = best.t; console.log(n, lv.rings[i].shape.id, 'moved', best.s); } else console.log(n, lv.rings[i].shape.id, 'NO FIX');
  }
  console.log(n, 'warn', w0, '->', strict(lv).w.length, strict(lv).w.join(' | '));
  out.push({n, lv});
}
fs.writeFileSync('out/pinfix.jsonl', out.map(o => JSON.stringify(o)).join('\n') + '\n');
