// A jar-blind player: always takes the shortest turn that lets go of a hook (the obvious move), else the shortest turn.
// Returns {won, moves}. Used to pick jar orders that punish not reading the jars.
import {moves} from '../lib.mjs';
import {newGame, won} from '../../src/engine.js';
export function blind(lv, cap = 60) {
  let g = newGame(JSON.parse(JSON.stringify(lv))), n = 0; const seen = new Set(), line = [];
  const on = x => x.locks.filter(L => L.on).length;
  while (!won(g) && n < cap) {
    const l0 = on(g), a0 = g.alive.filter(Boolean).length;
    const ms = moves(g).filter(m => !seen.has(JSON.stringify(m.g.turn) + m.g.alive.join('')));
    if (!ms.length) break;
    const rank = m => (on(m.g) < l0 || m.g.alive.filter(Boolean).length < a0 ? 0 : 1000) + Math.abs(m.delta);
    ms.sort((a, b) => rank(a) - rank(b));
    line.push({ring: ms[0].ring, delta: ms[0].delta}); g = ms[0].g; seen.add(JSON.stringify(g.turn) + g.alive.join('')); n++;
  }
  return {won: won(g), moves: n, line};
}
