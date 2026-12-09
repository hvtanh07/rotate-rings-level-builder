// node fix7.mjs -> level 7: shorter bar (3.2 -> 2.3) so one slide pulls it out of its pin (designer, 2026-12-09: lv 7 unsolvable in game, bar too long)
import fs from 'fs'; import {newGame, playMove, won, searchSolve} from '../../src/engine.js'; import {suggestTime, normalize} from '../../src/format.js';
import {playtestFast, score} from '../lib.mjs'; import {strict} from './lib9.mjs';
const F = '../../src/data/levels.json', SOL = '../../tests/solutions.json', D = JSON.parse(fs.readFileSync(F)), S = JSON.parse(fs.readFileSync(SOL)), W = JSON.parse(fs.readFileSync('work.json'));
const A = -1.3, B = 1.0; // bar ends (world x): 0.3 inside the red ring's tube, 0.3 past the cyan ring's tube
const shorten = L => { const r = L.rings.find(q => q.shape.id === 'L0'), cx = +((A + B) / 2).toFixed(3); r.position.x = cx; r.shape.points = [{x: +(A - cx).toFixed(3), y: 0}, {x: +(B - cx).toFixed(3), y: 0}]; return L; };
shorten(W.levels[6]); fs.writeFileSync('work.json', JSON.stringify(W));
const L = shorten(D.levels[6]), st = strict(L); if (st.w.length) throw new Error(st.w.join('|'));
const r = playtestFast(L); L.difficulty = score(r); L.timeLimit = suggestTime(L.difficulty);
const line = searchSolve(L, 'block', 60000); if (!line) throw new Error('no line');
const g = newGame(JSON.parse(JSON.stringify(L))); for (const m of line) if (g.alive[m.ring]) playMove(g, m.ring, m.delta); if (!won(g)) throw new Error('no replay');
S[L.id] = line.map(m => [m.ring, +(+m.delta).toFixed(3)]); D.levels[6] = normalize(L);
fs.writeFileSync(F, JSON.stringify(D, null, 4) + '\n'); fs.writeFileSync(SOL, JSON.stringify(S));
console.log('d', L.difficulty, 'min', r.minMoves, 'stuck', r.stuckRate, 't', L.timeLimit, 'line', line.length);
