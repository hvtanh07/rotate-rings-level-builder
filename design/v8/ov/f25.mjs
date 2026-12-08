import fs from 'fs'; import {searchSolve} from '../../../src/engine.js'; import {check} from '../../../src/format.js'; import {playtestFast, score} from '../../lib.mjs';
const lv0 = JSON.parse(fs.readFileSync('src/data/levels.json')).levels[24], D = +process.argv[2];
const lv = JSON.parse(JSON.stringify(lv0)); lv.rings[0].shape.gaps[0].centerDegrees += D;
const w = check(lv).filter(p => /starts inside|lie on|lies on|touch|own ring|through the tube/.test(p.text)).map(p => p.text);
const t0 = Date.now(), s = searchSolve(lv, 'block', 60000); console.log(D, w, s ? 'line ' + s.length : 'nowin', (Date.now() - t0) / 1000 + 's');
if (s) { const d = score(playtestFast(lv)); console.log(JSON.stringify({D, d})); fs.writeFileSync('design/v8/ov/gf_25_' + D + '.json', JSON.stringify(lv)); }
