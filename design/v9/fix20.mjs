import fs from 'fs'; import {save, del, closed} from './edit.mjs'; import {strict} from './lib9.mjs'; import {searchSolve} from '../../src/engine.js';
const lv = JSON.parse(fs.readFileSync('work.json')).levels[19]; del(lv, 'K1'); closed(lv, 'R2');
const s = searchSolve(lv, 'block', 40000); console.log(strict(lv).w, s && s.length); if (s) save(20, lv);
