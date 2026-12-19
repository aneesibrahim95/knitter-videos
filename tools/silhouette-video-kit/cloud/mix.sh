#!/bin/bash
# mix.sh voice.wav music.wav out.wav  -> voice at -16 LUFS, music ducked under it (~-29 LUFS), limiter
ffmpeg -v error -y -i "$1" -i "$2" -filter_complex \
"[0:a]highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=120,loudnorm=I=-16:TP=-1.5:LRA=7,aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v1][v2];\
[1:a]loudnorm=I=-29:TP=-6,aformat=sample_rates=48000:channel_layouts=stereo[m];[m][v1]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400[md];\
[md][v2]amix=inputs=2:normalize=0,alimiter=limit=0.9[o]" -map "[o]" -ar 48000 "$3"
