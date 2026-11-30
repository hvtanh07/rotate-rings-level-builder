// node design/gprev.mjs '<spec>' seeds out.png
import fs from 'fs'; import {execSync} from 'child_process';
import {gridLevel} from './gen.mjs'; import {serializeFile} from '../src/format.js';
const spec = JSON.parse(process.argv[2]), seeds = process.argv[3].split(',').map(Number);
const out = seeds.map(s => gridLevel({...spec, seed: s}).b.build({id: 'seed_' + s}));
fs.writeFileSync('design/out/gprev.json', serializeFile(out, {}));
execSync(`node design/preview.mjs design/out/gprev.json ${process.argv[4]}`);
