// node pick.mjs -> best variant per level from gw*/N.log and gw4/Nh.log (hill climbs: spec = [base spec, step spec])
import fs from 'fs'; import {apply} from './grow.mjs'; import {strict} from './lib9.mjs';
const W = JSON.parse(fs.readFileSync('work.json'));
const T = JSON.parse(fs.readFileSync('targets.json')), out = {}, read = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(l => l.startsWith('{')).map(l => JSON.parse(l)) : [];
const NOP = JSON.parse(fs.existsSync('nopick.json') ? fs.readFileSync('nopick.json') : '{}');
const PRE = JSON.parse(fs.existsSync('hcpre.json') ? fs.readFileSync('hcpre.json') : '{}');
for (let n = 6; n <= 40; n++) {
  const V = ['gw', 'gw2', 'gw3', 'gw4'].flatMap(d => read(`${d}/${n}.log`)).map(v => ({...v, spec: [v.spec]}));
  if (PRE[n]) V.push(...read(`gw4/${n}h.log`).map(v => ({...v, spec: [PRE[n], v.spec]})));
  for (const [k, pre] of Object.entries(PRE)) if (k !== String(n) && k.startsWith(String(n)) && /^\d+[a-z]$/.test(k)) for (const f of fs.readdirSync('gw4').filter(f => f.startsWith(k) && f.endsWith('.log')))
    V.push(...read('gw4/' + f).map(v => ({...v, spec: [...[pre].flat(), v.spec]})));
  if (NOP[n]) { console.log(n, 'fixed in work.json'); continue; }
  if (!V.length) { console.log(n, 'none'); continue; }
  const t = T[n], kids = v => v.spec.reduce((s, x) => s + x.K.length, 0), cost = v => Math.abs(v.d - t) + (v.d < t - 3 ? 5 : 0) + kids(v) * 1.5 + v.spec.reduce((s, x) => s + Object.keys(x.G).length, 0) * .2;
  V.sort((a, b) => cost(a) - cost(b)); const ok = V.find(v => { let L = W.levels[n - 1]; for (const x of v.spec) L = apply(L, x); return !strict(L).w.length; }); V.unshift(ok); out[n] = ok;
  console.log(n, 't', t, 'd', V[0].d, 'min', V[0].min, 'stuck', V[0].stuck, 'rings', V[0].rings, 'kids', kids(V[0]), 'frame', V[0].frame.join('x'), 'n', V.length);
}
fs.writeFileSync('out/pick.json', JSON.stringify(out));
