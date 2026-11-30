import fs from 'fs';
import {playtestFast} from '../lib.mjs';
import {jarOrder} from '../../src/engine.js';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const n = +process.argv[2], tray = +(process.argv[3] || 3);
const lv0 = JSON.parse(JSON.stringify(L[n - 1]));
if (process.env.CAP) lv0.jars = jarOrder(lv0, {cap: +process.env.CAP});
let s = n * 7919; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const res = [];
for (let k = 0; k < 6; k++) {
  const js = lv0.jars.map(j => ({...j}));
  if (k === 1) js.reverse(); else if (k > 1) for (let i = js.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [js[i], js[j]] = [js[j], js[i]]; }
  const t = playtestFast({...JSON.parse(JSON.stringify(lv0)), jars: js, tray});
  res.push(`${t.canWin ? 'W' : 'X'}${Math.round(t.stuckRate * 100)}`);
}
console.log(n, 'tray', tray, 'jars', lv0.jars.length, res.join(' '));
