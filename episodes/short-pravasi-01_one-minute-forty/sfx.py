"""Quiet, motivated sounds for short-pravasi-01_one-minute-forty. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 70, 260, -48)
s.tap(s.end('h_05') + 0.1, 480, -28)
s.whoosh(s.start('t_02a'), 0.4, 240, 1400)
s.save()
