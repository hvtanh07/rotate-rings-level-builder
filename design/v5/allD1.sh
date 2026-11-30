#!/bin/bash
cd /home/user/rotate-rings-level-builder; rm -f design/v5/out/logD1.txt
seq 1 40 | xargs -P 4 -I{} sh -c 'CAP=1 timeout 1500 node design/v5/searchD.mjs {} >> design/v5/out/logD1.txt 2>&1 || echo "{} timeout" >> design/v5/out/logD1.txt'
