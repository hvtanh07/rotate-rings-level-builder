// Tray proposal: measure the v3 levels with a tray of N slots (natural jar order and one delayed order).
import fs from 'fs';
import {playtestFast} from '../lib.mjs';
const L = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url))).levels;
const n = +process.argv[2];
const lv0 = JSON.parse(JSON.stringify(L[n - 1]));
const ev = lv => { const t = playtestFast(lv); return `${t.canWin ? 'W' : 'X'} d${+(2 * t.rings + 2.5 * t.minMoves + 40 * t.stuckRate).toFixed(1)} s${Math.round(t.stuckRate * 100)}`; };
const out = [n, 'none', ev(lv0)];
for (const tray of [5, 3]) out.push('t' + tray, ev({...JSON.parse(JSON.stringify(lv0)), tray}));
console.log(out.join(' '));
