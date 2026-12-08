import fs from 'fs'; import {spin, hostOf} from './lib.mjs'; import {newGame, playMove, won} from '../../../src/engine.js';
const L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[34], S = JSON.parse(fs.readFileSync('tests/solutions.json')).level_035;
const id = s => lv0.rings.findIndex(r => r.shape.id === s);
for (const mode of ['none', 'H1', 'L0', 'both']) {
  const lv = JSON.parse(JSON.stringify(lv0));
  if (mode === 'H1' || mode === 'both') spin(lv, id('H1'), hostOf(lv0, id('H1')), 25);
  if (mode === 'L0' || mode === 'both') lv.rings[id('L0')].shape.points[1].x = -.35;
  const g = newGame(lv); let k = 0;
  for (const [r, d] of S) { const before = JSON.stringify(g.turn) + g.alive.join(); if (g.alive[r]) playMove(g, r, d); k++; }
  console.log(mode, won(g), 'alive', g.alive.map((a, i) => a ? lv.rings[i].shape.id : '').filter(Boolean).join(' '));
}
