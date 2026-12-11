// node nw.mjs N : a winning line (DFS, nudges allowed) and where it nudges: ring, and whose hook lies in the way
import fs from 'fs'; import {parseLevels} from '../../src/format.js'; import {newGame} from '../../src/engine.js'; import {dfs} from './nn2.mjs';
import {L as LL} from './lv.mjs'; import {finish} from './lat.mjs'; const O = JSON.parse(process.env.O || '{}');
const live = g => g.alive.filter(Boolean).length;
for (const n of process.argv.slice(2).map(Number)) { const lv = finish(LL[n].make(O), n, {G: {}}), p = dfs(lv, false); if (!p || p === 'cap') { console.log(n, p); continue; }
  let a = newGame(JSON.parse(JSON.stringify(lv))); const out = [];
  p.forEach((m, k) => { const b = m.g, ly = a.locks.filter(L => !L.on && L.kind === 'arm' && L.owner === m.ring && L.at !== undefined && Math.abs(a.turn[m.ring] - L.at) < 1e-6);
    const rel = b.locks.filter((L, i) => a.locks[i].on && !L.on).length;
    if (ly.length && !rel && live(a) === live(b)) out.push(`#${k + 1} ring ${m.ring} (${lv.rings[m.ring].colorIndex}) hook on ${ly.map(L => L.ring).join(',')}`); a = b; });
  console.log(n, 'len', p.length, out.join(' | ')); }
