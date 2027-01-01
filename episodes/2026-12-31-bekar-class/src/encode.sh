#!/bin/bash
# encode.sh FRAMES_DIR OUT.mp4   (sound: $SND, default audio/v2/soundtrack.wav)
cd "$(dirname "$0")/.."; ffmpeg -y -loglevel error -framerate 30 -i "$1/f%05d.jpg" -i ${SND:-audio/v2/soundtrack.wav} -map 0:v -map 1:a -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset medium ${ENC:--crf 18} -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -t 245 "$2"
