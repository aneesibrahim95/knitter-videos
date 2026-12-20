"""One approved take per Series 04 opening line. No retries or other episodes."""
import os
from pathlib import Path
import hashlib
import requests

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parents[2] / 'videos' / 'series-04' / 'hook-v1' / 'voice'
SCRIPT = ROOT.parent / 'hook-board-v1' / 'hook_v1.tsv'
rows = [line.split('\t') for line in SCRIPT.read_text(encoding='utf-8-sig').splitlines()]
if [row[0] for row in rows] != [f'h_{i:02}' for i in (1,2,3,4,5,6,7,10,11,12,13,14,15,17)]:
    raise SystemExit('Hook IDs do not match')
OUT.mkdir(parents=True, exist_ok=True)
for i,(key,line) in enumerate(rows):
    target = OUT / (key+'.mp3')
    if target.exists():
        print(key, 'already present')
        continue
    lock = target.with_suffix('.requested')
    if lock.exists():
        raise SystemExit(key+' previously requested. Check history before retrying.')
    body = dict(text=line, model_id='eleven_v4', language_code='ml')
    if i:
        body['previous_text'] = rows[i-1][1]
    if i+1 < len(rows):
        body['next_text'] = rows[i+1][1]
    headers = {'xi-api-key':os.environ['ELEVENLABS_API_KEY']}
    with lock.open('x') as f:
        f.write(hashlib.sha256(line.encode()).hexdigest())
    response = requests.post('https://api.elevenlabs.io/v1/text-to-speech/9vXHtvwThRIkqqC4GqoK?output_format=mp3_44100_128', headers=headers, json=body,timeout=100,allow_redirects=False)
    if response.status_code!=200 or not response.headers.get('content-type','').startswith('audio/') or len(response.content)<1024:
        raise SystemExit(f'{key} stopped at HTTP {response.status_code}. Check the request before retrying.')
    with target.open('xb') as f:
        f.write(response.content)
    print(key,len(response.content),'bytes',flush=True)

