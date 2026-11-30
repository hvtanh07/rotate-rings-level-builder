// Winning lines (bot, with jars) for levels from..to of a levels file -> design/out/lines_<part>.json  node design/lines4.mjs file from to part
import fs from 'fs';
import {parseLevels} from '../src/format.js';
import {solve} from '../src/engine.js';
const [file, from, to, part] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5]];
const D = parseLevels(fs.readFileSync(file, 'utf8')), LV = D.levels || D, out = {};
for (let n = from; n <= to; n++) { const lv = LV[n - 1], r = solve(lv); out[lv.id] = r.won ? r.moves.map(m => [m.ring, +(+m.delta).toFixed(3)]) : null; console.log(lv.id, r.won); fs.writeFileSync(`design/out/lines_${part}.json`, JSON.stringify(out)); }
