import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 650, 2900, -40)   # gentle pan sizzle
s.tap(s.start('d_01'), 580, -33)
s.save()
