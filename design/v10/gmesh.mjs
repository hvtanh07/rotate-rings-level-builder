// node gmesh.mjs N.. -> each gear pair: contact angle on each ring vs its gap at start (deg off the gap edge; <0 = in gap)
import fs from 'fs'; import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {angleAt, wrap180, P} from '../../src/format.js';
const sel = JSON.parse(fs.readFileSync('out/sel.json', 'utf8'));
for (const n of process.argv.slice(2).map(Number)) { const v = sel[n], lv = L[n].make(v.o).build({id: 'x', tier: 0, seed: 1, G: v.G}), out = [];
  lv.rings.forEach((r, a) => (r.gearWith || []).forEach(b => { if (b < a) return; const rb = lv.rings[b];
    const m = (q, p) => q.shape.gaps.length ? Math.min(...q.shape.gaps.map(g => Math.abs(wrap180(angleAt(P(q), p) - g.centerDegrees - q.eulerAngles.z)) - g.widthDegrees / 2)).toFixed(0) : 'closed';
    out.push(`${r.shape.id}-${rb.shape.id}: ${m(r, P(rb))}/${m(rb, P(r))}`); }));
  console.log(n, L[n].name, out.join('  ')); }
