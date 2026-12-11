// node nob2.mjs N o : is the bomb decisive? (DFS over the level with the bomb taken out; 'unsolvable' = decisive)
import {L} from './lv.mjs'; import {finish} from './lat.mjs'; import {dfs} from './nn2.mjs';
const N = +process.argv[2], o = JSON.parse(process.argv[3] || '{}'); const lv = finish(L[N].make(o), N, {G: {}, quick: 20000});
lv.rings = lv.rings.filter(r => r.shape.type !== 11); const r = dfs(lv, false);
console.log(N, JSON.stringify(o), 'without bomb:', r === 'cap' ? 'CAP' : r ? 'SOLVABLE ' + r.length : 'unsolvable (bomb decisive)');
