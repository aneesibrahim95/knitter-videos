"""Package existing MP3 files and animation source for offline playback. No render."""
import base64
import json
from pathlib import Path

root = Path(__file__).resolve().parent
dest = root.parents[2] / 'videos' / 'series-04' / 'hook-v1'
out=dest.parent/'hook-v2'
out.mkdir(exist_ok=True)
media=dest.parents[1]
def encode(path):
    return base64.b64encode(path.read_bytes()).decode('ascii')
samples={'rain':encode(media/'general-01/sfx/raw/amb_rain.mp3'),'steps':encode(media/'general-04/sfx/raw/sfx_steps.mp3')}
rows = (root.parent/'hook-board-v1'/'hook_v1.tsv').read_text(encoding='utf-8-sig').splitlines()
takes = []
for row in rows:
    key, line = row.split('\t')
    data = (dest/'voice'/(key+'.mp3')).read_bytes()
    takes.append([key, line, base64.b64encode(data).decode('ascii')])
assert len(takes)==14
html = (root/'player.template.html').read_text(encoding='utf8')
html = html.replace('/*RIG*/',(root/'acting.js').read_text(encoding='utf8'))
html = html.replace('/*TAKES*/',json.dumps(takes,ensure_ascii=False))
font=media/'series-02/upload/rethumb-2026-12-15/src/noto-sans-malayalam-malayalam-900-normal.woff2'
html=html.replace('/*FONT*/',encode(font)).replace('/*SAMPLES*/',json.dumps(samples))
(out/'Opening.html').write_text(html,encoding='utf8')
print('Offline opening packed', len(html))
