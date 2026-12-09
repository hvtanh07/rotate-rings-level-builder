import {L} from './l110.mjs'; import {finish} from './lat.mjs'; import {strict} from '../v9/lib9.mjs'; import {searchSolve} from '../../src/engine.js';
const N=+process.argv[2]; const b=L[N].make({}); let t=Date.now(); const lv=finish(b,N); console.log('build',Date.now()-t); t=Date.now();
const st=strict(lv); console.log('strict',Date.now()-t, JSON.stringify(st).slice(0,300)); t=Date.now();
for (const n of [200,1000]) { t=Date.now(); const r=searchSolve(lv,'block',n); console.log('search',n,Date.now()-t, r&&r.length); }
