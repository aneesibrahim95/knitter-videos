"""Quiet, motivated sounds for short-pravasi-04_last-page-notebook. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 80, 320, -47)
s.whoosh(s.start('h_01'), 0.35, 380, 1900)  # paper page turn
s.tap(s.start('t_02'), 1120, -34)            # safety pin click
s.save()
