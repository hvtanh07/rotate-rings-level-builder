// node gsw.mjs file n tries len gapIdxCsv trapIdx(-1 none) seed [RP csv] [base json]: random gaps + jar order (+RP params)
const [f, n, tries, len, gi, ti, sd, rp, js] = process.argv.slice(2);
const {build} = await import('./' + f); const {searchSolve} = await import('../../src/engine.js'); const {playtestFast, score} = await import('../lib.mjs'); const {check} = await import('../../src/format.js');
let seed = +sd; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const T = +ti;
for (let t = 0; t < +tries; t++) { const ord = [...Array(+len).keys()].filter(i => i !== T); for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; } if (T >= 0) ord.push(T);
  const B0 = js ? JSON.parse(js) : {}, o = {...B0, ord, g: {...(B0.g || {})}}; for (const i of gi.split(',').map(Number)) if (rnd() < .5) o.g[i] = Math.floor(rnd() * 72) * 5;
  for (const k of (rp || '').split(',').filter(Boolean)) o[k] = Math.floor(rnd() * 72) * 5;
  const {lv} = build(+n, o); if (check(lv).some(p => p.lvl === 'bad' || /touch|own gap|its own ring|runs through|lie on each other|lies on the tube/.test(p.text))) { console.log('bad'); continue; }
  const line = searchSolve(lv, 'block', 20000); if (!line) { console.log('nowin'); continue; }
  const r = playtestFast(lv); console.log(JSON.stringify({o, d: score(r), min: line.length, stuck: r.stuckRate})); }
