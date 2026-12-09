import {G, C, finish, measure} from './lat.mjs';
const b = new G(), a = b.at(-1, 0, C.pink), z = b.at(1, 0, C.cyan); b.link(a, z);
const lv = finish(b, 1); console.log(JSON.stringify(measure(lv)), JSON.stringify(lv.rings.map(r => [r.shape.type, r.shape.gaps.map(g => [g.centerDegrees, g.widthDegrees])])));
