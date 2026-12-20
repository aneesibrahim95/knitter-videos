"""One approved take per Series 04 body line. No retries or other episodes."""
import os
from pathlib import Path
import hashlib
import requests

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parents[2] / 'videos' / 'series-04' / 'episode-v1' / 'voice'
import sys
SCRIPT = ROOT.parents[2]/'scripts'/'series-04_emotional-flooding'/'narration_v2.tsv'
rows = [l.split('\t') for l in SCRIPT.read_text(encoding='utf-8-sig').splitlines() if not l.startswith('h_')]
assert [i for i,t in rows]==[f'{k}_{n:02}' for k,count in zip('ktfbpre',[12,14,16,18,9,23,8]) for n in range(1,count+1)]
assert sum(len(t) for _,t in rows)==6152 and dict(rows)['k_06']==dict(rows)['r_02']
if sys.argv[1:] != ['--approved-series04-v2']:
    sys.exit('Requires explicit approved scope')
session = requests.Session()
OUT.mkdir(parents=True, exist_ok=True)
for i,(key,line) in enumerate(rows):
    if key=='r_02':
        continue  # replay k_06 in the player
    target = OUT / (key+'.mp3')
    if target.exists():
        print(key, 'already present')
        continue
    lock = target.with_suffix('.requested')
    if lock.exists():
        raise SystemExit(key+' previously requested. Check history before retrying.')
    body = dict(text=line, model_id='eleven_v4', language_code='ml')
    if i and rows[i-1][0][0]==key[0]:
        body['previous_text'] = rows[i-1][1]
    if i+1 < len(rows) and rows[i+1][0][0]==key[0]:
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



