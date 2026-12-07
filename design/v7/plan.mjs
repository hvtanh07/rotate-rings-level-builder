// print "n env" lines for the generator: module size from how far the base is from the target
import {target} from './target.mjs';
import {base} from './bases.mjs';
const B10 = 47;
for (let n = 6; n <= 40; n++) {
  const need = target(n) - base(n).difficulty;
  const env = need <= 18 ? 'K=2,3' : need <= 30 ? 'K=3,4,5' : need <= 42 ? 'TWO=1 K=2,3,4' : 'TWO=1 K=3,4,5';
  console.log(n, need.toFixed(1), env);
}
