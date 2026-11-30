// Builds the v4 levels without playtest -> design/out/geom4.json + labels (layout check / preview)
import fs from 'fs';
import {LEVELS} from './levels40s.mjs';
import {serializeFile} from '../src/format.js';
const lab = {};
const out = LEVELS.map((L, k) => { const id = `level_${String(k + 1).padStart(3, '0')}`; lab[id] = `${k + 1} ${L.name}${L.hard ? ' · HARD' : ''}`; const {b, tutorialRing} = L.make(); return b.build({id, tutorialRing, G: L.G}); });
fs.writeFileSync('design/out/geom4.json', serializeFile(out, {}));
fs.writeFileSync('design/out/geom4_labels.json', JSON.stringify(lab));
