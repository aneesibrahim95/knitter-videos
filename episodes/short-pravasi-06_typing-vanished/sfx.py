"""Quiet, motivated sounds for short-pravasi-06_typing-vanished. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 65, 220, -49)            # silent night room hum
s.tap(s.start('h_03a'), 1200, -35)           # soft typing indicator chime
s.whoosh(s.start('t_01'), 0.35, 260, 1600)  # reveal stamp slide
s.save()
