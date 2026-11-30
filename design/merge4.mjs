// Merges design/out/p4_*.json (newest file wins per level) into design/out/levels4.json, report4.json, labels4.json
import fs from 'fs';
import {serializeFile} from '../src/format.js';
const files = fs.readdirSync('design/out').filter(f => /^p4_.*\.json$/.test(f)).map(f => ({f, t: fs.statSync('design/out/' + f).mtimeMs})).sort((a, b) => a.t - b.t);
const lv = {}, rep = {};
for (const {f} of files) { const d = JSON.parse(fs.readFileSync('design/out/' + f)); d.out.forEach((l, k) => { const r = d.rep[k]; lv[r.n] = l; rep[r.n] = r; }); }
const ns = Object.keys(lv).map(Number).sort((a, b) => a - b);
console.log('levels', ns.length, 'missing', Array.from({length: 40}, (_, k) => k + 1).filter(n => !lv[n]).join(','));
fs.writeFileSync('design/out/levels4.json', serializeFile(ns.map(n => lv[n]), {}));
fs.writeFileSync('design/out/report4.json', JSON.stringify(ns.map(n => rep[n]), null, 1));
fs.writeFileSync('design/out/labels4.json', JSON.stringify(Object.fromEntries(ns.map(n => [lv[n].id, `${n} ${rep[n].name} · d ${rep[n].difficulty}${rep[n].hard ? ' · HARD' : ''}`]))));
for (const n of ns) console.log(String(n).padStart(2), rep[n].hard ? 'H' : ' ', rep[n].name.padEnd(12), rep[n].difficulty, 'rings', rep[n].rings, 'jars', lv[n].jars.length, 'time', lv[n].timeLimit);
