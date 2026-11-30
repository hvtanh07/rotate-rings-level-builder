// Builds and playtests the style samples in design/samples.mjs, renders a portrait preview to design/out/samples.png.
// node design/sample.mjs [n ...]
import fs from 'fs';
import {execSync} from 'child_process';
import {SAMPLES} from './samples.mjs';
import {playtest, score} from './lib.mjs';
import {serializeFile, suggestTime, check} from '../src/format.js';
const pick = process.argv.slice(2).map(Number);
const out = [], lab = {};
SAMPLES.forEach((L, k) => {
  if (pick.length && !pick.includes(k + 1)) return;
  const {b, tutorialRing} = L.make(), id = `sample_${k + 1}`;
  const lv = b.build({id, tutorialRing, G: L.G});
  const warn = check(lv).filter(p => p.lvl !== 'ok').map(p => p.text);
  const t = process.env.NOPLAY ? {rings: lv.rings.filter(r => r.shape.type <= 1).length, minMoves: '?', stuckRate: NaN, traps: '?', choices: '?', canWin: true} : playtest(lv); lv.difficulty = process.env.NOPLAY ? 0 : score(t); lv.timeLimit = suggestTime(lv.difficulty);
  out.push(lv); lab[id] = `${L.name} · d ${lv.difficulty}`;
  console.log(k + 1, L.name, 'd', lv.difficulty, '| rings', t.rings, 'min', t.minMoves, 'stuck%', Math.round(t.stuckRate * 100), 'traps', t.traps + '/' + t.choices, t.canWin ? 'win' : 'UNWINNABLE', warn.length ? '\n   ' + warn.join('\n   ') : '');
});
fs.writeFileSync(new URL('./out/samples.json', import.meta.url), serializeFile(out, {}));
fs.writeFileSync(new URL('./out/samples_labels.json', import.meta.url), JSON.stringify(lab));
execSync('node design/sheet.mjs design/out/samples.json design/out/samples.html design/out/samples_labels.json');
let h = fs.readFileSync('design/out/samples.html', 'utf8');
h = h.replace('repeat(5,240px)', 'repeat(3,300px)').replace('svg{width:232px;height:232px}', 'svg{width:292px;height:520px}').replace('background:#FFFBF2', 'background:#0B1640').replace('color:#555', 'color:#cfd6ff');
fs.writeFileSync('design/out/samples.html', h);
execSync(`node -e "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:940,height:600},deviceScaleFactor:2});await p.goto('file://'+process.cwd()+'/design/out/samples.html');await p.screenshot({path:'design/out/samples.png',fullPage:true});await b.close();})()"`);
