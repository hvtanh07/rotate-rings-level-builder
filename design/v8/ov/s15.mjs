import fs from 'fs'; import {build} from '../l1115.mjs'; import {P} from '../b2.json.mjs'; import {overlaps, barTube} from './lib.mjs';
import {searchSolve} from '../../../src/engine.js'; import {check} from '../../../src/format.js'; import {playtestFast, score} from '../../lib.mjs';
const base = P[15], cur = JSON.parse(fs.readFileSync('../../src/data/levels.json')).levels[14];
const same = build(15, base).lv; console.log('reproduce', JSON.stringify(same.rings.map(r => [r.position.x, r.position.y])) === JSON.stringify(cur.rings.map(r => [r.position.x, r.position.y])));
const [dys, bls, brs] = process.argv.slice(2).map(s => s.split(',').map(Number));
for (const dy of dys) for (const bl of bls) for (const br of brs) {
  const lv = build(15, {...base, dy, bl, br}).lv, ov = overlaps(lv).map(o => o.t), bt = barTube(lv), ch = check(lv).filter(p => p.lvl !== 'info').map(p => p.text);
  if (ov.length || bt.length || ch.some(t => /touch|own ring|through the tube/.test(t))) { console.log(dy, bl, br, 'bad', ov, bt, ch.filter(t => /touch|own ring|through/.test(t))); continue; }
  const s = searchSolve(lv, 'block', 20000); if (!s) { console.log(dy, bl, br, 'unsolvable'); continue; }
  console.log(dy, bl, br, 'ok line', s.length, 'd', score(playtestFast(lv)), ch.length);
}
