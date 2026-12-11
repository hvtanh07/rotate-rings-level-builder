// node tr.mjs N : shortest line (engine search) of tool level N under the current rules, with breaks (*) and releases
import fs from 'fs'; import {parseLevels} from '../../src/format.js'; import {searchSolve, newGame, playMove} from '../../src/engine.js';
const D = parseLevels(fs.readFileSync('../../src/data/levels.json', 'utf8')), LV = D.levels || D;
for (const n of process.argv.slice(2).map(Number)) { const lv = LV[n - 1], g = newGame(JSON.parse(JSON.stringify(lv))); const ln = searchSolve(lv, 'block', 40000) || [];
  console.log(n, lv.name, 'rings', lv.rings.filter(r => r.shape.type === 1 || r.shape.type === 0).length, 'len', ln.length);
  for (const m of ln) { g.events = []; playMove(g, m.ring, m.delta); console.log('  ', m.ring, Math.round(m.delta), g.events.filter(e => e.type !== 'move').map(e => e.type + (e.piece ?? e.lock ?? '')).join(' ')); } }
