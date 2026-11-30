// Portrait contact sheet: node design/preview.mjs in.json out.png [labels.json] [cols]
import fs from 'fs';
import {execSync} from 'child_process';
const [inp, outp, lab, cols = 4] = process.argv.slice(2);
const html = outp.replace(/\.png$/, '.html');
execSync(`node design/sheet.mjs ${inp} ${html} ${lab || ''}`);
let h = fs.readFileSync(html, 'utf8');
h = h.replace('repeat(5,240px)', `repeat(${cols},250px)`).replace('svg{width:232px;height:232px}', 'svg{width:242px;height:420px}').replace('background:#FFFBF2', 'background:#0B1640').replace('color:#555', 'color:#cfd6ff');
fs.writeFileSync(html, h);
execSync(`node -e "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:${cols * 262 + 20},height:600},deviceScaleFactor:1});await p.goto('file://${process.cwd()}/${html}');await p.screenshot({path:'${outp}',fullPage:true});await b.close();})()"`);
