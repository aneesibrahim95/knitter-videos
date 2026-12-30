"""Quiet, motivated sounds for short-kerala-04_forty-thousand. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.6)
s.bed(0, s.total, 90, 360, -46)             # quiet ATM booth hum
s.whoosh(s.start('h_01'), 0.45, 500, 2400)  # thermal receipt printing
s.tap(s.start('t_01'), 660, -33)            # calendar flip beat
s.save()
