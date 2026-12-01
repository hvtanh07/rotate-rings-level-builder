// v5: v3 layouts + jar orders; levels where a delayed jar makes an order puzzle get that order; 26 gets the stub tweak.
import fs from 'fs';
const D = JSON.parse(fs.readFileSync(new URL('./v3jars.json', import.meta.url)));
const pick = JSON.parse(fs.readFileSync(new URL('./out/pick5.json', import.meta.url)));
const t26 = JSON.parse(fs.readFileSync(new URL('./out/t26.json', import.meta.url))).best;
D.levels = D.levels.map((lv, k) => {
  const n = k + 1;
  if (n === 26) { const x = t26.lv; delete x.tray; delete x.jarGate; return x; }
  if (pick[n]) lv.jars = pick[n];
  return lv;
});
fs.writeFileSync(new URL('./out/levels5.json', import.meta.url), JSON.stringify(D, null, 4));
console.log('ok', D.levels.length);
