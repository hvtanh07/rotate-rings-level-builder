// node chk.mjs [dir] -> strict warnings of every builder at its v8 params
import {strict} from './lib9.mjs';
const dir = process.argv[2] || '../v8/';
const F = {l610: 'b1', l1115: 'b2', l1620: 'b3', l2125: 'b4', l2630: 'b5', l3135: 'b6', l3640: 'b7'};
for (const [f, p] of Object.entries(F)) {
  const m = await import(dir + f + '.mjs'), P = (await import('../v8/' + p + '.json.mjs')).P;
  for (const k of Object.keys(m.L)) { let lv; try { lv = m.build(+k, P[k] || {}).lv; } catch (e) { console.log(k, 'ERR', e.message); continue; }
    const s = strict(lv); console.log(k, m.L[k].name, s.rings, s.frame.join('x'), s.w.map(t => t.replace(/ \(#\d+\)/g, '')).join(' | ')); }
}
