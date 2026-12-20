"""Package existing MP3 files and animation source for offline playback. No render."""
import base64
import json
from pathlib import Path

root = Path(__file__).resolve().parent
dest = root.parents[2] / 'videos' / 'series-04' / 'hook-v1'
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
(dest/'Opening.html').write_text(html,encoding='utf8')
print('Offline opening packed', len(html))

