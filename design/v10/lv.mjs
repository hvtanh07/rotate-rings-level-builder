import {L as A} from './l110.mjs'; import {L as B} from './l1120.mjs'; import {L as C2} from './l2130.mjs'; import {L as D4} from './l3140.mjs'; import {L as F11} from './lfix.mjs';
const M = {...A, ...B, ...C2, ...D4, ...F11};
// 2026-12-11 re-hook rule: block 36-40 re-ordered by the new difficulty (Crank jam 37, Bomb gear 38, Gate fuse 39)
export const L = {...M, 37: M[38], 38: M[39], 39: M[37]};
