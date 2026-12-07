// node ordsw.mjs file n tries len '{"base":"o"}' : random jar orders (o.ord) -> d
const [f, n, tries, len, js] = process.argv.slice(2); const base = js ? JSON.parse(js) : {};
const {build} = await import('./' + f); const {searchSolve} = await import('../../src/engine.js'); const {playtestFast, score} = await import('../lib.mjs');
let seed = 99; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let t = 0; t < +tries; t++) { const ord = [...Array(+len).keys()]; for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
  const o = {...base, ord}; const {lv} = build(+n, o); const line = searchSolve(lv, 'block', 20000); if (!line) { console.log('nowin', JSON.stringify(ord)); continue; }
  const r = playtestFast(lv); console.log(JSON.stringify({ord, d: score(r), min: line.length, stuck: r.stuckRate})); }
