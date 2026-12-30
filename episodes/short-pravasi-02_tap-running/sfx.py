"""Quiet, motivated sounds for short-pravasi-02_tap-running. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 900, 4200, -34)
s.tap(s.start('h_03'), 260, -29)
s.whoosh(s.start('t_01a'), 0.4, 220, 1200)
s.save()
