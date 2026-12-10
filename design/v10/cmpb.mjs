// compare current builds (sel) with saved batch files: which levels' ring gaps changed
import fs from 'fs'; import {L} from './lv.mjs';
const sel = JSON.parse(fs.readFileSync('out/sel.json', 'utf8')), saved = {};
for (const f of process.argv.slice(2)) for (const lv of JSON.parse(fs.readFileSync(f, 'utf8')).levels) saved[+lv.id.slice(6)] = lv;
for (const n of Object.keys(saved).map(Number).sort((a, b) => a - b)) { const v = sel[n]; if (!v || !L[n]) continue; const lv = L[n].make(v.o).build({id: 'x', tier: 0, seed: 1, G: v.G});
  const d = lv.rings.map((r, i) => JSON.stringify(r.shape.gaps) === JSON.stringify(saved[n].rings[i]?.shape.gaps) ? null : i).filter(x => x !== null);
  if (d.length) console.log(n, 'changed rings', d.join(',')); }
