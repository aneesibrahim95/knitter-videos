"""Bundle the approved takes and SVG source. No network, TTS or local video export."""
from pathlib import Path
import json
import base64
import hashlib
import re

HERE = Path(__file__).resolve().parent
HOME = HERE.parents[2]
MEDIA = HOME/'videos'/'series-04'
OUT = MEDIA/'episode-v2-sound'
OUT.mkdir(exist_ok=True)
library=HOME/'videos'
def embed(path):
    return base64.b64encode(path.read_bytes()).decode('ascii')
samples={k:embed(library/(v+'.mp3')) for k,v in {
    'rain':'general-01/sfx/raw/amb_rain','morning':'general-01/sfx/raw/amb_morning',
    'steps':'general-04/sfx/raw/sfx_steps','cup':'general-02/sfx/out/sfx_teacup',
    'plates':'general-03/sfx/raw/sfx_plates','china':'series-02-redo/sfx/sfx_teacups',
    'heartbeat':'series-01-redo/sfx/sfx_heartbeat'}.items()}
font=embed(library/'series-02/upload/rethumb-2026-12-15/src/noto-sans-malayalam-malayalam-900-normal.woff2')
def rows(path):
    return [line.split('\t') for line in path.read_text(encoding='utf-8-sig').splitlines()]

hook = rows(HERE.parent/'hook-board-v1'/'hook_v1.tsv')
body = rows(HOME/'scripts'/'series-04_emotional-flooding'/'body_v3.tsv')
lines = hook + body
assert len(lines)==len(dict(lines))==94
assert dict(lines)['k_06']==dict(lines)['r_02']
assert len(hook)==14
def duration(data):
    # Original ElevenLabs CBR MPEG-1 mono MP3s with Lavf gapless metadata.
    i=data.index(b'Info',0,500)
    assert int.from_bytes(data[i+4:i+8],'big')==15
    assert int.from_bytes(data[i+12:i+16],'big')==len(data)-i+21
    frames=int.from_bytes(data[i+8:i+12],'big')
    delay,pad=divmod(int.from_bytes(data[i+141:i+144],'big'),4096)
    seconds=(frames*1152-delay-pad)/44100
    assert .4<seconds<20
    return seconds

def timestamp(t):
    s,ms=divmod(round(t*1000),1000)
    return f'{s//3600:02}:{s//60%60:02}:{s%60:02},{ms:03}'

def wrap(text):
    if 'ടെലി മനസ്സിന്റെ' in text:
        return text.replace(' ഒന്ന് നാല് നാല് ഒന്ന് ആറ്','\nഒന്ന് നാല് നാല് ഒന്ന് ആറ്')
    if len(text)<53:
        return text
    spots=[m.start() for m in re.finditer(' ',text)]
    pos=min(spots,key=lambda p:abs(p-len(text)/2)-(6 if text[p-1] in '.,?' else 0))
    return text[:pos]+'\n'+text[pos+1:]

gaps=dict(h_01=2,h_04=1,h_07=2,h_10=2,h_12=1,h_14=1,h_15=1,
          r_14=1.8,r_19=1.5,e_03=1.45,e_08=2.2, h_17=1.8, h_10b=1.65,
          k_06=.25, k_08=.87, v_03=.28,k_11=.3,v_04=.48,v_11=.12,v_10=.25,
          v_18=1.1, v_20=.75,r_02=.28,r_17=.95,v_24=1.18,r_18=.34,r_21=.72,v_26=1.55)
takes,shots,srt=[],[],[]
t=0
for j,(key,text) in enumerate(lines):
    src={'r_02':'k_06','h_10b':'h_10'}.get(key,key)
    folder=MEDIA/('hook-v1' if src.startswith('h_') else 'episode-v2' if src.startswith('v_') else 'episode-v1')/'voice'
    if key=='e_06':
        src='series-02-redo/e_07'
        text=dict(rows(HOME/'scripts/series-02_temperament-neuroticism/redo-2026-12-16/narration.tsv'))['e_07']
        data=(library/'series-02-redo/voice/clips/e_07.mp3').read_bytes()
    else:
        data=(folder/(src+'.mp3')).read_bytes()
        assert (folder/(src+'.requested')).read_text().strip()==hashlib.sha256(text.encode()).hexdigest(),key
    seconds=duration(data)/1.25
    gaps.setdefault(key,1 if text.endswith('?') else .6)
    takes.append([key,text,base64.b64encode(data).decode('ascii')])
    shots.append(dict(id=key,start=t,end=t+seconds,source=src))
    srt.append(f'{j+1}\n{timestamp(t)} --> {timestamp(t+seconds)}\n{wrap(text)}\n')
    t+=seconds+gaps[key]
rig='\n'.join(f.read_text(encoding='utf8') for f in [HERE.parent/'hook-preview-v1'/'acting.js',HERE.parent/'episode-v1'/'letters.js',HERE/'episode.js'])
# Keep the audio beats and reduce the head size on the hook reverses.
rig=rig.replace('2.82,person(true,m)','1.98,person(true,m)').replace("2.82,g('rotate('", "1.66,g('rotate('").replace('432,566,2.8','432,566,1.42')
html=(HERE/'player.html.in').read_text(encoding='utf8')
for marker,payload in [('SAMPLES',json.dumps(samples)),('FONT',font),('RIG',rig),('TAKES',json.dumps(takes,ensure_ascii=False)),('GAPS',json.dumps(gaps))]:
    assert html.count('/*'+marker+'*/')==1
    html=html.replace('/*'+marker+'*/',payload)
(OUT/'Episode.html').write_text(html,encoding='utf8')
(OUT/'Malayalam.srt').write_text('\n'.join(srt),encoding='utf-8-sig')
(OUT/'timing.json').write_text(json.dumps(dict(duration=t,cues=shots),indent=1))
print('Cue count',len(takes),'Duration at 1.25x',timestamp(t))
print([(x['id'],timestamp(x['start'])) for x in shots if x['id'].endswith('_01')])
