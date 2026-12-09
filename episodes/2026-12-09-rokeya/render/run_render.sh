#!/bin/bash
# 4 parallel chunks of the 14745 frames, then concat
cd "$(dirname "$0")"
N=14745; K=4; step=$(( (N+K-1)/K ))
for i in $(seq 0 $((K-1))); do s=$((i*step)); e=$(( (i+1)*step<N ? (i+1)*step : N ));
 node render.js $s $e ../out/part$i.mp4 > ../out/part$i.log 2>&1 & done
wait
printf "file 'part%d.mp4'\n" 0 1 2 3 > ../out/parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i ../out/parts.txt -c copy ../out/video.mp4 && echo CONCAT_OK
