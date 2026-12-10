import {L} from './lv.mjs'; import {searchSolve} from '../../src/engine.js';
const n = +process.argv[2], v = JSON.parse(process.argv[3]); for (const o of [v.o, {...v.o, ba: -1}]) { const lv = L[n].make(o).build({id: 'x', tier: 0, seed: 1, G: v.G}); lv.jars = []; console.log(JSON.stringify(o), 'solvable:', !!searchSolve(lv, 'block', 20000)); }
