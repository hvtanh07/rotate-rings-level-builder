// node mcmp.mjs levels...: difficulty under the old rule vs the re-hook rule (designer 2026-12-11)
import fs from 'fs'; import {parseLevels} from '../../src/format.js'; import {HOOK_RULE} from '../../src/engine.js'; import {measure} from './lat.mjs';
const _D = parseLevels(fs.readFileSync(new URL('../../src/data/levels.json', import.meta.url), 'utf8')); const LV = _D.levels || _D;
for (const n of process.argv.slice(2).map(Number)) { const lv = LV[n - 1], c = () => JSON.parse(JSON.stringify(lv));
  HOOK_RULE.rehook = false; const a = measure(c()); HOOK_RULE.rehook = true; const b = measure(c());
  console.log(JSON.stringify({n, old: [a.d, a.min, a.stuck], neu: [b.d, b.min, b.stuck, b.line]})); }
