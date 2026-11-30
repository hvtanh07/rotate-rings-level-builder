// Builds the v4 levels, measures each one (sampled playtest), writes design/out/p4_<part>.json.  node design/run4.mjs from to part
import fs from 'fs';
import {LEVELS} from './levels40s.mjs';
import {playtestFast, score} from './lib.mjs';
import {suggestTime} from '../src/format.js';
import {jarOrder} from '../src/engine.js';
const [from, to, part] = [+process.argv[2], +process.argv[3], process.argv[4] || 'x'];
const out = [], rep = [];
for (let n = from; n <= to; n++) {
  const L = LEVELS[n - 1], {b, tutorialRing} = L.make(), id = `level_${String(n).padStart(3, '0')}`;
  const lv = b.build({id, tier: Math.floor((n - 1) / 10), seed: 4000 + n, tutorialRing, G: L.G});
  lv.jars = jarOrder(lv, {cap: n <= 10 ? 1 : n <= 25 ? 2 : 3});  // GDD 1.2: jars of 1 early, then jars of up to 2 and 3
  const t = playtestFast(lv); lv.difficulty = score(t); lv.timeLimit = suggestTime(lv.difficulty);
  out.push(lv); rep.push({n, id, name: L.name, element: L.element, hard: !!L.hard, rule: L.rule, ...t, difficulty: lv.difficulty});
  console.log(String(n).padStart(2), L.hard ? 'H' : ' ', L.name.padEnd(12), 'd', lv.difficulty, '| rings', t.rings, 'min', t.minMoves, 'stuck%', Math.round(t.stuckRate * 100), 'bot', t.botWon ? 'win' : 'STUCK', t.probs.join(' / '));
  fs.writeFileSync(`design/out/p4_${part}.json`, JSON.stringify({out, rep}));
}
