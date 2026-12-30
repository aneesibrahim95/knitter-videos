import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 85, 340, -47)
s.tap(s.start('h_01a'), 920, -34)   # glass tea tumbler set on bench
s.save()
