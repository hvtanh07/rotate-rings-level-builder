import {SAMPLES} from './samples.mjs';
import {moves, key} from './lib.mjs';
import {newGame, solve, jarOrder} from '../src/engine.js';
for (const L of SAMPLES) { const {b} = L.make(); const lv = b.build({id: 'x', G: L.G}); lv.jars = jarOrder(lv);
  const g = newGame(JSON.parse(JSON.stringify(lv))); let t = Date.now(); let n = 0; for (let i = 0; i < 20; i++) n = moves(g).length;
  const tm = (Date.now() - t) / 20; t = Date.now(); const s = solve(lv); console.log(L.name, 'moves', n, tm + 'ms/moves()', 'solve', s.won, s.moves.length, Date.now() - t + 'ms'); }
