// does the waiting hook make jar order matter? hub with petals; each first move -> still winnable?
import {Lv, C, pol, moves, winnable} from '../lib.mjs';
import {newGame, JAR_RULE} from '../../src/engine.js';
const S = 0.35, D = (a, b) => a + b + S;
const nb = (b, i, ang, o = {}) => { const [x, y] = pol(D(b.R[i].r, o.r || 1), ang, {x: b.R[i].x, y: b.R[i].y}); return b.ring(x, y, o); };
JAR_RULE.solidWait = process.argv[2] !== 'off';
const b = new Lv(), Y = b.ring(0, 0, {c: C.yellow, gap: +(process.argv[3] || 355)});
const P = [[30, C.blue], [90, C.green], [150, C.pink], [210, C.orange], [270, C.purple], [330, C.red]].map(([a, c]) => { const k = nb(b, Y, a, {r: .7, c, gap: a}); b.arm(k, Y); return k; });
const lv = b.build({id: 't', tier: 0, seed: 1});
lv.jars = [C.blue, C.green, C.pink, C.orange, C.purple, C.red, C.yellow].map(c => ({color: c, count: 1}));
const g = newGame(JSON.parse(JSON.stringify(lv)));
for (const m of moves(g)) console.log('ring', m.ring, 'delta', Math.round(m.delta), 'cleared', m.cleared, 'parked', m.g.parked, 'winnable', winnable(m.g));
const w = moves(g).find(m => m.g.parked.length);
if (w) for (const m of moves(w.g)) console.log('  after wrong: ring', m.ring, 'delta', Math.round(m.delta), 'bump', m.bump, 'cleared', m.cleared, 'parked', m.g.parked, 'turnY', Math.round(m.g.turn[0]), 'turnRed', Math.round(m.g.turn[6]));
import {won} from '../../src/engine.js';
import {key} from '../lib.mjs';
export function minWin(g0, cap = 20000) { let fr = [g0], seen = new Set([key(g0)]); for (let d = 0; fr.length && d < 40; d++) { const nx = []; for (const x of fr) { if (won(x)) return d; for (const m of moves(x)) { const k = key(m.g); if (!seen.has(k)) { seen.add(k); nx.push(m.g); } } } if (seen.size > cap) return '>' + d; fr = nx; } return 'X'; }
for (const m of moves(g)) console.log('first', m.ring, Math.round(m.delta), 'parked', m.g.parked.length, 'min after', minWin(m.g));
