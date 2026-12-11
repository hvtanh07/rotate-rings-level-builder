// node nn2.mjs levels... : can the level be won without a nudge? DFS with a seen set (moves that break or release first)
import fs from 'fs'; import {parseLevels} from '../../src/format.js'; import {newGame, won} from '../../src/engine.js'; import {moves, key} from '../lib.mjs';
const _D = parseLevels(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url), 'utf8')); const LV = _D.levels || _D;
const lying = (a, A) => a.locks.some(L => !L.on && L.kind === 'arm' && L.owner === A && L.at !== undefined && Math.abs(a.turn[A] - L.at) < 1e-6);
const live = g => g.alive.filter(Boolean).length, rel = (a, b) => b.locks.filter((L, i) => a.locks[i].on && !L.on).length;
export function dfs(lv, nn = true, cap = +(process.env.CAP || 150000)) {
  const g0 = newGame(JSON.parse(JSON.stringify(lv))), seen = new Set([key(g0)]); let n = 0;
  const go = (g, path) => { if (won(g)) return path; if (++n > cap) return undefined;
    const ms = moves(g).filter(m => !(nn && lying(g, m.ring) && !rel(g, m.g) && live(g) === live(m.g)))
      .map(m => ({m, s: (live(g) - live(m.g)) * 10 + rel(g, m.g)})).sort((x, y) => y.s - x.s);
    for (const {m} of ms) { const k = key(m.g); if (seen.has(k)) continue; seen.add(k); const r = go(m.g, [...path, m]); if (r !== null) return r; }
    return null; };
  const r = go(g0, []); return r === undefined ? 'cap' : r; }
if (process.argv[1] && process.argv[1].endsWith('nn2.mjs')) for (const n of process.argv.slice(2).map(Number)) { const t = Date.now(); const r = dfs(LV[n - 1]);
  console.log(n, r === 'cap' ? 'CAP' : r ? 'ok ' + r.length : 'NEEDS NUDGE', ((Date.now() - t) / 1000).toFixed(0) + 's'); }
