// node gchk.mjs 22 25 ... -> for the picked variant (out/sel.json): solvable under the current engine? line length, time
import fs from 'fs'; import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {searchSolve} from '../../src/engine.js';
const sel = JSON.parse(fs.readFileSync('out/sel.json', 'utf8'));
for (const n of process.argv.slice(2).map(Number)) { const v = sel[n], lv = finish(L[n].make(v.o), n, {G: v.G}); const t = Date.now(), line = searchSolve(lv, 'block', +(process.env.CAP || 40000));
  console.log(n, L[n].name, 'solvable:', !!line, line ? 'line ' + line.length : '', 'old d', v.d, (Date.now() - t) / 1000 + 's'); }
