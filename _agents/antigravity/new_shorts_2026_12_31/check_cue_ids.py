import csv, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SLUGS = [
    'short-kerala-special_three-masks',
    'short-pravasi-01_one-minute-forty',
    'short-pravasi-02_tap-running',
    'short-pravasi-03_father-in-phone',
    'short-pravasi-04_last-page-notebook',
    'short-pravasi-05_when-going-back',
    'short-pravasi-06_typing-vanished',
    'short-pravasi-07_new-churidar',
    'short-kerala-04_forty-thousand',
    'short-general-22_thumb-over-send',
]
bad = 0
for slug in SLUGS:
    with open(ROOT / 'scripts' / slug / 'cues.csv', encoding='utf-8-sig', newline='') as f:
        ids = {r['id'] for r in csv.DictReader(f)}
    sc = (ROOT / 'episodes' / slug / 'art' / 'scenes.js').read_text(encoding='utf-8')
    sf = (ROOT / 'episodes' / slug / 'sfx.py').read_text(encoding='utf-8')
    refs = set(re.findall(r"\[\s*'([^']+)'\s*,\s*'[^']+'\s*,", sc))
    refs |= set(re.findall(r"lip\('([^']+)'\)", sc))
    refs |= set(re.findall(r"s\.(?:start|end)\('([^']+)'\)", sf))
    miss = sorted(refs - ids)
    if miss:
        bad += 1
        print(f'MISMATCH {slug}: missing={miss}  (available={sorted(ids)})')
    else:
        print(f'OK {slug}')
raise SystemExit(1 if bad else 0)
