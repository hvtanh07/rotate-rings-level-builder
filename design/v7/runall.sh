#!/bin/bash
# every level 6-40: 12 single-module variants (K 2-5), and 8 two-module variants where the base is short. 4 at a time.
cd "$(dirname "$0")/../.."
for n in $(seq 6 40); do
  echo "$n|K=2,3,4,5|0|12"
  h=$(node -e "import('./design/v7/bases.mjs').then(B=>import('./src/render.js').then(R=>console.log(R.bounds(B.base($n)).h<=8.5?1:0)))")
  [ "$h" = 1 ] && echo "$n|TWO=1 K=2,3,4 TAG=t|100|8"
done | xargs -P 4 -I{} bash -c 'IFS="|" read n e s c <<< "$0"; env $e node design/v7/gen.mjs $n $c $s 2> design/v7/out/g${n}_$s.log' {}
echo done
