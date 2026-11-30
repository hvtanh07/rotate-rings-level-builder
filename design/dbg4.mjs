// node design/dbg4.mjs N seed  -> bot line, what is left, locks, bombs
import {LEVELS} from './levels40s.mjs';
import {solve, canTurn, playMove} from '../src/engine.js';
const [n, s] = [+process.argv[2], +process.argv[3]], L = LEVELS[n - 1], Ls = {...L, spec: {...L.spec, seed: s}}, {b} = Ls.make(), lv = b.build({id: 'x'});
console.log('arms', b.arms.map(([o, t]) => o + '>' + t).join(' '), '| bombs', JSON.stringify(b.bombs), '| locks', JSON.stringify(b.locks));
const r = solve(lv, 'block', 400, +(process.env.MS || 300)), g = r.game;
console.log(r.won, r.moves.map(m => lv.rings[m.ring].shape.id + ':' + Math.round(m.delta)).join(' '));
console.log('alive', lv.rings.map((q, i) => g.alive[i] ? q.shape.id : '').filter(Boolean).join(' '));
console.log('locks', g.locks.filter(L => L.on).map(L => L.kind + ':' + lv.rings[L.piece].shape.id + '>' + lv.rings[L.ring].shape.id).join(' '));
lv.rings.forEach((q, i) => { if (g.alive[i] && q.shape.type <= 1) console.log(' ', q.shape.id, JSON.stringify(canTurn(g, i)), 'gap', q.shape.gaps[0]?.centerDegrees, 'turn', Math.round(g.turn[i])); });
if (process.env.TRY) for (const t of process.env.TRY.split(';')) { const [i, d] = t.split(':').map(Number); g.events = []; playMove(g, i, d); console.log('try R' + i, d, '->', Math.round(g.turn[i]), g.events.map(e => e.type + (e.by !== undefined ? '(' + lv.rings[e.by].shape.id + ')' : '') + (e.piece !== undefined ? lv.rings[e.piece].shape.id : '')).join(',')); }
