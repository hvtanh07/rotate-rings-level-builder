import fs from 'fs'; import {save, del, closed} from './edit.mjs'; import {strict} from './lib9.mjs'; import {searchSolve} from '../../src/engine.js';
const lv = JSON.parse(fs.readFileSync('../../src/data/levels.json')).levels[11]; del(lv, 'K1'); closed(lv, 'R1');
const s = searchSolve(lv, 'block', 40000); console.log(strict(lv).w, s && s.length); save(12, lv);
