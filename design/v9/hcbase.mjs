// node hcbase.mjs N out.json -> work.json with level N replaced by its best-d variant so far (for hill climbing)
import fs from 'fs'; import {apply} from './grow.mjs';
const [N, out] = process.argv.slice(2), W = JSON.parse(fs.readFileSync('work.json'));
const V = ['gw', 'gw2', 'gw3', 'gw4'].map(d => `${d}/${N}.log`).filter(f => fs.existsSync(f)).flatMap(f => fs.readFileSync(f, 'utf8').split('\n')).filter(l => l.startsWith('{')).map(l => JSON.parse(l)).filter(v => v.rings < 16);
V.sort((a, b) => b.d - a.d); W.levels[+N - 1] = apply(W.levels[+N - 1], V[0].spec); console.log(N, 'base d', V[0].d, JSON.stringify(V[0].spec));
fs.writeFileSync(out, JSON.stringify(W));
