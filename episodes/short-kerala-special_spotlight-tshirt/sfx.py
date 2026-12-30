import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 150, 620, -45)
s.whoosh(s.start('t_01'), 0.4, 300, 1800)
s.save()
