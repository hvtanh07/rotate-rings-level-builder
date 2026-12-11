// node nnb.mjs N o : build design N with params o, then no-nudge DFS + warnings
import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {dfs} from './nn2.mjs';
const N = +process.argv[2], o = JSON.parse(process.argv[3] || '{}'), Gp = JSON.parse(process.argv[4] || '{}'); const lv = finish(L[N].make(o), N, {G: Gp});
const r = dfs(lv, true), r2 = r && r !== 'cap' ? r : dfs(lv, false); console.log(N, JSON.stringify(o), 'nn:', r === 'cap' ? 'CAP' : r ? r.length : 'NEEDS NUDGE', '| any:', r2 === 'cap' ? 'CAP' : r2 ? r2.length : 'UNSOLVABLE');
