// Base layouts for v7: v5 layouts (design/v7/v5.json) with a few moves:
// - slot 10 no longer repeats level 9: it takes v5 level 8 (compact), slot 8 takes the Pipes sample layout
// - slot 11 takes v5 level 37 (small bar layout), slot 37 takes v5 level 11 (bigger)
import fs from 'fs';
import {SAMPLES} from './samples_ref.mjs';
const V5 = JSON.parse(fs.readFileSync(new URL('./v5.json', import.meta.url))).levels;
export const SWAP = {8: 'Pipes', 10: 8, 11: 37, 37: 11, 30: 5};
const D_SAMPLE = {Pipes: 29, Tree: 47};
export function base(n) {
  const src = SWAP[n] || n; let L;
  if (typeof src === 'string') { L = SAMPLES.find(s => s.name === src).make().b.build({id: 'x', tier: 0, seed: 1}); L.difficulty = D_SAMPLE[src]; L.jars = []; L.tutorialRing = -1; }
  else L = JSON.parse(JSON.stringify(V5[src - 1]));
  L.id = `level_${String(n).padStart(3, '0')}`; return L;
}
