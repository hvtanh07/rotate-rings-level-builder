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
// Whole-game check: explore every state, distance to win, and list the bad moves (moves that make the win longer).
// A bad move is reported with the pieces it left waiting for a jar. trap = the ring we mean as the only trap.
export function fullCheck(lv, trap, cap = 40000) {
  const g0 = newGame(JSON.parse(JSON.stringify(lv)));
  const id = new Map(), S = [], E = [];
  const add = g => { const k = key(g); if (id.has(k)) return id.get(k); id.set(k, S.length); S.push(g); E.push([]); return S.length - 1; };
  add(g0);
  for (let i = 0; i < S.length && S.length < cap; i++) { if (won(S[i])) continue; for (const m of moves(S[i])) E[i].push({to: add(m.g), m}); }
  if (S.length >= cap) return {big: true, states: S.length};
  const dist = S.map(g => won(g) ? 0 : Infinity);
  for (let changed = true; changed;) { changed = false; for (let i = 0; i < S.length; i++) for (const e of E[i]) if (dist[e.to] + 1 < dist[i]) { dist[i] = dist[e.to] + 1; changed = true; } }
  // states reached by playing only good moves from the start, and the bad moves leaving them
  const good = new Set([0]), q = [0], bad = [];
  while (q.length) { const i = q.shift(); for (const e of E[i]) { if (dist[e.to] + 1 === dist[i]) { if (!good.has(e.to)) { good.add(e.to); q.push(e.to); } } else bad.push({from: i, ring: e.m.ring, delta: Math.round(e.m.delta), cost: dist[e.to] + 1 - dist[i], waiting: S[e.to].parked.filter(p => p >= 0 && !S[i].parked.includes(p))}); } }
  const dead = S.filter((g, i) => dist[i] === Infinity).length;
  const other = bad.filter(b => b.waiting.length && !b.waiting.includes(trap));
  return {states: S.length, min: dist[0], dead, bad: bad.length, trapBad: bad.filter(b => b.waiting.includes(trap)).length, other, firstChoices: E[0].length, maxTrapCost: Math.max(0, ...bad.filter(b => b.waiting.includes(trap)).map(b => b.cost))};
}
