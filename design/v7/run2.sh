#!/bin/bash
# second pass for bases that the frame limit kept weak: smaller trap modules
cd "$(dirname "$0")/../.."
for n in 29 32 14 7 8 33 24 19; do
  echo "$n|SMALL=1 K=1,2,3|200|10"
  echo "$n|SMALL=1 TWO=1 K=1,2|300|10"
done | xargs -P 3 -I{} bash -c 'IFS="|" read n e s c <<< "$0"; env $e TAG=s node design/v7/gen.mjs $n $c $s 2> design/v7/out/g${n}_${s}s.log' {}
