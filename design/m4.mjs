// node design/m4.mjs N seed -> difficulty of level N with that seed (jars as run4)
import {LEVELS} from './levels40s.mjs';
import {playtestFast, score} from './lib.mjs';
import {jarOrder} from '../src/engine.js';
const [n, s] = [+process.argv[2], +process.argv[3]], L = LEVELS[n - 1], Ls = {...L, spec: {...L.spec, seed: s}};
const lv = Ls.make().b.build({id: 'x'}); lv.jars = jarOrder(lv, {cap: n <= 10 ? 1 : n <= 25 ? 2 : 3});
const t = playtestFast(lv); console.log(n, L.name, 'seed', s, 'd', score(t), 'rings', t.rings, 'min', t.minMoves, 'stuck', t.stuckRate, t.botWon ? 'win' : 'STUCK');
