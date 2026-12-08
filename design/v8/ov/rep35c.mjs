import fs from 'fs'; import {newGame, playMove, won, planFrom} from '../../../src/engine.js';
const L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[34], S = JSON.parse(fs.readFileSync('tests/solutions.json')).level_035;
const id = s => lv0.rings.findIndex(r => r.shape.id === s);
for (const e of [.2, .32]) {
const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[id('L1')].shape.points[1].x = e; const g = newGame(lv);
S.slice(0, 28).forEach(([r, d]) => { if (g.alive[r]) playMove(g, r, d); });
console.log('after 28 alive L0', g.alive[id('L0')]);
const p = planFrom(g, 60000); console.log(e, 'plan', p ? p.length + ' ' + p.map(m => lv.rings[m.ring].shape.id + ':' + (+m.delta).toFixed(1)).join(' ') : null);
}
