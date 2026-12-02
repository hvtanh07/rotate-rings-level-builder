// Jar pressure of a level: every first move, how many moves the win takes after it (BFS), and the obvious move.
import {moves, key} from '../lib.mjs';
import {newGame, won} from '../../src/engine.js';
export function minWin(g0, cap = 60000) {
  let fr = [g0]; const seen = new Set([key(g0)]);
  for (let d = 0; fr.length && d < 60; d++) {
    const nx = [];
    for (const x of fr) { if (won(x)) return d; for (const m of moves(x)) { const k = key(m.g); if (!seen.has(k)) { seen.add(k); nx.push(m.g); } } }
    if (seen.size > cap) return null; fr = nx;
  }
  return Infinity;
}
// releases = hooks let go; obvious = the shortest turn that lets go of a hook
export function pressure(lv) {
  const g = newGame(JSON.parse(JSON.stringify(lv))), on = x => x.locks.filter(L => L.on).length, l0 = on(g);
  const ms = moves(g).map(m => ({ring: m.ring, delta: Math.round(m.delta), rel: l0 - on(m.g), cleared: m.cleared, parked: m.g.parked.length, after: minWin(m.g)}));
  const best = Math.min(...ms.map(m => m.after ?? Infinity));
  const rel = ms.filter(m => m.rel > 0).sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta));
  const obvious = rel[0];
  return {min: best + 1, moves: ms, obvious, obviousCost: obvious ? (obvious.after ?? Infinity) - best : 0, wrong: ms.filter(m => (m.after ?? Infinity) > best).length, choices: ms.length};
}
