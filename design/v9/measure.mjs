// node measure.mjs from to -> d under current rules for levels from..to
import fs from 'fs'; import {playtestFast, score} from '../lib.mjs'; import {searchSolve} from '../../src/engine.js';
const L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, [a, b] = process.argv.slice(2).map(Number);
for (let n = a; n <= b; n++) { const lv = L[n - 1], s = searchSolve(lv, 'block', 20000), t = playtestFast(lv); console.log(JSON.stringify({n, old: lv.difficulty, d: score(t), min: t.minMoves, stuck: t.stuckRate, solve: s ? s.length : null})); }
