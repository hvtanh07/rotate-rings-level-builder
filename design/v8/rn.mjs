// node rn.mjs file.mjs n,n,n ['{"16":{...}}'] -> out/rn.png
import fs from 'fs'; import {execSync} from 'child_process';
const [f, ns, js] = process.argv.slice(2); const P = js ? JSON.parse(js) : {};
const {build} = await import('./' + f); const out = [], lab = {};
for (const n of ns.split(',').map(Number)) { const {lv, name} = build(n, P[n] || {}); lv.id = 'level_0' + n; out.push(lv); lab[lv.id] = `${n} ${name}`; }
fs.writeFileSync('out/rn.json', JSON.stringify({levels: out})); fs.writeFileSync('out/rn_lab.json', JSON.stringify(lab));
execSync('cd ../.. && node design/preview.mjs design/v8/out/rn.json design/v8/out/rn.png design/v8/out/rn_lab.json 5');
