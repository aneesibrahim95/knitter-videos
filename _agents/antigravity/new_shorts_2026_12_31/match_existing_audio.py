"""Match every Short's clips against its parent episode's exact narration/SRT lines.
Also inspects exact SRT format & raw clip IDs for general-22 and kerala-special.
"""
import csv, re
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]

PARENT_MAP = {
    'short-kerala-special': ('kerala-special', 'scripts/kerala-special_shajir-masks', 'videos/kerala-special/upload/kerala-special_ml.srt'),
    'short-pravasi-01': ('pravasi-01', 'scripts/pravasi-01_empty-daily-call', 'videos/pravasi-01/upload/3_captions_ml.srt'),
    'short-pravasi-02': ('pravasi-02', 'scripts/pravasi-02_crying-alone', 'videos/pravasi-02/upload/3_captions_ml.srt'),
    'short-pravasi-03': ('pravasi-03', 'scripts/pravasi-03_father-stranger', 'videos/pravasi-03/upload/3_captions_ml.srt'),
    'short-pravasi-04': ('pravasi-04', 'scripts/pravasi-04_who-holds-the-money', 'videos/pravasi-04/upload/3_captions_ml.srt'),
    'short-pravasi-05': ('pravasi-05', 'scripts/pravasi-05_coming-home', 'videos/pravasi-05/upload/3_captions_ml.srt'),
    'short-pravasi-06': ('pravasi-06', 'scripts/pravasi-06_online-no-call', 'videos/pravasi-06/upload/3_captions_ml.srt'),
    'short-pravasi-07': ('pravasi-07', 'scripts/pravasi-07_neighbours-eyes', 'videos/pravasi-07/upload/3_captions_ml.srt'),
    'short-kerala-04': ('kerala-04', 'scripts/kerala-04_one-more-year', 'videos/kerala-04/upload/3_captions_ml.srt'),
    'short-general-22': ('general-22', 'scripts/general-22_who-needs-love-more', 'videos/general-22/general-22_ml.srt'),
}

def clean(s):
    return re.sub(r'[.,?!"“”’\'…—–\-:;()\[\]]+', ' ', s).strip()

def parse_srt(path):
    txt = Path(path).read_text(encoding='utf-8-sig')
    blocks = re.split(r'\r?\n\r?\n', txt.strip())
    out = []
    for b in blocks:
        lines = [l.strip() for l in b.splitlines() if l.strip()]
        if len(lines) < 3 or '-->' not in lines[1]: continue
        m = re.match(r'(\d+):(\d+):(\d+),(\d+)\s*-->\s*(\d+):(\d+):(\d+),(\d+)', lines[1])
        if not m: continue
        t = [int(x) for x in m.groups()]
        a = t[0]*3600 + t[1]*60 + t[2] + t[3]/1000
        z = t[4]*3600 + t[5]*60 + t[6] + t[7]/1000
        out.append((a, z, ' '.join(lines[2:])))
    return out

def load_parent_cues(script_dir):
    p = ROOT / script_dir / 'cues.csv'
    if p.exists():
        return [(r['id'], r['display']) for r in csv.DictReader(open(p, encoding='utf-8-sig'))]
    p2 = ROOT / script_dir / 'narration.tsv'
    return [line.rstrip('\n').split('\t', 1) for line in open(p2, encoding='utf-8') if '\t' in line]

import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))
from audit_batch import SLUGS

g22_mp3s = {p.stem for p in (ROOT / 'videos/general-22/voice/raw-final').glob('*.mp3')}
print(f'general-22 raw mp3s: {len(g22_mp3s)}')

exact = good = weak = 0
for slug in SLUGS:
    prefix = next(k for k in PARENT_MAP if slug.startswith(k))
    ep, sdir, srt_rel = PARENT_MAP[prefix]
    srts = parse_srt(ROOT / srt_rel)
    pcues = load_parent_cues(sdir)
    cues = list(csv.DictReader(open(ROOT / 'scripts' / slug / 'cues.csv', encoding='utf-8-sig')))
    print(f'\n=== {slug} ({ep}, {len(srts)} srt blocks) ===')
    for c in cues:
        ct = clean(c['display'])
        best_r, best_src = 0, None
        for pid, pt in pcues:
            r = SequenceMatcher(None, ct, clean(pt)).ratio()
            if ct in clean(pt): r = max(r, 0.90)
            if r > best_r:
                best_r, best_src = r, f'cue:{pid} "{pt}"'
        tag = 'EXACT' if best_r >= 0.95 else 'NEAR ' if best_r >= 0.65 else 'WEAK '
        if best_r >= 0.95: exact += 1
        elif best_r >= 0.65: good += 1
        else: weak += 1
        print(f"  [{tag} {best_r:.2f}] {c['id']:5} | {c['display'][:45]}  ==>  {best_src[:65]}")

print(f'\nSUMMARY: EXACT={exact}, NEAR={good}, WEAK={weak}, TOTAL={exact+good+weak}')
