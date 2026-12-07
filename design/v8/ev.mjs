// Check v8 levels: node design/v8/ev.mjs 6 7 8 ...  (or with '{"g":{...}}' after a single level)
import fs from 'fs';
import {build} from './l610.mjs';
import {fullCheck} from '../v6/ev.mjs';
import {blind} from '../v6/blind.mjs';
import {playtestFast, score} from '../lib.mjs';
import {check} from '../../src/format.js';
const B = lv => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const r of lv.rings) { const R = (r.shape.radius || .3) + .2;
  x0 = Math.min(x0, r.position.x - R); x1 = Math.max(x1, r.position.x + R); y0 = Math.min(y0, r.position.y - R); y1 = Math.max(y1, r.position.y + R); } return (x1 - x0).toFixed(1) + 'x' + (y1 - y0).toFixed(1); };
export function evalLv(lv, trap, full = true) {
  const warn = check(lv).filter(p => p.lvl !== 'info').map(p => p.text);
  const f = fullCheck(lv, trap, 60000), bl = blind(lv), t = playtestFast(lv);
  return {d: score(t), min: f.min, states: f.states, dead: f.dead, trapCost: f.maxTrapCost, other: (f.other || []).length, blind: bl.won ? bl.moves : 'lose', stuck: t.stuckRate, size: B(lv), warn};
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2), o = args.find(a => a.startsWith('{')), ns = args.filter(a => !a.startsWith('{')).map(Number), out = [];
  for (const n of ns) { const {lv, trap, name} = build(n, o ? JSON.parse(o) : {}); out.push(lv);
    console.log(n, name, JSON.stringify(evalLv(lv, trap))); }
  fs.writeFileSync(new URL('./out/cur.json', import.meta.url), JSON.stringify({levels: out}));
}
