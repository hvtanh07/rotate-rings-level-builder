// node pick.mjs 1-10 -> out/b1.json (levels), out/b1.lab.json, out/sel.json  (per level: target d from T, variant from out/swN.log nearest target, else defaults)
import fs from 'fs'; import {L} from './lv.mjs'; import {finish, measure} from './lat.mjs';
const T = JSON.parse(fs.readFileSync('targets.json', 'utf8')), sel = fs.existsSync('out/sel.json') ? JSON.parse(fs.readFileSync('out/sel.json', 'utf8')) : {};
const [a, b] = process.argv[2].split('-').map(Number), levels = [], lab = {};
for (let n = a; n <= (b || a); n++) {
  let v = sel[n];
  if (!v || process.env.RE) { const f = `out/sw${n}.log`; const rs = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(l => l.startsWith('{')).map(JSON.parse) : [];
    for (const g of [`out/sw${n}b.log`]) if (fs.existsSync(g)) rs.push(...fs.readFileSync(g, 'utf8').split('\n').filter(l => l.startsWith('{')).map(JSON.parse));
    rs.sort((x, y) => Math.abs(x.d - T[n]) - Math.abs(y.d - T[n]) || x.stuck - y.stuck); v = rs[0] ? {o: rs[0].o, G: rs[0].G} : {o: {}, G: {}}; }
  const lv = finish(L[n].make(v.o), n, {G: v.G}), m = measure(lv); sel[n] = {...v, d: m.d, min: m.min};
  levels.push(lv); lab[lv.id] = `Lv ${n} ${L[n].name} · d ${m.d} · ${m.rings} ring · ${m.min} move`; console.log(n, L[n].name, JSON.stringify(m));
}
fs.writeFileSync('out/sel.json', JSON.stringify(sel, null, 0).replace(/},"/g, '},\n"'));
fs.writeFileSync(`out/b${a}.json`, JSON.stringify({levels})); fs.writeFileSync(`out/b${a}.lab.json`, JSON.stringify(lab));
