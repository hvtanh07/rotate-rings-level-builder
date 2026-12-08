// node sw.mjs file key tries seed target 'space' 'base' -> JSON lines of clean, solvable variants (d, min, stuck, o)
// space: {"g":[idx...], "<param>":[a,b,...] (pick one)} ; gaps random in 5-degree steps
const [f, key, tries, sd, target, sp, bs] = process.argv.slice(2);
const {build} = await import('../v8/' + f); const {searchSolve} = await import('../../src/engine.js'); const {playtestFast, score} = await import('../lib.mjs'); const {strict} = await import('./lib9.mjs');
const S = JSON.parse(sp || '{}'), B = JSON.parse(bs || '{}'); let seed = +sd; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
let best = null;
for (let t = 0; t < +tries; t++) {
  const o = JSON.parse(JSON.stringify(B)); o.g = o.g || {};
  for (const i of S.g || []) if (rnd() < .5) o.g[i] = Math.floor(rnd() * 72) * 5;
  for (const [k, v] of Object.entries(S)) if (k !== 'g') o[k] = pick(v);
  let lv; try { lv = build(+key, o).lv; } catch (e) { continue; }
  const st = strict(lv); if (st.w.length) { if (process.env.V) console.log('x', st.w.join('|')); continue; }
  const line = searchSolve(lv, 'block', 20000); if (!line) continue;
  const r = playtestFast(lv), d = score(r);
  console.log(JSON.stringify({d, min: r.minMoves, stuck: r.stuckRate, rings: st.rings, frame: st.frame, o}));
}
