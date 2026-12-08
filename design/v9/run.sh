#!/bin/sh
# run.sh file key tries seed space -> out/<key>_<seed>.log, base = the v8 params of that builder
mkdir -p out
B=$(node -e "const f={l610:'b1',l1115:'b2',l1620:'b3',l2125:'b4',l2630:'b5',l3135:'b6',l3640:'b7'}['$1'.replace('.mjs','')];import('../v8/'+f+'.json.mjs').then(m=>console.log(JSON.stringify(m.P[$2]||{})))")
timeout 2400 node sw.mjs $1 $2 $3 $4 0 "$5" "$B" > out/$2_$4.log 2>&1
