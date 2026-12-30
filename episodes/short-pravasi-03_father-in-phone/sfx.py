"""Quiet, motivated sounds for short-pravasi-03_father-in-phone. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 120, 500, -46)
s.tap(s.start('d_02'), 560, -34)
s.whoosh(s.start('t_01'), 0.4, 240, 1500)
s.save()
