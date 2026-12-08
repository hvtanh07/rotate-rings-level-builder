import fs from 'fs'; import {newGame, playMove, won} from '../../../src/engine.js';
const L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[34], S = JSON.parse(fs.readFileSync('tests/solutions.json')).level_035;
const id = s => lv0.rings.findIndex(r => r.shape.id === s), l1 = id('L1'), r2 = id('R2');
for (const e of [.2, .32]) {
  const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[l1].shape.points[1].x = e; const g = newGame(lv);
  const line = [...S.slice(0, 29), [r2, 90], [l1, +process.env.S], ...S.slice(31)];
  line.forEach(([r, d]) => { if (g.alive[r]) playMove(g, r, d); });
  console.log(e, won(g), g.alive.map((a, i) => a ? lv.rings[i].shape.id : '').filter(Boolean).join(' '), 'L1 turn', g.turn[l1]);
}
{ const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[l1].shape.points[1].x = .2; const g = newGame(lv);
  [...S.slice(0, 29), [r2, 90], [l1, 1.9]].forEach(([r, d]) => { if (g.alive[r]) playMove(g, r, d); });
  console.log('locks on L1', g.locks.filter(L => L.ring === l1 || L.piece === l1).map(L => L.kind + ' ' + lv.rings[L.piece].shape.id + '->' + lv.rings[L.ring].shape.id + ' on ' + L.on));
  console.log('L1 events', g.events.slice(-10)); }
