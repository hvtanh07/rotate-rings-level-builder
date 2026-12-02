import fs from 'fs';
import {pressure} from './ev.mjs';
const D = JSON.parse(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url)));
for (const n of process.argv.slice(2).map(Number)) { const p = pressure(D.levels[n - 1]); console.log(n, 'min', p.min, 'choices', p.choices, 'wrong', p.wrong, 'obviousCost', p.obviousCost, JSON.stringify(p.moves.map(m => [m.ring, m.delta, m.parked, m.after]))); }
