import fs from 'fs'; import {newGame, playMove} from '../../../src/engine.js';
const L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[34], S = JSON.parse(fs.readFileSync('tests/solutions.json')).level_035;
const id = s => lv0.rings.findIndex(r => r.shape.id === s);
const a = newGame(JSON.parse(JSON.stringify(lv0))), lv = JSON.parse(JSON.stringify(lv0)); lv.rings[id('L0')].shape.points[1].x = -.35; const b = newGame(lv);
S.forEach(([r, d], k) => { if (a.alive[r]) playMove(a, r, d); if (b.alive[r]) playMove(b, r, d);
  const da = a.turn.map((t, i) => Math.abs(t - b.turn[i]) > 1e-6 || a.alive[i] !== b.alive[i] ? lv0.rings[i].shape.id + ' ' + a.turn[i].toFixed(1) + '/' + b.turn[i].toFixed(1) + (a.alive[i] ? 'A' : 'd') + (b.alive[i] ? 'A' : 'd') : '').filter(Boolean);
  if (da.length) { console.log(k, lv0.rings[r].shape.id, d, da.join(', ')); } });
