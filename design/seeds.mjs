// Seed search for generated levels: node design/seeds.mjs from to seeds part  -> design/out/seeds_<part>.json
// For each seed: layout warnings, bot win (with a short search), bot moves, stuck of 12 random runs (with jars).
import fs from 'fs';
import {LEVELS} from './levels40s.mjs';
import {moves} from './lib.mjs';
import {solve, newGame, won, jarOrder} from '../src/engine.js';
import {check} from '../src/format.js';
const [from, to, K, part] = [+process.argv[2], +process.argv[3], +(process.argv[4] || 12), process.argv[5] || 'x'];
const out = [];
for (let n = from; n <= to; n++) {
  const L = LEVELS[n - 1]; if (!L.spec) continue;
  for (let s = 1 + +(process.env.S0 || 0); s <= K + +(process.env.S0 || 0); s++) {
    const t0 = Date.now(), Ls = {...L, spec: {...L.spec, seed: s}};
    let lv; try { lv = Ls.make().b.build({id: 'x'}); } catch (e) { out.push({n, s, err: e.message}); continue; }
    const warn = check(lv).filter(p => p.lvl === 'bad' || /touch:|gap of its own|starts inside|nothing holds/.test(p.text)).map(p => p.text);
    if (warn.length) { out.push({n, name: L.name, s, warn: warn.slice(0, 2)}); console.log(n, s, 'warn', warn[0]); continue; }
    const sol = solve(lv, 'block', 400, 1500);
    let stuck = -1;
    if (sol.won) { stuck = 0; lv.jars = jarOrder(lv); let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      for (let k = 0; k < 12; k++) { let g = newGame(JSON.parse(JSON.stringify(lv))), m = 0; while (!won(g) && m < 60) { const ms = moves(g); if (!ms.length) break; g = ms[Math.floor(rnd() * ms.length)].g; m++; } if (!won(g)) stuck++; } }
    out.push({n, name: L.name, s, won: sol.won, bot: sol.moves.length, stuck, ms: Date.now() - t0});
    console.log(n, L.name, s, sol.won ? 'win' : 'lost', sol.moves.length, 'stuck', stuck, Date.now() - t0 + 'ms');
    fs.writeFileSync(`design/out/seeds_${part}.json`, JSON.stringify(out));
  }
}
