import fs from 'fs'; import {overlaps, spin, hostOf} from './lib.mjs'; import {searchSolve} from '../../../src/engine.js'; import {check, analyze} from '../../../src/format.js'; import {playtestFast, score} from '../../lib.mjs';
const L = JSON.parse(fs.readFileSync('src/data/levels.json')).levels, lv0 = L[34];
const id = s => lv0.rings.findIndex(r => r.shape.id === s);
for (const e of [.35, .5]) for (const D of [25]) {
  const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[id('L0')].shape.points[1].x = -e; spin(lv, id('H1'), hostOf(lv0, id('H1')), D);
  const ov = overlaps(lv), ch = check(lv).filter(p => p.lvl !== 'info').map(p => p.text), so = searchSolve(lv, 'block', 40000);
  console.log(e, D, ov.map(o => o.t), ch, JSON.stringify(analyze(lv).thru.filter(t => t.bar === 16).map(t => t.ring)), so ? 'ok line ' + so.length + ' d ' + score(playtestFast(lv)) : 'unsolvable');
}
