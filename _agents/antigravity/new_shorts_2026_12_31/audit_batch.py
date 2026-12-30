import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
LEDGER = ROOT / 'design/shorts-ledger.csv'
TRAITS = ['format', 'look', 'setting', 'opening', 'ending', 'caption', 'cover', 'teller']
WORDS = ['cover_words', 'first_line', 'last_line']
SAME_MAX = 3
RECENT_MAX = 2

SLUGS = [
    # Round 1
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
    # Round 2
    'short-kerala-special_spotlight-tshirt',
    'short-pravasi-01_group-photo-sting',
    'short-pravasi-02_eight-people-lonely',
    'short-pravasi-03_dad-as-threat',
    'short-pravasi-04_three-hundred-medicine',
    'short-pravasi-05_mustard-jar-fight',
    'short-pravasi-06_last-seen-trap',
    'short-pravasi-07_rainy-auto-rumour',
    'short-kerala-04_upper-floor-cost',
    'short-general-22_who-hurts-longer',
    # Round 3
    'short-kerala-special_wedding-question',
    'short-pravasi-01_change-the-question',
    'short-pravasi-02_just-listen',
    'short-pravasi-03_broken-toy-car',
    'short-pravasi-04_three-meanings-money',
    'short-pravasi-05_layoff-confession',
    'short-pravasi-06_six-bed-room',
    'short-pravasi-07_omanachechi-confession',
    'short-kerala-04_one-nail-23-calendars',
    'short-general-22_ask-twice-chai',
]

def read(p):
    with open(p, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

ledger = read(LEDGER)
problems = []
total_chars = 0
print(f"{'#':>2} {'Short':40} {'Clips':>5} {'Chars':>6} {'Est_s':>6}")
for idx, slug in enumerate(SLUGS, 1):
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
    print(f"{idx:2d} {slug:40} {len(cues):5d} {chars:6d} {est:6.1f}")

print(f"\nTOTAL (30 Shorts, spoken, no tone tags): {total_chars} chars")
if problems:
    print('\nVARIETY PROBLEMS:')
    for p in problems:
        print(' ', p)
    raise SystemExit(1)
print('ALL 30 PASS CUMULATIVE VARIETY CHECK!')
