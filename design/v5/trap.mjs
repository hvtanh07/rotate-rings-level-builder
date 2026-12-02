import {Lv, C, pol} from '../lib.mjs';
import {newGame, turnRing, canTurn, JAR_RULE, searchSolve} from '../../src/engine.js';
const S = 0.35, D = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const [x, y] = pol(D(b.R[i].r, o.r || 1), ang, {x: b.R[i].x, y: b.R[i].y}); return b.ring(x, y, o); };
const b = new Lv(), Y = b.ring(0, 0, {c: C.yellow, gap: 45});
const X = nb(b, Y, 0, {r: .8, c: C.red, gap: 180}), W = nb(b, Y, 90, {r: .8, c: C.blue, gap: 270});
b.arm(X, Y).arm(W, Y);
const lv = b.build({id: 't', tier: 0, seed: 1});
// 4 decoy jars first so red is not on screen
lv.jars = [{color: C.blue, count: 1}, {color: C.yellow, count: 1}, {color: C.green, count: 1}, {color: C.pink, count: 1}, {color: C.red, count: 1}];
for (const fz of [false, true]) { JAR_RULE.solidWait = fz;
  
  const g = newGame(JSON.parse(JSON.stringify(lv)));
  turnRing(g, Y, -45); // gap to X
  const a = g.alive.slice(), p = g.parked.slice();
  const before = g.turn[Y]; turnRing(g, Y, 90); // on towards W
  const tx = g.turn[X]; turnRing(g, X, 60); turnRing(g, X, -120); console.log({fz, Xmoved: g.turn[X]-tx, aliveAfter1: a, parked: p, Yturned: g.turn[Y] - before, canX: canTurn(g, X), alive: g.alive});
}
