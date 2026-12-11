// node nudge.mjs [file.json idx] | levels... : shortest line under the re-hook rule; flags nudges (a ring turned only
// to move its let-go hook out of another ring's way: no release, no break)
import fs from 'fs'; import {parseLevels} from '../../src/format.js'; import {newGame, won} from '../../src/engine.js'; import {moves, key} from '../lib.mjs';
const _D = parseLevels(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url), 'utf8')); const LV = _D.levels || _D;
const isNudge = (a, b, A) => a.locks.some(L => !L.on && L.kind === 'arm' && L.owner === A && L.at !== undefined && Math.abs(a.turn[A] - L.at) < 1e-6)
  && !b.locks.some((L, i) => a.locks[i].on && !L.on) && a.alive.filter(Boolean).length === b.alive.filter(Boolean).length;
// shortest line; nn = true: never nudge (a level that needs a nudge to win is flagged)
export function shortest(lv, nn = false) {
  const g0 = newGame(JSON.parse(JSON.stringify(lv))); let frontier = [{g: g0, path: []}], seen = new Set([key(g0)]);
  while (frontier.length) { const next = [];
    for (const s of frontier) for (const m of moves(s.g)) { if (nn && isNudge(s.g, m.g, m.ring)) continue; const k = key(m.g); if (seen.has(k)) continue; seen.add(k);
      const p = [...s.path, {ring: m.ring, delta: m.delta, from: s.g, g: m.g}]; if (won(m.g)) return p; next.push({g: m.g, path: p}); }
    frontier = next.slice(0, 6000); }
  return null;
}
export function nudges(path) { const out = [];
  path.forEach((st, k) => { const a = st.from, b = st.g, A = st.ring;
    const lyingA = a.locks.some(L => !L.on && L.kind === 'arm' && L.owner === A && L.at !== undefined && Math.abs(a.turn[A] - L.at) < 1e-6);
    const rel = b.locks.filter((L, i) => a.locks[i].on && !L.on).length, brk = a.alive.filter(Boolean).length - b.alive.filter(Boolean).length;
    if (lyingA && !rel && !brk) out.push(k + 1); });
  return out; }
if (process.argv[1] && process.argv[1].endsWith('nudge.mjs')) for (const n of process.argv.slice(2).map(Number)) { const p = shortest(LV[n - 1]), q = shortest(LV[n - 1], true);
  console.log(n, p ? `min ${p.length} nudges [${nudges(p)}]` : 'NO LINE', '| no-nudge:', q ? q.length : 'NEEDS NUDGE'); }
