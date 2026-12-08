import fs from 'fs'; import {spin, hostOf} from './lib.mjs'; import {searchSolve} from '../../../src/engine.js'; import {playtestFast, score} from '../../lib.mjs';
const lv0 = JSON.parse(fs.readFileSync('src/data/levels.json')).levels[34], ix = id => lv0.rings.findIndex(r => r.shape.id === id);
for (const k of process.argv.slice(2).map(Number)) {
  const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[ix('L1')].shape.points[1].x = .2; spin(lv, ix('H1'), hostOf(lv0, ix('H1')), 25);
  const j = lv.jars.splice(13, 1)[0]; lv.jars.splice(k, 0, j);
  const s = searchSolve(lv, 'block', 60000); console.log(k, s ? 'ok line ' + s.length + ' d ' + score(playtestFast(lv)) : 'nowin');
}
