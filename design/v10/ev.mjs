// node ev.mjs 1 2 3 -> measure v10 levels; writes out/cur.json
import fs from 'fs'; import {L} from './l110.mjs'; import {finish, measure} from './lat.mjs';
export function build(n, o = {}) { return finish(L[n].make(o), n, o); }
if (import.meta.url === `file://${process.argv[1]}`) {
  const out = [];
  for (const n of process.argv.slice(2).map(Number)) { const lv = build(n); out.push(lv); console.log(n, L[n].name, JSON.stringify(measure(lv)), 'jars', lv.jars.map(j => j.count).join('')); }
  fs.writeFileSync('out/cur.json', JSON.stringify({levels: out}));
}
