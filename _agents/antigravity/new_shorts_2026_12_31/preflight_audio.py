import csv, re, subprocess, sys
from pathlib import Path

# 1. Fix short-kerala-special_wedding-question s_05a..d -> single s_05 matching s_05.mp3
sdir = Path('scripts/short-kerala-special_wedding-question')
rows = list(csv.DictReader(open(sdir / 'cues.csv', encoding='utf-8-sig')))
s05_parts = [r for r in rows if r['id'].startswith('s_05')]
if len(s05_parts) > 1:
    merged, done05 = [], False
    for r in rows:
        if r['id'].startswith('s_05'):
            if not done05:
                nr = dict(r)
                nr['id'] = 's_05'
                nr['display'] = ' '.join(p['display'] for p in s05_parts)
                nr['spoken'] = ' '.join(p['spoken'] for p in s05_parts)
                nr['pause_after_s'] = s05_parts[-1]['pause_after_s']
                merged.append(nr)
                done05 = True
        else:
            merged.append(r)
    with open(sdir / 'cues.csv', 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, rows[0].keys())
        w.writeheader()
        w.writerows(merged)
    ep = Path('episodes/short-kerala-special_wedding-question')
    sc_p = ep / 'art/scenes.js'
    sc = sc_p.read_text(encoding='utf-8')
    m = re.search(r'const SHOTS = \[(.*?)\];', sc, re.S)
    seen, keep = set(), []
    for l in [x for x in m.group(1).splitlines() if x.strip()]:
        cid = re.search(r"'([^']+)'", l).group(1)
        if cid.startswith('s_05'):
            if 's_05' in seen: continue
            l = re.sub(r"'s_05[a-z]'", "'s_05'", l)
            seen.add('s_05')
        keep.append(l)
    sc_p.write_text(sc[:m.start()] + 'const SHOTS = [\n' + '\n'.join(keep) + '\n];' + sc[m.end():], encoding='utf-8')
    print('FIXED wedding-question cues:', [r['id'] for r in merged])

# 2. Full 30-Short MP3 + duration audit
sys.path.insert(0, '_agents/antigravity/new_shorts_2026_12_31')
from audit_batch import SLUGS
bad, durs = 0, []
for s in SLUGS:
    cues = list(csv.DictReader(open(f'scripts/{s}/cues.csv', encoding='utf-8-sig')))
    vdir = Path(f'videos/{s}/voice/raw-final')
    tot = 0.0
    for r in cues:
        mp3 = vdir / f"{r['id']}.mp3"
        if not mp3.exists() or mp3.stat().st_size < 1500:
            print('MISSING/TINY:', s, r['id'])
            bad += 1
            continue
        d = float(subprocess.check_output(
            ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp3)],
            text=True
        ).strip())
        tot += d + float(r['pause_after_s'])
    tot += 1.8
    durs.append((s, round(tot, 1), len(cues)))

print(f'\nPRE-FLIGHT AUDIT: 30 Shorts, BAD={bad}')
print('DURATION RANGE:', min(x[1] for x in durs), 's  to ', max(x[1] for x in durs), 's')
for s, d, n in durs:
    print(f'  {s:40} clips={n:2d}  total~{d:4.1f}s')
raise SystemExit(1 if bad else 0)
