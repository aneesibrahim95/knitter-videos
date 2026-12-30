"""Quiet, motivated sounds for this Short, tied to narration ids. No music.   python sfx.py <folder with voice.wav and timings.json>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

HOLD, TAIL = 1.9, 4.6                                     # the same as in art/scenes.js
s = Sound(sys.argv[1], tail=TAIL)
s.bed(0, s.total, 300, 2500, -56)                         # morning air
a2 = (s.start('a_02'), s.end('a_02'))
for t in (.05, a2[0] + .45 * (a2[1] - a2[0])): s.whoosh(t, .6, 900, 6000, -30)   # album pages
s.whoosh(s.start('a_03') - .3, .5, 300, 1800, -32)        # into the photo
shot = s.end('a_08') + HOLD
for k in (2, 1): s.tap(shot - k, 1150, -26)               # the timer
for d, f in ((0, 2600), (.07, 1700)): s.tap(shot + d, f, -20)   # the shutter
s.whoosh(shot + .15, .7, 700, 5000, -30)                  # the new photo lands on the page
s.save()
