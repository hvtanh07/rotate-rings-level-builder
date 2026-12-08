// node grow.mjs N tries seed target maxKids [file] -> JSON lines of clean solvable variants: random gaps + up to maxKids small rings hung on the level
import fs from 'fs'; import {searchSolve} from '../../src/engine.js'; import {playtestFast, score} from '../lib.mjs'; import {strict} from './lib9.mjs';
import {makePiece, placeArm, TYPE} from '../../src/format.js';
const [N, tries, sd, target, maxK, file] = process.argv.slice(2);
const base = (process.argv[1] || '').endsWith('grow.mjs') ? JSON.parse(fs.readFileSync(file || 'work.json')).levels[+N - 1] : null;
let seed = +sd; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const P = +(process.env.P || .35);
export function apply(base, spec) {
  const lv = JSON.parse(JSON.stringify(base));
  for (const [i, a] of Object.entries(spec.G)) lv.rings[i].shape.gaps[0].centerDegrees = a;
  for (const k of spec.K) { const h = lv.rings[k.h], d = h.shape.radius + k.r + .35, x = h.position.x + d * Math.cos(k.a * Math.PI / 180), y = h.position.y + d * Math.sin(k.a * Math.PI / 180);
    const q = makePiece(lv, TYPE.RING, {position: {x: +x.toFixed(4), y: +y.toFixed(4), z: 0}, colorIndex: k.c}); q.shape.radius = k.r; q.shape.gaps[0].centerDegrees = k.g; lv.rings.push(q);
    const qi = lv.rings.length - 1, c = makePiece(lv, TYPE.CONNECTOR); lv.rings.push(c); placeArm(lv, lv.rings.length - 1, qi, k.h); lv.jars.push({color: k.c, count: 1}); }
  return lv;
}
if (N && (process.argv[1] || '').endsWith('grow.mjs')) {
  const gi = base.rings.map((r, i) => i).filter(i => base.rings[i].shape.type === 1 && base.rings[i].shape.gaps.length === 1);
  const hosts = base.rings.map((r, i) => i).filter(i => base.rings[i].shape.type <= 1);
  const cols = [...new Set(base.rings.filter(r => r.shape.type <= 1).map(r => r.colorIndex))];
  for (let t = 0; t < +tries; t++) {
    const spec = {G: {}, K: []};
    for (const i of gi) if (t > 0 && rnd() < P) spec.G[i] = Math.floor(rnd() * 72) * 5;
    const nk = Math.floor(rnd() * (+maxK + 1));
    for (let k = 0; k < nk; k++) spec.K.push({h: hosts[Math.floor(rnd() * hosts.length)], a: Math.floor(rnd() * 72) * 5, r: [.45, .5, .55][Math.floor(rnd() * 3)], g: Math.floor(rnd() * 72) * 5, c: cols[Math.floor(rnd() * cols.length)]});
    const lv = apply(base, spec), st = strict(lv); if (st.w.length) { if (process.env.V) console.log('x', st.w[0]); continue; }
    const line = searchSolve(lv, 'block', 20000); if (!line) continue;
    const r = playtestFast(lv), d = score(r);
    console.log(JSON.stringify({d, min: r.minMoves, stuck: r.stuckRate, rings: st.rings, frame: st.frame, line: line.length, spec}));
  }
}
