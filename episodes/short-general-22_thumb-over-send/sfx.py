"""Quiet, motivated sounds for short-general-22_thumb-over-send. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 80, 340, -47)
s.tap(s.start('h_02'), 520, -34)            # subtle phone glass touch pause
s.tap(s.start('t_03'), 880, -34)            # single Backspace key click
s.save()
