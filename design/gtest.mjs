// node design/gtest.mjs '<spec json>' seeds  -> per seed: win, bot moves, stuck of 12 random runs, warnings
import {gridLevel} from './gen.mjs';
import {moves} from './lib.mjs';
import {solve, newGame, won, jarOrder} from '../src/engine.js';
import {check} from '../src/format.js';
const spec = JSON.parse(process.argv[2]), N = +(process.argv[3] || 6);
for (let s = 1; s <= N; s++) {
  const {b} = gridLevel({...spec, seed: s}); const lv = b.build({id: 'g'}); const t = Date.now();
  const w = check(lv).filter(p => p.lvl !== 'ok').map(p => p.text);
  const sol = solve(lv, 'block', 400, +(process.env.MS || 600)); let stuck = 0, seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  if (sol.won) { lv.jars = jarOrder(lv); for (let k = 0; k < 12; k++) { let g = newGame(JSON.parse(JSON.stringify(lv))), n = 0; while (!won(g) && n < 60) { const ms = moves(g); if (!ms.length) break; g = ms[Math.floor(rnd() * ms.length)].g; n++; } if (!won(g)) stuck++; } }
  console.log(s, sol.won ? 'win' : 'LOST', sol.moves.length, 'stuck', stuck + '/12', Date.now() - t + 'ms', w.slice(0, 3).join(' | '));
}
