// node rehook.mjs [levels...]: replay stored lines with HOOK_RULE.rehook on; for a failing level, try the full search
import fs from 'fs'; import {parseLevels} from '../../src/format.js';
import {newGame, playMove, won, HOOK_RULE, searchSolve} from '../../src/engine.js';
const _D = parseLevels(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url), 'utf8')); const LV = _D.levels || _D;
const LINES = JSON.parse(fs.readFileSync(new URL('../../tests/solutions.json', import.meta.url), 'utf8'));
const pick = process.argv.slice(2).map(Number); const deep = process.env.DEEP;
if (process.env.TOG) HOOK_RULE.together = true; else HOOK_RULE.rehook = true;
for (const [k, lv] of LV.entries()) {
  if (pick.length && !pick.includes(k + 1)) continue;
  const g = newGame(JSON.parse(JSON.stringify(lv))); let re = 0;
  for (const [i, d] of LINES[lv.id]) if (g.alive[i]) { playMove(g, i, d); re += g.events.filter(e => e.type === 'rehook').length; }
  let s = won(g) ? 'line ok' : 'LINE FAILS';
  if (!won(g) && deep) { const t = Date.now(); const r = searchSolve(JSON.parse(JSON.stringify(lv)), 'block', +deep); s += ' | search: ' + (r ? 'solvable ' + r.length : 'NO SOLUTION') + ' ' + ((Date.now() - t) / 1000).toFixed(0) + 's'; }
  console.log(k + 1, s, re ? 'rehooks ' + re : '');
}
