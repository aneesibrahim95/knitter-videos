"""Quiet, motivated sounds for this Short, tied to narration ids. No music.   python sfx.py <folder with voice.wav and timings.json>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.5)  # the same tail as TAIL in art/scenes.js
# s.bed(0, s.total, 60, 400, -46)          room tone: from, to, lowest and highest frequency, level in dB
# s.tap(s.start('a_02'), 900, -30)         a short knock: time, pitch, level
# s.whoosh(s.end('a_03'), .6, 200, 1800)   a swish: time, length, lowest and highest frequency
s.save()
