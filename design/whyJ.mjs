// node design/whyJ.mjs levels.json k  -> BFS 6000 states, best state
import fs from 'fs'; import {moves} from './lib.mjs'; import {newGame} from '../src/engine.js'; import {parseLevels} from '../src/format.js';
const D = parseLevels(fs.readFileSync(process.argv[2], 'utf8')), lv = (D.levels || D)[+process.argv[3]];
const key = g => g.alive.map(a => a ? 1 : 0).join('') + '|' + g.turn.map(t => Math.round(((t % 360) + 360) % 360)).join(',');
let best = null, seen = new Set(), q = [{g: newGame(lv), path: []}];
while (q.length && seen.size < +(process.argv[4] || 3000)) { const s = q.shift(); const left = s.g.alive.filter(Boolean).length; if (!best || left < best.left) best = {left, s};
  for (const m of moves(s.g)) { const k = key(m.g); if (seen.has(k)) continue; seen.add(k); q.push({g: m.g, path: [...s.path, `${lv.rings[m.ring].shape.id}:${Math.round(m.delta)}${m.bump ? 'b' : ''}`]}); } }
const g = best.s.g; console.log('states', seen.size, 'best left', best.left, best.s.path.join(' '));
console.log('left:', lv.rings.map((r, i) => g.alive[i] ? r.shape.id : '').filter(Boolean).join(' '));
console.log('moves there:', moves(g).map(m => lv.rings[m.ring].shape.id + ':' + Math.round(m.delta) + (m.bump ? 'b' : '')).join(' '));
