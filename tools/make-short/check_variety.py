"""Is the planned Short different enough from the ones before it?

    python tools/make-short/check_variety.py short-<slug>          compare scripts/short-<slug>/plan.csv with design/shorts-ledger.csv
    python tools/make-short/check_variety.py short-<slug> --add    the same, then add it to the ledger (do this when it is finished)
    python tools/make-short/check_variety.py --report              how often each choice was used in the last 10 and in all

These limits are Knitter's own. YouTube publishes no numbers, so passing is not a promise about monetization.
"""
import csv, sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LEDGER = ROOT / 'design/shorts-ledger.csv'
TRAITS = ['format', 'look', 'setting', 'opening', 'ending', 'caption', 'cover', 'teller']
WORDS = ['cover_words', 'first_line', 'last_line']
SAME_MAX = 3      # of the 8 traits, shared with any one of the last 3 Shorts
RECENT_MAX = 2    # of the 9 before it, how many may already use the same format, look, opening or cover

def read(path):
    with open(path, encoding='utf-8-sig', newline='') as f: return list(csv.DictReader(f))

def main():
    sys.stdout.reconfigure(encoding='utf-8')
    ledger = read(LEDGER)
    if '--report' in sys.argv:
        for name, rows in (('last 10', ledger[-10:]), (f'all {len(ledger)}', ledger)):
            print(f'\n{name}')
            for t in TRAITS: print(f'  {t:8}', ', '.join(f'{v} {n}' for v, n in Counter(r[t] for r in rows).most_common()))
        return
    ids = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(ids) != 1: sys.exit(__doc__)
    path = ROOT / 'scripts' / ids[0] / 'plan.csv'
    if not path.exists(): sys.exit(f'no {path.relative_to(ROOT)}: copy tools/make-short/plan.csv there and fill it in')
    plan = read(path)[0]
    before = [r for r in ledger if r['id'] != ids[0]]
    if plan['id'] != ids[0]: sys.exit(f'the id in plan.csv is {plan["id"]}')
    empty = [t for t in ['story', *TRAITS, *WORDS] if not (plan[t] or '').strip()]
    if empty: sys.exit('fill in: ' + ', '.join(empty))

    problems = []
    for r in before[-3:]:
        same = [t for t in TRAITS if r[t] == plan[t]]
        if len(same) > SAME_MAX: problems.append(f'too close to {r["id"]}: same {", ".join(same)}')
    for t in ('format', 'look', 'opening', 'cover'):
        n = sum(r[t] == plan[t] for r in before[-9:])
        if n > RECENT_MAX: problems.append(f'{t} "{plan[t]}" was already used in {n} of the last 9')
    for w in WORDS:
        for r in before:
            if r[w].strip() == plan[w].strip(): problems.append(f'{w} is the same as in {r["id"]}')
    if problems: sys.exit('NOT DIFFERENT ENOUGH\n  ' + '\n  '.join(problems))
    print('different enough on paper. Now two looks by eye: next to the last 9 covers (not the same video again?)')
    print('and next to design/channel-style-reference.jpg (still clearly Knitter?)')
    if '--add' in sys.argv and len(before) == len(ledger):
        with open(LEDGER, 'a', encoding='utf-8', newline='') as f: csv.DictWriter(f, plan.keys(), lineterminator='\n').writerow(plan)
        print('added to the ledger')

main()
