import fs from 'fs'; import {overlaps, shiftArm} from './lib.mjs'; import {searchSolve} from '../../../src/engine.js'; import {check, analyze} from '../../../src/format.js'; import {playtestFast, score} from '../../lib.mjs';
const n = +process.argv[2], L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[n - 1], A0 = analyze(lv0);
const ids = ['K0', 'K1'].map(id => lv0.rings.findIndex(r => r.shape.id === id));
const ends = ids.map(i => { const k = A0.locks.find(L => L.piece === i && L.kind === 'arm'); return [A0.owner[i], k.ring]; });
console.log(ends);
for (const s of [.13, .15, .18, .2]) { const lv = JSON.parse(JSON.stringify(lv0)); ids.forEach((i, k) => shiftArm(lv, i, ends[k][0], ends[k][1], s));
  const ov = overlaps(lv), ch = check(lv).filter(p => p.lvl !== 'info').map(p => p.text), A = analyze(lv), still = ids.every((i, k) => A.locks.some(L => L.piece === i && L.ring === ends[k][1]));
  const so = searchSolve(lv, 'block', 30000); console.log(n, s, 'ov', ov.map(o => o.t), 'hooks', still, ch, so ? 'ok d ' + score(playtestFast(lv)) : 'unsolvable', 'old', lv0.difficulty); }
