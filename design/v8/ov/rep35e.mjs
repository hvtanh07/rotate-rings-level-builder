import fs from 'fs'; import {newGame, playMove, won} from '../../../src/engine.js';
const L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[34], S = JSON.parse(fs.readFileSync('tests/solutions.json')).level_035;
const id = s => lv0.rings.findIndex(r => r.shape.id === s), l1 = id('L1'), r2 = id('R2');
const run = (lv, line) => { const g = newGame(lv), ord = []; line.forEach(([r, d]) => { if (g.alive[r]) playMove(g, r, d); g.events.filter(e => e.type === 'jar' || e.type === 'shatter' || e.type === 'park' || e.type === 'in').forEach(e => ord.push(e.type + ':' + (lv.rings[e.piece] || {shape: {}}).shape.id)); g.events = []; }); return [won(g), ord]; };
console.log('orig', run(JSON.parse(JSON.stringify(lv0)), S)[1].join(' '));
const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[l1].shape.points[1].x = .2;
console.log('new', run(lv, [...S.slice(0, 29), [r2, 90], [l1, 1.9], ...S.slice(31)]).flat().join(' '));
{ const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[l1].shape.points[1].x = .2; lv.jars[0].count = 2; lv.jars.splice(13, 1);
  const r = run(lv, [...S.slice(0, 29), [r2, 90], [l1, 1.9], ...S.slice(31)]); console.log('fix', r[0]); fs.writeFileSync('design/v8/ov/l35.json', JSON.stringify(lv)); }
