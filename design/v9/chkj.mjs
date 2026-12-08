// node chkj.mjs [file] -> strict warnings of every level in levels.json
import fs from 'fs'; import {strict} from './lib9.mjs';
const L = JSON.parse(fs.readFileSync(process.argv[2] || '../../src/data/levels.json')).levels;
L.forEach((lv, i) => { const s = strict(lv); console.log(i + 1, s.rings, s.frame.join('x'), s.w.map(t => t.replace(/ \(#\d+\)/g, '')).join(' | ')); });
