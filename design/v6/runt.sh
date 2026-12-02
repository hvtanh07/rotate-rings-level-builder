#!/bin/bash
# run t40 for levels in parallel, 4 at a time: runt.sh 6 15
cd "$(dirname "$0")/../.."
seq $1 $2 | xargs -P 4 -I{} sh -c 'timeout 1800 node design/v6/m40.mjs {} "" 6 > design/v6/out/m{}.log 2>&1'
