"""Quiet, motivated sounds for short-pravasi-07_new-churidar. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 150, 650, -45)            # light morning street air
s.tap(s.start('t_01'), 620, -34)            # wooden cupboard door click
s.whoosh(s.start('t_03'), 0.4, 280, 1600)   # reveal of Anil video call
s.save()
