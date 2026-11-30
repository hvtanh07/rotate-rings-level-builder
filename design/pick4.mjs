// Picks a seed per generated level from design/out/seeds_*.json: hard = most stuck, breather = least, others = middle.
import fs from 'fs';
import {LEVELS} from './levels40s.mjs';
const all = fs.readdirSync('design/out').filter(f => /^seeds_.*\.json$/.test(f)).flatMap(f => JSON.parse(fs.readFileSync('design/out/' + f)));
const prev = (() => { try { return JSON.parse(fs.readFileSync('design/seeds4.json')); } catch { return {}; } })();
const out = {...prev};
LEVELS.forEach((L, k) => {
  const n = k + 1; if (!L.spec) return;
  const w = all.filter(r => r.name === L.name && r.won).sort((a, b) => (a.stuck - b.stuck) || (a.bot - b.bot));
  if (!w.length) { console.log(n, L.name, 'NO WINNER'); return; }
  const pick = L.hard ? w[w.length - 1] : /^Breather/.test(L.rule) ? w[0] : w[Math.floor(w.length / 2)];
  out[L.name] = {seed: pick.s}; console.log(n, L.name, 'winners', w.length, 'pick', pick.s, 'stuck', pick.stuck, 'bot', pick.bot);
});
fs.writeFileSync('design/seeds4.json', JSON.stringify(out, null, 1));
