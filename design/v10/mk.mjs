// node mk.mjs in.json out.png [labels.json] [cols] -> contact sheet PNG (labels: {level_id: text})
import fs from 'fs'; import {execSync} from 'child_process';
const [, , src, out, lab, cols] = process.argv;
execSync(`node ../sheet.mjs ${src} /tmp/mk.html ${lab || ''}`);
let h = fs.readFileSync('/tmp/mk.html', 'utf8').replace('repeat(5,240px)', `repeat(${cols || 5},300px)`).replace('width:232px;height:232px', 'width:292px;height:330px');
fs.writeFileSync('/tmp/mk.html', h);
fs.writeFileSync('/tmp/mk.cjs', `const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:${(+(cols || 5)) * 308 + 20},height:600},deviceScaleFactor:2});await p.goto('file:///tmp/mk.html');await p.screenshot({path:${JSON.stringify(out)},fullPage:true});await b.close();})();`);
execSync('node /tmp/mk.cjs');
