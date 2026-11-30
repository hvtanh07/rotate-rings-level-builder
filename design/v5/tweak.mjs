// Small layout tweak so jar order matters: add a free stub on ring Q that swings into neighbour ring P,
// and put P's jar after Q's. A player who frees P too early leaves it on the board, where it stops Q.
import fs from 'fs';
import {playtestFast} from '../lib.mjs';
import {clearOrder, jarPiece} from '../../src/engine.js';
import {check, makePiece, isRing, TYPE} from '../../src/format.js';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const n = +process.argv[2], MAX = +(process.argv[3] || 24);
const lv0 = JSON.parse(JSON.stringify(L[n - 1]));
const R = lv0.rings, order = clearOrder(lv0);
const jars0 = lv0.jars.length;
const units = order.map(i => R[i].colorIndex);
let cap = n <= 10 ? 1 : 2;
const group = seq => { const out = []; for (const c of seq) { const t = out.at(-1); if (t && t.color === c && t.count < cap) t.count++; else out.push({color: c, count: 1}); } return out; };
if (group(units).length <= 5) cap = 1;
const ev = lv => { const t = playtestFast(lv); return {win: t.canWin, min: t.minMoves, stuck: t.stuckRate, d: +(2 * t.rings + 2.5 * t.minMoves + 40 * t.stuckRate).toFixed(1)}; };
const nat = {jars: group(units)};
const baseLv = {...JSON.parse(JSON.stringify(lv0)), jars: nat.jars};
const base = ev(baseLv);
const P = r => r.position, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const cands = [];
order.forEach((p, kp) => { if (!isRing(R[p])) return;
  order.forEach((q, kq) => { if (q === p || !isRing(R[q])) return;
    const d = dist(P(R[p]), P(R[q])), gap = d - R[p].shape.radius - R[q].shape.radius;
    if (gap > .9) return;
    const a0 = Math.atan2(P(R[p]).y - P(R[q]).y, P(R[p]).x - P(R[q]).x) * 180 / Math.PI;
    for (const off of [45]) cands.push({p, q, kp, kq, a: a0, off, len: gap + .35, gapd: gap});
  });
});
// prefer early P, late Q
cands.sort((x, y) => (x.kp - y.kp) || (y.kq - x.kq) || (x.off - y.off));
const out = [];
for (const c of cands) {
  if (out.length >= MAX) break;
  const lv = JSON.parse(JSON.stringify(lv0)), A = lv.rings[c.q];
  for (const s of [-1, 1]) { const a = c.a + s * c.off, k = makePiece(lv, TYPE.CONNECTOR);
    const u = {x: Math.cos(a * Math.PI / 180), y: Math.sin(a * Math.PI / 180)}, m = A.shape.radius + c.len / 2;
    k.position.x = +(A.position.x + u.x * m).toFixed(4); k.position.y = +(A.position.y + u.y * m).toFixed(4); k.eulerAngles.z = +a.toFixed(2);
    k.shape.legLength = +c.len.toFixed(3); k.shape.hook = false; k.colorIndex = A.colorIndex; k.shape.id = 'S' + c.q + (s > 0 ? 'a' : 'b'); lv.rings.push(k); }
  if (check(lv).some(p => p.lvl === 'bad' || /starts inside|touch:|gap of its own/.test(p.text))) continue;
  const plain = ev({...JSON.parse(JSON.stringify(lv)), jars: nat.jars});
  if (!plain.win) { console.error(n, R[c.p].shape.id, '->', R[c.q].shape.id, 'plain X'); continue; }
  for (const dl of [2, 3, 5]) {
    const seq = [...order]; seq.splice(seq.indexOf(c.p), 1); seq.splice(Math.min(seq.length, c.kp + dl), 0, c.p);
    const lvo = {...JSON.parse(JSON.stringify(lv)), jars: group(seq.map(i => R[i].colorIndex))};
    const r = ev(lvo);
    out.push({...c, dl, plainD: plain.d, plainWin: plain.win, plainStuck: plain.stuck, ...r, lv: lvo});
    console.error(n, R[c.p].shape.id, '->', R[c.q].shape.id, 'delay', dl, 'plain', plain.d, 's' + Math.round(plain.stuck * 100), '| ordered', r.d, r.win ? 'W' : 'X', 's' + Math.round(r.stuck * 100));
    if (r.win && r.stuck > plain.stuck + .2) break;
  }
}
const best = out.filter(o => o.win && o.plainWin).sort((a, b) => (b.stuck - b.plainStuck) - (a.stuck - a.plainStuck) || b.d - a.d)[0];
fs.writeFileSync(new URL(`./out/t${n}.json`, import.meta.url), JSON.stringify({n, base, best: best || null, tried: out.map(({lv, ...o}) => o)}));
console.log(n, 'base', base.d, 's' + Math.round(base.stuck * 100), 'tried', out.length, 'best', best ? `${best.d} s${Math.round(best.stuck * 100)} (${R[best.p].shape.id}->${R[best.q].shape.id})` : 'none');
