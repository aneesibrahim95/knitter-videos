import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 700, 3600, -39)   # soft monsoon rain
s.tap(s.start('h_03'), 440, -32)
s.save()
