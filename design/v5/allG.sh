#!/bin/bash
cd /home/user/rotate-rings-level-builder
seq 1 40 | xargs -P ${P:-4} -I{} sh -c 'timeout 900 node design/v5/searchG.mjs {} 16 1 >> design/v5/out/logG.txt 2>&1 || echo "{} timeout" >> design/v5/out/logG.txt'
