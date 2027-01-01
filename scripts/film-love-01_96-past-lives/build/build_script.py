"""Edit script.tsv, then run this. It writes the voice files (see tools/voice-cues/build_cues.py),
script.md (with ids and tones) and read-aloud.md (the version Anees reads)."""
import sys
from pathlib import Path
D = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(D.parents[1] / 'tools/voice-cues'))
from build_cues import build
rows, clips = build(D)
S = [('h', '1. Hook: the lie in the car'), ('a', '2. The empty seat'), ('b', '3. "Was that you?"'), ('c', '4. Why hide it?'), ('d', '5. "Even now"'),
     ('e', '6. The house the film never shows'), ('p', '7. Nora tells Arthur'), ('q', '8. Our answer'), ('k', '9. Smitha turns the phone over'), ('g', '10. Three things'), ('z', '11. Ending')]
def bold(r):
    t, at = r['text'], 0
    for w in r['stress'].split('/'):
        if w == '-': continue
        i = t.index(w, at); t = t[:i] + f'**{w}**' + t[i + len(w):]; at = i + len(w) + 4
    return t
def sound(r):
    tone = '' if r['tone'] == '-' else ', then '.join('normal' if x == '-' else x.replace('+', ' and ') for x in r['tone'].split('/')).capitalize() + '.'
    return (tone + ' ' + r['cue']).strip()
chars = sum(len(c['spoken']) for c in clips)
# Video 4: 101 clips, 7:31 of narration including pauses.
v4 = sum(len(l.rstrip('\n').split('\t')[1]) for l in open(D.parent / 'pravasi-04_who-holds-the-money/narration.tsv', encoding='utf-8'))
minutes = 7.52 * chars / v4
intro = (D / 'intro.md').read_text(encoding='utf-8').replace('LENGTH', f'{round(minutes * 2) / 2:g}')
claims = (D / 'claims.md').read_text(encoding='utf-8')
def doc(head, line):
    return intro + ''.join(f'\n## {t}\n\n{head}\n' + ''.join(line(r) for r in rows if r['id'].startswith(k + '_')) for k, t in S) + '\n' + claims
(D / 'script.md').write_text(doc('| ID | Who | Tone | Line | Cue |\n|---|---|---|---|---|', lambda r: f"| {r['id']} | {r['who']} | {r['tone']} | {bold(r)} | {r['cue']} |\n"), encoding='utf-8')
(D / 'read-aloud.md').write_text(doc('| No. | Who | Line | How it should sound |\n|-----|-------|-----------------------------|-----------------|', lambda r: f"| {r['id']} | {r['who']} | {bold(r)} | {sound(r)} |\n"), encoding='utf-8')
print(f'{chars} spoken characters, about {minutes:.1f} min, about {chars / 2:.0f} credits without tone tags')
