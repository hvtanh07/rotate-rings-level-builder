// node dump.mjs N [file] -> compact list of pieces and links
import fs from 'fs'; import {analyze} from '../../src/format.js';
const [N, file] = process.argv.slice(2), lv = JSON.parse(fs.readFileSync(file || 'work.json')).levels[+N - 1];
const {locks, owner, thru} = analyze(lv), R = lv.rings, id = i => i === undefined ? '-' : R[i].shape.id + '#' + i;
R.forEach((r, i) => { const s = r.shape, p = r.position;
  console.log(id(i), 't' + s.type, `(${p.x.toFixed(2)},${p.y.toFixed(2)})`, 'r' + (+s.radius).toFixed(2), 'z' + r.eulerAngles.z, s.gaps.length ? 'gaps ' + s.gaps.map(g => g.centerDegrees).join(',') : '', s.type === 6 ? 'leg' + s.legLength : '', 'c' + r.colorIndex, r.locked ? 'LOCKED key' + r.keyHolder : '', r.gearWith.length ? 'gear ' + r.gearWith : '', s.type === 10 ? JSON.stringify(s.points) : ''); });
locks.forEach(k => console.log(k.kind, id(k.piece), 'owner', id(owner[k.piece]), '->', id(k.ring), k.onBar ? 'bar' : ''));
thru.forEach(t => console.log('thru bar', id(t.bar), 'ring', id(t.ring)));
console.log('jars', lv.jars.map(j => j.color).join(','));
