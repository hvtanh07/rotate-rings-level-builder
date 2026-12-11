// node hk.mjs levels... : old rule vs re-hook rule (designer 2026-12-11): solvable? line length, quiet moves (no release/clear)
import fs from 'fs'; import {parseLevels} from '../../src/format.js';
import {newGame, playMove, won, HOOK_RULE, searchSolve} from '../../src/engine.js';
const _D = parseLevels(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url), 'utf8')); const LV = _D.levels || _D;
const MS = +(process.env.MS || 40000);
const run = (lv, rh) => { HOOK_RULE.rehook = rh; const t = Date.now(); const line = searchSolve(JSON.parse(JSON.stringify(lv)), 'block', MS);
  if (!line) return {ok: false, s: ((Date.now() - t) / 1000) | 0};
  const g = newGame(JSON.parse(JSON.stringify(lv))); const quiet = [], re = [];
  line.forEach(({ring, delta}, k) => { const a = g.alive.filter(Boolean).length, l = g.locks.filter(L => L.on).length; playMove(g, ring, delta);
    if (g.events.some(e => e.type === 'rehook')) re.push(k);
    if (g.alive.filter(Boolean).length === a && g.locks.filter(L => L.on).length >= l) quiet.push(k + ':' + ring + '@' + Math.round(delta)); });
  return {ok: won(g), n: line.length, quiet, re, line: line.map(m => [m.ring, Math.round(m.delta)]), s: ((Date.now() - t) / 1000) | 0}; };
for (const n of process.argv.slice(2).map(Number)) { const lv = LV[n - 1]; const A = run(lv, false), B = run(lv, true);
  console.log(JSON.stringify({n, old: {ok: A.ok, n: A.n, q: A.quiet}, neu: {ok: B.ok, n: B.n, q: B.quiet, re: B.re, s: B.s}, line: B.line})); }
