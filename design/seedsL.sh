#!/bin/sh
# node seeds for a list of levels, one process per level group: sh design/seedsL.sh K part "n n n"
K=$1; P=$2; shift 2
for n in $@; do node design/seeds.mjs $n $n $K ${P}$n > design/out/seeds_${P}$n.log 2>&1; done
