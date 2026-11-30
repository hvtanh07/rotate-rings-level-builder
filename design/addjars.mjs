// Adds a color-jar queue (one jar per ring, in the bot's clear order) to every level in a levels.json.  node design/addjars.mjs in.json out.json
import fs from 'fs';
import {parseLevels, serializeFile} from '../src/format.js';
import {jarOrder, solve} from '../src/engine.js';
const [inp, outp] = process.argv.slice(2);
const D = parseLevels(fs.readFileSync(inp, 'utf8')), LV = D.levels || D;
for (const lv of LV) { lv.jars = jarOrder(lv); const w = solve(lv).won; console.log(lv.id, lv.jars.length, 'jars', w ? 'win' : 'STUCK'); if (!w) process.exitCode = 1; }
fs.writeFileSync(outp, serializeFile(LV, {}));
