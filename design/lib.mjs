// Helpers to write levels by hand in code, and to playtest them (bot + full search).
import {TYPE, normalize, makePiece, placeArm, placeBar, P, dist, angleAt, wrap180, analyze, check, GAP_WIDTH, deg} from '../src/format.js';
import {newGame, turnRing, canTurn, won, solve, gearGroup, eventMoves, playMove, slotKey} from '../src/engine.js';

export const C = {red: 0, blue: 1, green: 2, yellow: 3, pink: 4, orange: 5, purple: 6, cyan: 7};
const r5 = a => ((Math.round(a / 5) * 5) % 360 + 360) % 360;
export const pol = (r, a, c = {x: 0, y: 0}) => [c.x + r * Math.cos(a * Math.PI / 180), c.y + r * Math.sin(a * Math.PI / 180)];

export class Lv {
  constructor() { this.R = []; this.arms = []; this.pins = []; this.bombs = []; this.locks = []; this.gears = []; this.bars = []; this.wpins = []; this.barHooks = []; }
  // o: r (radius), c (color), gap (degrees, world; omit = auto), closed, gw (gap width)
  ring(x, y, o = {}) { this.R.push({x, y, r: o.r || 1, c: o.c ?? 1, gap: o.gap, closed: !!o.closed, gw: o.gw, gaps: o.gaps}); return this.R.length - 1; }
  arm(owner, target) { this.arms.push([owner, target]); return this; }
  pin(t, ang) { this.pins.push([t, ang]); return this; }
  bomb(h, ang) { this.bombs.push([h, ang]); return this; }
  // a bomb on an end of bar h (end 0 = first point, 1 = last point); it rides the bar when the bar slides
  barBomb(h, end) { const pts = this.bars[h.bar].pts, p = end ? pts[pts.length - 1] : pts[0]; (this.wbombs ||= []).push(p); return this; }
  // world point on ring i's tube at angle a
  on(i, a) { const q = this.R[i]; return pol(q.r, a, q); }
  // Straight Bar through world points [[x,y],...]; o.c color. Returns the bar's handle {bar: k}.
  bar(pts, o = {}) { this.bars.push({pts, c: o.c ?? 6}); return {bar: this.bars.length - 1}; }
  // a pin standing on its own at world point (on a bar, it holds the bar up); ang = where its head points
  pinAt(x, y, ang = 90) { this.wpins.push([x, y, ang]); return this; }
  // a pin on bar h at fraction t along segment seg, head pointing to side (+1 left / -1 right of the segment)
  pinBar(h, t = .5, side = 1, seg = 0) {
    const pts = this.bars[h.bar].pts, a = pts[seg], b = pts[seg + 1], x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
    return this.pinAt(x, y, deg(Math.atan2(b[1] - a[1], b[0] - a[0])) + 90 * side);
  }
  // a Straight Bar running into ring i through its gap at angle a (the ring cannot turn while it is in), pinned as a sleeve.
  // o.in = how deep the inner end sits inside the tube, o.len = how far it sticks out, o.t = pin position along the bar.
  poke(i, a, o = {}) {
    const q = this.R[i]; if (o.gap !== false) q.gap = a;
    const h = this.bar([pol(q.r - (o.in ?? .65), a, q), pol(q.r + (o.len ?? 1), a, q)], {c: o.c});
    if (o.t !== null) this.pinBar(h, o.t ?? .6, o.side ?? 1);
    return h;
  }
  // an arm from ring `owner` hooking bar h at world point p (a bar has no gap: a knot only a Bomb clears)
  // an arm from ring `owner` to world point p on another ring's tube (e.g. a small ring inside a big one hooking its inner side)
  // a free stub on ring i at angle a: len long, pointing out (in: true = into the ring center). It hooks nothing and bumps.
  stub(i, a, len = .5, inward = false) { (this.stubs ||= []).push([i, a, len, inward]); return this; }
  armTo(owner, p) { this.barHooks.push([owner, -1, p]); return this; }
  hookBar(owner, h, p) { this.barHooks.push([owner, h.bar, p]); return this; }
  lock(i, key) { this.locks.push([i, key]); return this; }
  gear(a, b) { this.gears.push([a, b]); return this; }
  // world points on ring i that something holds (hooks onto it, pins on it)
  holds(i) {
    const R = this.R, out = [];
    for (const [o, t] of this.arms) if (t === i) out.push(angleAt(R[t], R[o]));
    for (const [t, a] of this.pins) if (t === i) out.push(a);
    const q = R[i];
    for (const B of this.bars) for (const p of [B.pts[0], B.pts[B.pts.length - 1]]) if (Math.abs(Math.hypot(p[0] - q.x, p[1] - q.y) - q.r) < .05) out.push(angleAt(q, {x: p[0], y: p[1]}));
    for (const [x, y] of this.wpins) if (Math.abs(Math.hypot(x - q.x, y - q.y) - q.r) < .05) out.push(angleAt(q, {x, y}));
    for (const [o, , [x, y]] of this.barHooks) if (o !== i && Math.abs(Math.hypot(x - q.x, y - q.y) - q.r) < .05) out.push(angleAt(q, {x, y}));
    return out;
  }
  tails(i) { return [...this.arms.filter(([o]) => o === i).map(([o, t]) => angleAt(this.R[o], this.R[t])), ...this.barHooks.filter(([o]) => o === i).map(([o, , p]) => angleAt(this.R[o], {x: p[0], y: p[1]})), ...(this.stubs || []).filter(([o]) => o === i).map(([, a]) => a)]; }
  // near = {seed, lo, hi}: put the gap just past one of the hooks on the ring (lo..hi degrees past the gap edge), so a short
  // turn lets go of it. Dense grids need this: a long turn swings free arms into the neighbours.
  nearGap(i) {
    const n = this.near, rnd = () => (n.s = (n.s * 16807) % 2147483647) / 2147483647, q = this.R[i];
    const gw = q.gw || (q.r >= 1 ? GAP_WIDTH : q.r >= .8 ? 55.27 : 56.0), h = this.holds(i), t = this.tails(i), bomb = this.bombs.filter(([b]) => b === i).map(([, a]) => a);
    if (!h.length) return null;
    for (let k = 0; k < 60; k++) {
      const a = h[Math.floor(rnd() * h.length)] + (rnd() < .5 ? -1 : 1) * (gw / 2 + (n.lo ?? 10) + rnd() * ((n.hi ?? 40) - (n.lo ?? 10)));
      if (h.some(x => Math.abs(wrap180(a - x)) < gw / 2 + 6)) continue;
      if ([...t, ...bomb].some(x => Math.abs(wrap180(a - x)) < gw / 2 + 12)) continue;
      return ((Math.round(a / 5) * 5) % 360 + 360) % 360;
    }
    return null;
  }
  autoGap(i) {
    if (this.near) { const a = this.nearGap(i); if (a !== null) return a; }
    const h = this.holds(i), t = this.tails(i), bomb = this.bombs.filter(([b]) => b === i).map(([, a]) => a);
    let best = 0, bs = -1;
    for (let a = 0; a < 360; a += 5) {
      const dh = h.length ? Math.min(...h.map(x => Math.abs(wrap180(a - x)))) : 180;
      const dt = Math.min(180, ...t.map(x => Math.abs(wrap180(a - x))), ...bomb.map(x => Math.abs(wrap180(a - x))));
      const s = Math.min(dh, dt < 40 ? dt - 100 : 180) + dh * .01;
      if (s > bs) { bs = s; best = a; }
    }
    return best;
  }
  // Copies every piece of another builder into this one, moved by (dx, dy). Returns a map from its ring index to ours,
  // and its bar handles moved to ours: {ring: i => j, bar: h => h2}.
  merge(o, dx = 0, dy = 0) {
    const n = this.R.length, nb = this.bars.length, mv = ([x, y]) => [x + dx, y + dy], ri = i => i + n, bh = h => ({bar: h.bar + nb});
    for (const q of o.R) this.R.push({...q, x: q.x + dx, y: q.y + dy, gaps: q.gaps && [...q.gaps]});
    for (const B of o.bars) this.bars.push({...B, pts: B.pts.map(mv)});
    for (const [a, t] of o.arms) this.arms.push([ri(a), ri(t)]);
    for (const [t, a] of o.pins) this.pins.push([ri(t), a]);
    for (const [h, a] of o.bombs) this.bombs.push([ri(h), a]);
    for (const [x, y, a] of o.wpins) this.wpins.push([x + dx, y + dy, a]);
    for (const [w, h, p] of o.barHooks) this.barHooks.push([ri(w), h < 0 ? h : h + nb, mv(p)]);
    for (const p of o.wbombs || []) (this.wbombs ||= []).push(mv(p));
    for (const [i, a, l, inw] of o.stubs || []) (this.stubs ||= []).push([ri(i), a, l, inw]);
    for (const [i, k] of o.locks) this.locks.push([ri(i), typeof k === 'object' ? bh(k) : ri(k)]);
    for (const [a, c] of o.gears) this.gears.push([ri(a), ri(c)]);
    return {ring: ri, bar: bh, n};
  }
  build(meta) {
    const lv = normalize({id: meta.id, rings: []});
    this.R.forEach((q, i) => {
      const t = q.closed ? TYPE.CLOSED : TYPE.RING, gw = q.gw || (q.r >= 1 ? GAP_WIDTH : q.r >= .8 ? 55.27 : 56.0);
      const gaps = q.closed ? [] : (q.gaps || [meta.G?.[i] ?? q.gap ?? this.autoGap(i)]).map(g => ({centerDegrees: r5(g), widthDegrees: gw}));
      const p = makePiece(lv, t, {position: {x: q.x, y: q.y}, colorIndex: q.c});
      p.shape.radius = q.r; p.shape.gaps = gaps;
      lv.rings.push(p);
    });
    for (const B of this.bars) {
      const k = makePiece(lv, TYPE.BAR, {colorIndex: B.c});
      if (B.pts.length === 2) placeBar(k, {x: B.pts[0][0], y: B.pts[0][1]}, {x: B.pts[1][0], y: B.pts[1][1]});
      else { k.position.x = 0; k.position.y = 0; k.eulerAngles.z = 0; k.shape.points = B.pts.map(([x, y]) => ({x, y})); }
      lv.rings.push(k);
    }
    for (const [o, t] of this.arms) { const k = makePiece(lv, TYPE.CONNECTOR); lv.rings.push(k); placeArm(lv, lv.rings.length - 1, o, t); }
    for (const [o, , p] of this.barHooks) {
      const A = lv.rings[o], c = P(A), d = Math.hypot(p[0] - c.x, p[1] - c.y), u = {x: (p[0] - c.x) / d, y: (p[1] - c.y) / d};
      const tail = {x: c.x + u.x * A.shape.radius, y: c.y + u.y * A.shape.radius}, k = makePiece(lv, TYPE.CONNECTOR);
      k.position.x = (tail.x + p[0]) / 2; k.position.y = (tail.y + p[1]) / 2; k.eulerAngles.z = deg(Math.atan2(u.y, u.x));
      k.shape.legLength = Math.max(.05, d - A.shape.radius); k.colorIndex = A.colorIndex; lv.rings.push(k);
    }
    for (const [i, a, len, inw] of this.stubs || []) {
      const A = lv.rings[i], c = P(A), u = {x: Math.cos(a * Math.PI / 180), y: Math.sin(a * Math.PI / 180)}, s = inw ? -1 : 1, k = makePiece(lv, TYPE.CONNECTOR);
      const r0 = A.shape.radius, m = r0 + s * len / 2;
      k.position.x = c.x + u.x * m; k.position.y = c.y + u.y * m; k.eulerAngles.z = r5(inw ? a + 180 : a);
      k.shape.legLength = len; k.shape.hook = false; k.colorIndex = A.colorIndex; lv.rings.push(k);
    }
    for (const [t, a] of this.pins) { const q = this.R[t], [x, y] = pol(q.r, a, q); lv.rings.push(makePiece(lv, TYPE.PIN, {position: {x, y}, eulerAngles: {z: r5(a)}, colorIndex: 0})); }
    for (const [x, y, a] of this.wpins) lv.rings.push(makePiece(lv, TYPE.PIN, {position: {x, y}, eulerAngles: {z: r5(a)}, colorIndex: 0}));
    for (const [x, y] of this.wbombs || []) lv.rings.push(makePiece(lv, TYPE.BOMB, {position: {x, y}, colorIndex: 0}));
    for (const [h, a] of this.bombs) { const q = this.R[h], [x, y] = pol(q.r, a, q); lv.rings.push(makePiece(lv, TYPE.BOMB, {position: {x, y}, eulerAngles: {z: r5(a)}, colorIndex: 0})); }
    for (const [i, k0] of this.locks) {
      const k = typeof k0 === 'object' ? this.R.length + k0.bar : k0, r = lv.rings[i], kh = lv.rings[k];
      r.locked = true; r.keyHolder = k; r.lockAngle = r5(angleAt(P(r), P(kh)) + 180 + 40); r.keyAngle = r5(angleAt(P(kh), P(r)) + 40);
    }
    for (const [a, b] of this.gears) {
      const A = lv.rings[a], B = lv.rings[b], ta = Math.round(23 * A.shape.radius), tb = Math.round(23 * B.shape.radius);
      A.shape.gearTeeth = ta; B.shape.gearTeeth = tb; A.gearWith.push(b); B.gearWith.push(a);
      const th = angleAt(P(A), P(B));
      B.shape.gearPhase = ((180 + 180 / tb + 2 * th - A.shape.gearPhase) % 360 + 360) % 360;
    }
    Object.assign(lv, {tier: meta.tier ?? 0, difficulty: meta.difficulty ?? 0, seed: meta.seed ?? 1, tutorialRing: meta.tutorialRing ?? -1});
    for (const r of lv.rings) for (const k of ['x', 'y']) r.position[k] = Math.round(r.position[k] * 1e4) / 1e4;
    return lv;
  }
}

/* ---------- playtest ---------- */
const clone = g => ({...g, locks: g.locks.map(L => ({...L})), turn: [...g.turn], alive: [...g.alive], open: [...g.open], touch: g.touch.map(t => [...t]), slots: [...g.slots], parked: [...g.parked], events: [], history: []});
export const key = g => g.alive.map(a => a ? 1 : 0).join('') + '|' + (g.jars ? g.next + ':' + g.slots.map(slotKey).join('.') + ':' + g.parked.filter(e => e < 0).join('.') + '|' : '') + g.locks.map(L => L.on ? 1 : L.kind === 'arm' && L.at !== undefined && g.alive[L.owner] && Math.abs(g.turn[L.owner] - L.at) < 1e-6 ? 2 : 0).join('') + '|' + g.turn.map((t, i) => g.lv.rings[i].shape.type === TYPE.BAR ? Math.round(t * 20) : Math.round(((t % 360) + 360) % 360)).join(',');
// Player moves from a state: turn a ring (or slide a bar) one way until something happens. The engine's own move list.
export function moves(g) {
  const a0 = g.alive.filter(Boolean).length;
  return eventMoves(g).map(m => ({ring: m.ring, delta: m.delta, boom: !!m.boom, bump: !!m.bump, cleared: a0 - m.g.alive.filter(Boolean).length, g: m.g}));
}
// Can the level still be won from g? (memo search)
export function winnable(g, memo = new Map(), depth = 0, cap = Infinity) {
  if (won(g)) return true;
  const k = key(g); if (memo.has(k)) return memo.get(k);
  if (memo.size > cap) throw new Error('cap');
  memo.set(k, false);
  let ok = false;
  for (const m of moves(g)) { if (winnable(m.g, memo, depth + 1, cap)) { ok = true; break; } }
  memo.set(k, ok); return ok;
}
// Full report for one level.
export function playtest(lv) {
  const probs = check(lv).filter(p => p.lvl === 'bad' || /starts inside|nothing holds/.test(p.text));
  const g0 = newGame(JSON.parse(JSON.stringify(lv)));
  const rings = lv.rings.filter(r => r.shape.type <= 1).length;
  const startFree = moves(g0).map(m => m.ring).filter((v, i, a) => a.indexOf(v) === i).length;
  const memo = new Map();
  const canWin = winnable(g0, memo);
  // walk the shortest-move solution (BFS over event moves), counting trap moves (moves that make the level unwinnable)
  let traps = 0, choices = 0, path = [], maxCombo = 0, booms = 0, waves = 0;
  {
    let frontier = [{g: g0, path: []}], seen = new Set([key(g0)]), sol = null;
    while (frontier.length && !sol) {
      const next = [];
      for (const s of frontier) {
        for (const m of moves(s.g)) {
          const k = key(m.g); if (seen.has(k)) continue; seen.add(k);
          const p = [...s.path, {ring: m.ring, delta: m.delta, cleared: m.cleared, boom: m.boom, g: m.g, from: s.g}];
          if (won(m.g)) { sol = p; break; }
          next.push({g: m.g, path: p});
        }
        if (sol) break;
      }
      frontier = next.slice(0, 4000);
    }
    path = sol || [];
  }
  for (const st of path) {
    const ms = moves(st.from);
    choices += ms.length;
    for (const m of ms) if (!winnable(m.g, memo)) traps++;
    maxCombo = Math.max(maxCombo, st.cleared); if (st.boom) booms++;
  }
  const noBomb = JSON.parse(JSON.stringify(lv)); noBomb.rings = noBomb.rings.filter(r => r.shape.type !== TYPE.BOMB);
  const needsBomb = lv.rings.some(r => r.shape.type === TYPE.BOMB) ? !solve(noBomb).won : false;
  const bot = solve(lv);
  // careless player: random moves until won or stuck (seeded, 100 runs)
  let seed = 7, stuck = 0, rmoves = 0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let run = 0; run < 100; run++) {
    let g = newGame(JSON.parse(JSON.stringify(lv))), n = 0;
    while (!won(g) && n < 200) { const ms = moves(g); if (!ms.length) break; g = ms[Math.floor(rnd() * ms.length)].g; n++; }
    if (!won(g)) stuck++; rmoves += n;
  }
  return {probs: probs.map(p => p.text), rings, pieces: lv.rings.length, canWin, botWon: bot.won, botMoves: bot.moves.length, minMoves: path.length,
    startFree, traps, choices, stuckRate: stuck / 100, randMoves: rmoves / 100, trapRate: choices ? traps / choices : 0, maxCombo, booms, needsBomb, sweep: path.reduce((s, m) => s + Math.abs(m.delta), 0)};
}

// Difficulty: rings to read, the fewest moves that win (a bump that stops a turn counts), and how often a careless player gets stuck.
export const score = t => +(2 * t.rings + 2.5 * t.minMoves + 40 * t.stuckRate).toFixed(1);

// Sampled report for big boards (the exhaustive search above does not finish past about 12 rings).
// canWin = the bot wins; minMoves = a beam search over event moves (beam wide, so near the fewest moves);
// stuckRate = careless players: random moves, stuck when no move is left or after `cap` moves without a win.
export function playtestFast(lv, {runs = 40, cap = 80, beam = 24} = {}) {
  const probs = check(lv).filter(p => p.lvl === 'bad' || /starts inside|nothing holds/.test(p.text));
  const g0 = newGame(JSON.parse(JSON.stringify(lv)));
  const rings = lv.rings.filter(r => r.shape.type <= 1).length;
  const m0 = moves(g0), startFree = m0.map(m => m.ring).filter((v, i, a) => a.indexOf(v) === i).length;
  const bot = solve(lv);
  // beam: keep the states with the fewest pieces left (ties: first found)
  let frontier = [{g: g0, n: 0}], seen = new Set([key(g0)]), minMoves = 0, maxCombo = 0, booms = 0;
  const leftOf = g => g.alive.filter(Boolean).length;
  for (let depth = 1; frontier.length && depth < 150 && !minMoves; depth++) {
    const next = [];
    for (const s of frontier) for (const m of moves(s.g)) {
      const k = key(m.g); if (seen.has(k)) continue; seen.add(k);
      if (won(m.g)) { minMoves = depth; break; }
      next.push({g: m.g});
      if (m.cleared > maxCombo) maxCombo = m.cleared;
    }
    next.sort((a, b) => leftOf(a.g) - leftOf(b.g));
    frontier = next.slice(0, beam);
  }
  const short = shorten(lv, bot.moves);
  if (short && (!minMoves || short.length < minMoves)) minMoves = short.length;
  if (!minMoves) minMoves = bot.moves.length;
  let seed = 7, stuck = 0, rmoves = 0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let run = 0; run < runs; run++) {
    let g = newGame(JSON.parse(JSON.stringify(lv))), n = 0;
    while (!won(g) && n < cap) { const ms = moves(g); if (!ms.length) break; g = ms[Math.floor(rnd() * ms.length)].g; n++; }
    if (!won(g)) stuck++; rmoves += n;
  }
  return {probs: probs.map(p => p.text), rings, pieces: lv.rings.length, canWin: bot.won, botWon: bot.won, botMoves: bot.moves.length, minMoves,
    startFree, traps: '-', choices: m0.length, stuckRate: stuck / runs, randMoves: rmoves / runs, maxCombo, booms, needsBomb: false, sampled: true};
}

// Replays a move list (turns in snap steps); true when it wins.
export function replay(lv, ms) { const g = newGame(JSON.parse(JSON.stringify(lv))); for (const m of ms) { if (won(g)) break; if (g.alive[m.ring]) playMove(g, m.ring, m.delta); } return won(g); }
// Shortens a winning move list: joins turns of the same ring in a row, then drops each move the win does not need.
export function shorten(lv, ms) {
  let cur = ms.filter(m => m.ring !== undefined).map(m => ({ring: m.ring, delta: m.delta}));
  if (!replay(lv, cur)) return null;
  const join = l => l.reduce((o, m) => { const p = o[o.length - 1]; if (p && p.ring === m.ring && Math.sign(p.delta) === Math.sign(m.delta)) p.delta += m.delta; else o.push({...m}); return o; }, []);
  const j = join(cur); if (replay(lv, j)) cur = j;
  for (let i = cur.length - 1; i >= 0; i--) { const t = [...cur.slice(0, i), ...cur.slice(i + 1)]; if (replay(lv, t)) cur = t; }
  const j2 = join(cur); if (replay(lv, j2)) cur = j2;
  return cur;
}
