#!/bin/bash
export BE=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd /home/claude/s03
for i in 0 1 2 3; do a=$((i*4600)); b=$((a+4599)); [ -s out/p$i.mp4 ] && continue; node render.mjs $a $b out/p$i.tmp.mp4 > out/log$i.txt 2>&1 && mv out/p$i.tmp.mp4 out/p$i.mp4; done
echo ALLDONE > out/done.txt
