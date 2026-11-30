import fs from 'fs'; import {solve, newGame, playMove, won, jarOrder} from '../../src/engine.js';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const n = +process.argv[2]; const lv = JSON.parse(JSON.stringify(L[n-1]));
console.log('jars', JSON.stringify(lv.jars));
lv.jars = [...lv.jars].reverse();
console.log('rings', lv.rings.map((r,i)=>i+':'+r.shape.type+'/c'+r.colorIndex).join(' '));
const t0=Date.now(); const r = solve(lv, undefined, undefined, 400000); console.log('solve', JSON.stringify(r).slice(0,300), Date.now()-t0);
