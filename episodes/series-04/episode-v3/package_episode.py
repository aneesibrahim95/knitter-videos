"""Bundle the approved takes and SVG source. No network, TTS or local video export."""
from pathlib import Path
import json
import base64
import hashlib
import re

HERE = Path(__file__).resolve().parent
HOME = HERE.parents[2]
MEDIA = HOME/'videos'/'series-04'
OUT = MEDIA/'episode-v3'
def rows(path):
    return [line.split('\t') for line in path.read_text(encoding='utf-8-sig').splitlines()]

hook = rows(HERE.parent/'hook-board-v1'/'hook_v1.tsv')
body = rows(HOME/'scripts'/'series-04_emotional-flooding'/'body_v4.tsv')
lines = hook + body
assert len(lines)==len(dict(lines))==90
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
    if len(text)<53:
        return text
    spots=[m.start() for m in re.finditer(' ',text)]
    pos=min(spots,key=lambda p:abs(p-len(text)/2)-(6 if text[p-1] in '.,?' else 0))
    return text[:pos]+'\n'+text[pos+1:]

gaps=dict(h_01=2,h_04=1,h_07=2,h_10=2,h_12=1,h_14=1,h_15=1,
          r_14=1.8,r_19=1.5,e_03=1.45,w_25=2.2, h_17=1.8, h_10b=1.65,
          k_06=.25, k_08=.87, v_03=.28,k_11=.3,v_04=.48,v_11=.12,w_30=.22,
          v_18=1.1, w_17=.65,w_27=.28,w_18=.34,w_19=.81,w_22=.28,w_23=1.05,r_02=.28,r_17=.95,v_24=1.18,r_18=.34,r_21=.72,v_26=1.55)
takes,shots,srt=[],[],[]
t=0
for j,(key,text) in enumerate(lines):
    src={'r_02':'k_06','h_10b':'h_10'}.get(key,key)
    folder=MEDIA/('hook-v1' if src.startswith('h_') else 'episode-v3' if src.startswith('w_') else 'episode-v2' if src.startswith('v_') else 'episode-v1')/'voice'
    data=(folder/(src+'.mp3')).read_bytes()
    assert (folder/(src+'.requested')).read_text().strip()==hashlib.sha256(text.encode()).hexdigest(),key
    seconds=duration(data)/1.25
    gaps.setdefault(key,1 if text.endswith('?') else .6)
    takes.append([key,text,base64.b64encode(data).decode('ascii')])
    shots.append(dict(id=key,start=t,end=t+seconds,source=src))
    srt.append(f'{j+1}\n{timestamp(t)} --> {timestamp(t+seconds)}\n{wrap(text)}\n')
    t+=seconds+gaps[key]
rig='\n'.join(f.read_text(encoding='utf8') for f in [HERE.parent/'hook-preview-v1'/'acting.js',HERE.parent/'episode-v1'/'letters.js',HERE/'episode.js'])
html=(HERE/'player.html.in').read_text(encoding='utf8')
for marker,payload in [('RIG',rig),('TAKES',json.dumps(takes,ensure_ascii=False)),('GAPS',json.dumps(gaps))]:
    assert html.count('/*'+marker+'*/')==1
    html=html.replace('/*'+marker+'*/',payload)
(OUT/'Episode.html').write_text(html,encoding='utf8')
(OUT/'Malayalam.srt').write_text('\n'.join(srt),encoding='utf-8-sig')
(OUT/'timing.json').write_text(json.dumps(dict(duration=t,cues=shots),indent=1))
print('Cue count',len(takes),'Duration at 1.25x',timestamp(t))
print([(x['id'],timestamp(x['start'])) for x in shots if x['id'] in ('h_01','k_01','v_04','w_05','w_09','r_01','r_16','w_24')])
