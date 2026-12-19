cd /home/claude/m01
for a in 0 4200 8400; do b=$((a+4199)); [ -s out/c$a.mp4 ] || node render.mjs $a $b out/c$a.mp4 >> /tmp/render2.log 2>&1; done
echo ALLDONE >> /tmp/render2.log
