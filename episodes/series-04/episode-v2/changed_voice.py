"""One approved take per Series 04 body line. No retries or other episodes."""
import os
from pathlib import Path
import hashlib
import requests

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parents[2] / 'videos' / 'series-04' / 'episode-v2' / 'voice'
import sys
SCRIPT = ROOT.parents[2]/'scripts'/'series-04_emotional-flooding'/'body_v3.tsv'
rows = [l.split('\t') for l in SCRIPT.read_text(encoding='utf-8-sig').splitlines()]
approved= [l.split('\t') for l in SCRIPT.with_name('changes_v3.tsv').read_text(encoding='utf8').splitlines()]
assert approved==[row for row in rows if row[0].startswith('v_')]
assert len(approved)==24 and sum(len(t) for _,t in approved)==1213
if sys.argv[1:] != ['--approved-series04-v3']:
    sys.exit('Requires explicit approved scope')
session = requests.Session()
OUT.mkdir(parents=True, exist_ok=True)
for i,(key,line) in enumerate(rows):
    if not key.startswith('v_'):
        continue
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
    response = session.post('https://api.elevenlabs.io/v1/text-to-speech/9vXHtvwThRIkqqC4GqoK?output_format=mp3_44100_128', headers=headers, json=body,timeout=100,allow_redirects=False)
    if response.status_code!=200 or not response.headers.get('content-type','').startswith('audio/') or len(response.content)<1024:
        raise SystemExit(f'{key} stopped at HTTP {response.status_code}. Check the request before retrying.')
    with target.open('xb') as f:
        f.write(response.content)
    print(key,len(response.content),'bytes',flush=True)
