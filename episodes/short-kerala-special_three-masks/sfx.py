"""Quiet, motivated sounds for short-kerala-special_three-masks. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 140, 620, -45)
s.tap(s.start('h_03'), 820, -34)
s.whoosh(s.start('t_01'), 0.45, 300, 1900)
s.save()
