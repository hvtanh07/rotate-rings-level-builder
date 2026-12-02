import fs from 'fs';
import {newGame, playMove} from '../../src/engine.js';
import {heldBy} from './trap.mjs';
const n = +process.argv[2], k = +(process.argv[3] || 0);
const T = JSON.parse(fs.readFileSync(new URL(`./out/t${n}.json`, import.meta.url))), r = T.res[k], lv = r.lv;
console.log('hubs', r.hs, 'traps', r.traps, 'held by hub', [...heldBy(lv, r.hs[0])], 'jars', lv.jars.map(j => j.color).join(','), 'trap color', lv.rings[r.traps[0]].colorIndex);
const {blind} = await import('./blind.mjs');
const b = blind(lv), g = newGame(JSON.parse(JSON.stringify(lv)));
for (const m of b.line) { playMove(g, m.ring, m.delta); console.log('turn', m.ring, Math.round(m.delta), 'parked', g.parked.join(','), 'slots', g.slots.map(s => s ? s.c + ':' + s.have + '/' + s.need : '-').join(' '), 'alive', g.alive.filter(Boolean).length); }
