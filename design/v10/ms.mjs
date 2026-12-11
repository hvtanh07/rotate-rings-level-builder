// node ms.mjs N o : build design N with params o and measure (d, min, stuck, warnings)
import {L} from './lv.mjs'; import {finish, measure} from './lat.mjs';
const N = +process.argv[2], o = JSON.parse(process.argv[3] || '{}'), Gp = JSON.parse(process.argv[4] || '{}'); const lv = finish(L[N].make(o), N, {G: Gp});
const m = measure(JSON.parse(JSON.stringify(lv))); console.log(N, JSON.stringify(o), JSON.stringify({d: m.d, min: m.min, stuck: m.stuck, line: m.line, rings: m.rings, w: m.w}));
