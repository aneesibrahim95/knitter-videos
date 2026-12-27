"""Estimated clip timings, so scenes can be built before the voice exists. Replaced by voice.py's timings.json.

    python episodes/pravasi-02/est_timings.py <out.json>
"""
import csv, json, sys
from pathlib import Path

CUES = Path(__file__).resolve().parents[2] / 'scripts/pravasi-02_crying-alone/cues.csv'
PER_CHAR = 0.0512  # seconds per character, measured on pravasi-01's 112 clips at 1.25x
t, out = 0.3, {}
for r in csv.DictReader(open(CUES, encoding='utf-8-sig')):
    d = max(.45, len(r['spoken']) * PER_CHAR)
    out[r['id']] = [round(t, 3), round(t + d, 3)]
    t += d + float(r['pause_after_s'])
Path(sys.argv[1]).write_text(json.dumps(out, indent=1))
print(len(out), 'clips', round(t, 1), 's')
