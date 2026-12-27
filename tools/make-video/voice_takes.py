"""Record the narration of one approved script with ElevenLabs, one take per clip in cues.csv. THIS SPENDS ANEES'S CREDITS.

    python tools/make-video/voice_takes.py <script folder> <takes dir>                     shows the cost, records nothing
    python tools/make-video/voice_takes.py <script folder> <takes dir> --max-credits 4100  records, and never goes over 4,100
    python tools/make-video/voice_takes.py ... --max-credits 60 --only g_03,g_04           records only these clips, replacing old takes

Use --max-credits only after Anees has read the script aloud, said yes to that exact text and said yes to that number.
Clips that already have a take are skipped, so it can be started again after a stop. A failed call is never repeated by itself,
because ElevenLabs may have charged for it. The key is read from ELEVENLABS_API_KEY and never printed.
"""
import argparse, csv, json, os, sys, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
API, VOICE = 'https://api.elevenlabs.io/v1', '9vXHtvwThRIkqqC4GqoK'  # Amal Suresh - Calm

def key():
    if os.environ.get('ELEVENLABS_API_KEY'): return os.environ['ELEVENLABS_API_KEY']
    try:  # the app may have started before the variable was set
        import winreg
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, 'Environment') as h: return winreg.QueryValueEx(h, 'ELEVENLABS_API_KEY')[0]
    except (ImportError, OSError):
        sys.exit('ELEVENLABS_API_KEY is not set')

def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None,
                                 headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=180) as r: return r.read()
    except urllib.error.HTTPError as e:
        sys.exit(f'stopped, HTTP {e.code}: {e.read()[:300].decode(errors="replace")}')

def used():
    s = json.loads(call('/user/subscription')); return s['character_count'], s['character_limit']

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('script'); ap.add_argument('takes', type=Path)
ap.add_argument('--max-credits', type=int); ap.add_argument('--only', default='')
o = ap.parse_args()
only = set(filter(None, o.only.split(',')))
clips = [(r['id'], r['spoken']) for r in csv.DictReader(open(ROOT / 'scripts' / o.script / 'cues.csv', encoding='utf-8-sig'))]
if only - {c for c, _ in clips}: sys.exit(f'not in cues.csv: {", ".join(only - {c for c, _ in clips})}')
todo = [(c, t) for c, t in clips if (c in only if only else not (o.takes / f'{c}.mp3').exists())]
chars = sum(len(t) for _, t in todo)
print(f'{len(todo)} of {len(clips)} clips to record, {chars} characters. Expect about {chars / 2:.0f} credits; it can be up to {chars}.')
if not o.max_credits: sys.exit('Nothing recorded. Ask Anees for a yes to this text and this cost, then add --max-credits.')

KEY = key(); o.takes.mkdir(parents=True, exist_ok=True)
start, limit = used()
print(f'{limit - start} credits left on the account')
for n, (cid, text) in enumerate(todo, 1):
    spent = used()[0] - start
    if spent + len(text) > o.max_credits: sys.exit(f'stopped before {cid}: {spent} credits spent, and the next clip could pass {o.max_credits}')
    audio = call(f'/text-to-speech/{VOICE}?output_format=mp3_44100_128', {'text': text, 'model_id': 'eleven_v4', 'language_code': 'ml'})
    (o.takes / f'{cid}.mp3').write_bytes(audio)
    print(f'{n}/{len(todo)} {cid}')
print(f'done, {used()[0] - start} credits spent')
