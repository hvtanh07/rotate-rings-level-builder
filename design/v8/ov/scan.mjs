import fs from 'fs';
import {newGame, shapeAt, partGap, carrierOf} from '../../../src/_eng_tmp.js';
import {TYPE, analyze} from '../../../src/format.js';
const L = JSON.parse(fs.readFileSync(process.argv[2] || 'src/data/levels.json')).levels;
const SOL = new Set([6, 9, 10, 11]);
const nm = {6: 'arm', 9: 'pin', 10: 'bar', 11: 'bomb'};
L.forEach((lv, li) => {
  const g = newGame(lv), R = lv.rings, {locks} = analyze(lv);
  const linked = (a, b) => locks.some(k => (k.piece === a && k.ring === b) || (k.piece === b && k.ring === a)) || g.host[a] === b || g.host[b] === a || g.owner[a] === b || g.owner[b] === a;
  const out = [];
  for (let a = 0; a < R.length; a++) for (let b = a + 1; b < R.length; b++) {
    if (!SOL.has(R[a].shape.type) || !SOL.has(R[b].shape.type)) continue;
    if (linked(a, b)) continue;
    const ca = carrierOf(g, a), cb = carrierOf(g, b);
    if (ca !== undefined && ca === cb) continue;
    const d = partGap(shapeAt(g, a, g.turn), shapeAt(g, b, g.turn));
    if (d < 0) out.push(`${R[a].shape.id}(${nm[R[a].shape.type]})x${R[b].shape.id}(${nm[R[b].shape.type]}) ${d.toFixed(2)}`);
  }
  if (out.length) console.log(li + 1, out.join('; '));
});
