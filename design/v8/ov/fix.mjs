// Fix parts that lie on each other (designer, 2026-12-08): writes src/data/levels.json + tests/solutions.json for the changed levels.
import fs from 'fs';
import {spin, hostOf, shiftArm, slidePin} from './lib.mjs';
import {newGame, playMove, won, searchSolve} from '../../../src/engine.js';
import {suggestTime, normalize, analyze, barPoints, check} from '../../../src/format.js';
import {playtestFast, score} from '../../lib.mjs';
import {build} from '../l1115.mjs'; import {P} from '../b2.json.mjs'; import {build as build35} from '../l3135.mjs';
const F = new URL('../../../src/data/levels.json', import.meta.url), D = JSON.parse(fs.readFileSync(F));
const SOL = new URL('../../../tests/solutions.json', import.meta.url), S = JSON.parse(fs.readFileSync(SOL));
const P15 = JSON.parse(process.env.P15), P35 = {ord: [7, 10, 4, 5, 16, 9, 11, 0, 12, 1, 8, 13, 2, 15, 3, 14, 6], g: {0: 295, 1: 65, 3: 285, 5: 175, 7: 185, 12: 115}, be: -.3, ps: 340};
const ix = (lv, id) => lv.rings.findIndex(r => r.shape.id === id);
const sp = (lv, id, d) => spin(lv, ix(lv, id), hostOf(lv, ix(lv, id)), d);
const knot = lv => { const A = analyze(lv); for (const id of ['K0', 'K1']) { const i = ix(lv, id), k = A.locks.find(L => L.piece === i && L.kind === 'arm'); shiftArm(lv, i, A.owner[i], k.ring, .18); } };
const endAt = (lv, id, k, wx) => { const b = lv.rings[ix(lv, id)]; b.shape.points[k].x = (wx - b.position.x) / Math.cos(b.eulerAngles.z * Math.PI / 180); };
const FIX = {
  8: lv => endAt(lv, 'L0', 1, 1.8),
  12: knot, 20: knot,
  25: lv => sp(lv, 'H2', 30), 27: lv => slidePin(lv, ix(lv, 'H2'), -.25), 30: lv => sp(lv, 'H0', 20), 33: lv => sp(lv, 'B1', -25),
  35: lv => { lv.rings[ix(lv, 'L1')].shape.points[1].x = .2; lv.jars[0].count = 2; lv.jars.splice(13, 1); sp(lv, 'H1', 25); },
  37: lv => { sp(lv, 'H0', -10); sp(lv, 'H1', 10); }, 38: lv => sp(lv, 'H1', -10), 39: lv => sp(lv, 'H3', -10), 40: lv => sp(lv, 'B0', -170)
};
const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : [8, 12, 15, 20, 25, 27, 30, 33, 35, 37, 38, 39, 40];
for (const n of only) {
  const old = D.levels[n - 1]; let L;
  if (n === 15 || n === 35) { L = n === 15 ? build(15, {...P[15], ...P15}).lv : build35(35, P35).lv; L.id = old.id; L.mode = old.mode; } else { L = JSON.parse(JSON.stringify(old)); FIX[n](L); }
  L.seed = 8000 + n;
  let line = searchSolve(L, 'block', 60000);
  if (false) { const s = S.level_035, l1 = ix(L, 'L1'), r2 = ix(L, 'R2'); line = [...s.slice(0, 29), [r2, 90], [l1, 1.9], ...s.slice(31)].map(([ring, delta]) => ({ring, delta})); }
  if (!line) throw new Error('no line ' + n);
  const g = newGame(JSON.parse(JSON.stringify(L))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta);
  if (!won(g)) throw new Error('line does not replay ' + n);
  L.difficulty = score(playtestFast(L)); L.timeLimit = suggestTime(L.difficulty);
  S[old.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]);
  D.levels[n - 1] = normalize(L);
  const w = check(L).filter(p => /lie on each other|lies on the tube|touch|through the tube/.test(p.text)).map(p => p.text);
  console.log(n, 'd', old.difficulty, '->', L.difficulty, 't', L.timeLimit, 'line', line.length, w.length ? w : '');
}
if (!process.env.ONLY) { // 25 <-> 30 so the hard levels keep rising
  const a = D.levels[24], b = D.levels[29], sa = S.level_025, sb = S.level_030;
  [a.id, b.id] = [b.id, a.id]; [a.seed, b.seed] = [b.seed, a.seed]; D.levels[24] = b; D.levels[29] = a; S.level_025 = sb; S.level_030 = sa; }
console.log('hard', [10, 15, 20, 25, 30, 35, 40].map(n => D.levels[n - 1].difficulty).join(' '));
fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n'); fs.writeFileSync(SOL, JSON.stringify(S));
