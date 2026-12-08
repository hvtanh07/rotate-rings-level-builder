// node audit.mjs -> per level: pieces present and what the stored line actually uses (bomb blast, bar slide, gear turn, lock open, closed ring)
import fs from 'fs'; import {newGame, playMove} from '../../src/engine.js';
const L = JSON.parse(fs.readFileSync('../../src/data/levels.json')).levels, S = JSON.parse(fs.readFileSync('../../tests/solutions.json'));
for (let n = 6; n <= 40; n++) { const lv = L[n - 1], R = lv.rings, has = t => R.filter(r => r.shape.type === t).length;
  const g = newGame(JSON.parse(JSON.stringify(lv))), use = {bomb: 0, bar: 0, gear: 0, lock: 0, closed: 0};
  for (const [i, d] of S[lv.id]) { const r = R[i], before = g.alive.slice(); if (r.shape.type === 10) use.bar++; if (r.gearWith.length) use.gear++;
    playMove(g, i, d); before.forEach((a, j) => { if (a && !g.alive[j]) { if (R[j].shape.type === 11) use.bomb++; if (R[j].locked) use.lock++; if (R[j].shape.type === 0) use.closed++; } }); }
  console.log(n, `rings ${R.filter(r => r.shape.type <= 1).length} closed ${has(0)} bars ${has(10)} pins ${has(9)} bombs ${has(11)} locks ${R.filter(r => r.locked).length} gears ${R.filter(r => r.gearWith.length).length}`, '| line', S[lv.id].length, JSON.stringify(use)); }
