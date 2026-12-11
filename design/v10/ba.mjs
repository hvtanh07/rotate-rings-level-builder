// node ba.mjs picks.json out.png -> before/after contact sheet (before = tool data, after = new build)
import fs from 'fs'; import {execSync} from 'child_process'; import {L} from './lv.mjs'; import {finish} from './lat.mjs';
const picks = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), D = JSON.parse(fs.readFileSync('../../src/data/levels.json', 'utf8'));
const out = [], lab = {};
for (const [n, p] of Object.entries(picks)) {
  const a = JSON.parse(JSON.stringify(D.levels[n - 1])); a.id = 'b' + n; out.push(a); lab[a.id] = `${n} trước (d ${D.levels[n - 1].difficulty})`;
  const b = finish(L[n].make(p.o || {}), +n, {G: p.G || {}}); b.id = 'a' + n; out.push(b); lab[b.id] = `${n} sau (d ${p.d})`;
}
fs.writeFileSync('/tmp/ba.json', JSON.stringify({version: 1, levels: out})); fs.writeFileSync('/tmp/ba_lab.json', JSON.stringify(lab));
execSync(`node mk.mjs /tmp/ba.json ${process.argv[3]} /tmp/ba_lab.json 4`);
