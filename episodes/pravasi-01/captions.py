"""Malayalam SRT from the narration and its timings.

    python episodes/pravasi-01/captions.py <timings.json> <out.srt> [script folder]
"""
import csv, json, re, sys
from pathlib import Path

q = json.loads(Path(sys.argv[1]).read_text())
SCRIPT = sys.argv[3] if len(sys.argv) > 3 else 'pravasi-01_empty-daily-call'
src = Path(__file__).resolve().parents[2] / 'scripts' / SCRIPT / 'tts.tsv'
text = {r[0]: re.sub(r'\[[^\]]*\]\s*', '', r[1]).strip() for r in csv.reader(open(src, encoding='utf-8-sig'), delimiter='\t') if r}
MAX = 48

def parts(s):
    """Split a long line into captions of similar length, at spaces, preferring commas."""
    n = -(-len(s) // MAX)
    if n < 2: return [s]
    words, out = s.split(), []
    while n > 1:
        goal = len(' '.join(words)) / n
        k = min(range(1, len(words)), key=lambda i: abs(len(' '.join(words[:i])) - goal) - (8 if words[i - 1][-1] in ',?.' else 0))
        out.append(' '.join(words[:k])); words = words[k:]; n -= 1
    return out + [' '.join(words)]

stamp = lambda t: f'{int(t // 3600):02}:{int(t // 60) % 60:02}:{int(t) % 60:02},{int(round(t % 1 * 1000)) % 1000:03}'
ids, items = list(q), []
for i, k in enumerate(ids):
    a, b = q[k]; ps = parts(text[k]); size = sum(map(len, ps)); t = a
    for p in ps:
        d = (b - a) * len(p) / size; items.append([t, t + d, p]); t += d
    items[-1][1] = min(b + .35, q[ids[i + 1]][0] - .04 if i + 1 < len(ids) else b + .25)
Path(sys.argv[2]).write_text('\n'.join(f'{n}\n{stamp(a)} --> {stamp(b)}\n{p}\n' for n, (a, b, p) in enumerate(items, 1)), encoding='utf-8')
print(len(items), 'captions; longest', max(len(p) for *_, p in items), 'chars; shortest', round(min(b - a for a, b, _ in items), 2), 's')
