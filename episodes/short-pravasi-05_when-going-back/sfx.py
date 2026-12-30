"""Quiet, motivated sounds for short-pravasi-05_when-going-back. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 70, 260, -47)
s.tap(s.start('d_01'), 760, -33)            # steel plate set down gently
s.whoosh(s.start('t_01'), 0.45, 200, 1200)  # cut to dark almirah room
s.save()
