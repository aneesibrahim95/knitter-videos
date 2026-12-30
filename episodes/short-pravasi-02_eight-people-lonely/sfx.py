import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 70, 260, -47)
s.whoosh(s.start('t_01a'), 0.4, 240, 1200)
s.save()
