// random gaps + random order with T (index 7) forced last; 25 without t1
const {build} = await import('./l2125.mjs'); const {searchSolve} = await import('../../src/engine.js'); const {playtestFast, score} = await import('../lib.mjs'); const {check} = await import('../../src/format.js');
let seed = +(process.argv[3] || 5); const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let t = 0; t < +process.argv[2]; t++) { const ord = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11]; for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; } ord.push(7);
  const o = {not1: 1, ord, g: {2: 215, 4: 175}}; for (const i of [0, 1, 5, 6, 7, 11, 12]) if (rnd() < .6) o.g[i] = Math.floor(rnd() * 72) * 5;
  const {lv} = build(25, o); if (check(lv).some(p => p.lvl === 'bad' || /touch|own gap|its own ring|runs through/.test(p.text))) { console.log('bad'); continue; }
  const line = searchSolve(lv, 'block', 20000); if (!line) { console.log('nowin'); continue; }
  const r = playtestFast(lv); console.log(JSON.stringify({o, d: score(r), min: line.length, stuck: r.stuckRate})); }
