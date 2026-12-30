import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
LEDGER = ROOT / 'design/shorts-ledger.csv'
TRAITS = ['format', 'look', 'setting', 'opening', 'ending', 'caption', 'cover', 'teller']
WORDS = ['cover_words', 'first_line', 'last_line']
SAME_MAX = 3
RECENT_MAX = 2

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

def read(p):
    with open(p, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

ledger = read(LEDGER)
problems = []
total_chars = 0
print(f"{'Short':38} {'Clips':>5} {'SpokenChars':>11} {'Pauses':>6} {'EstDur_s':>8}")
for slug in SLUGS:
    plan = read(ROOT / 'scripts' / slug / 'plan.csv')[0]
    for r in ledger[-3:]:
        same = [t for t in TRAITS if r[t] == plan[t]]
        if len(same) > SAME_MAX:
            problems.append(f'{slug} too close to {r["id"]}: same {", ".join(same)}')
    for t in ('format', 'look', 'opening', 'cover'):
        n = sum(r[t] == plan[t] for r in ledger[-9:])
        if n > RECENT_MAX:
            problems.append(f'{slug}: {t} "{plan[t]}" used in {n} of last 9')
    for w in WORDS:
        for r in ledger:
            if r[w].strip() == plan[w].strip():
                problems.append(f'{slug}: {w} matches {r["id"]}')
    ledger.append(plan)

    cues = read(ROOT / 'scripts' / slug / 'cues.csv')
    chars = sum(len(c['spoken']) for c in cues)
    pauses = sum(float(c['pause_after_s']) for c in cues)
    est = chars * 0.0685 / 1.25 + pauses + 1.5
    total_chars += chars
    print(f"{slug:38} {len(cues):5d} {chars:11d} {pauses:6.1f} {est:8.1f}")

print(f"{'TOTAL (spoken, no tone tags)':38} {'':5} {total_chars:11d}")
if problems:
    print('\nVARIETY PROBLEMS:')
    for p in problems:
        print(' ', p)
    raise SystemExit(1)
print('\nALL 10 PASS CUMULATIVE VARIETY CHECK!')
