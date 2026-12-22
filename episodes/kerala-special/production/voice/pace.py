"""Kerala chapter method: speed speech only (1.10x), rebuild pauses as contrast holds, map real line times.
usage: pace.py raw.mp3 lines.json out_prefix   (lines.json = [{"id","start","end","hold"?}], raw-take seconds)
"""
import array, json, math, re, subprocess, sys, wave
HZ=48000; SPEED=1.10
def pcm(p): return array.array('h', subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ar',str(HZ),'-ac','1','-f','s16le','-']))
def atempo(b):
    if len(b)<int(HZ*0.08): return b
    return array.array('h', subprocess.check_output(['ffmpeg','-v','error','-f','s16le','-ar',str(HZ),'-ac','1','-i','pipe:0','-af',f'atempo={SPEED}','-ar',str(HZ),'-ac','1','-f','s16le','-'],input=b.tobytes()))
def fade(b,ms=10):
    n=min(len(b)//2,int(HZ*ms/1000))
    for i in range(n):
        w=0.5*(1-math.cos(math.pi*i/n)); b[i]=int(b[i]*w); b[-1-i]=int(b[-1-i]*w)
    return b
raw, lines, pre = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]
out=subprocess.check_output(['ffmpeg','-hide_banner','-i',raw,'-af','silencedetect=noise=-38dB:d=0.26','-f','null','-'],stderr=subprocess.STDOUT,text=True)
gaps=[(float(e)-float(d),float(e),float(d)) for e,d in re.findall(r'silence_end:\s*([\d.]+)\s*\|\s*silence_duration:\s*([\d.]+)',out)]
P=pcm(raw); T=len(P)/HZ
inner=[g for g in gaps if g[0]>0.25 and g[1]<T-0.25]
ends=[l['end'] for l in lines[:-1]]
used=set()
def hold_for(gs,ge):
    for i,l in enumerate(lines[:-1]):
        if i not in used and gs-0.25<=l['end']<=ge+0.1: used.add(i); return l.get('hold',0.78),i
    return None,None
res=array.array('h'); segs=[]; log=[]; bounds={}; starts={0:None}
lead=gaps[0][1] if gaps and gaps[0][0]<0.08 else 0.0
cur=max(0.0,lead-0.03)
for gs,ge,gd in inner:
    a,b=cur,min(T,gs+0.03); o0=len(res)/HZ
    s=fade(atempo(array.array('h',P[int(a*HZ):int(b*HZ)]))); res.extend(s); segs.append((a,b,o0,len(res)/HZ))
    h,li=hold_for(gs,ge)
    if li is None: h=max(0.40,min(0.55,gd*0.95))
    else: bounds[li]=len(res)/HZ
    res.extend([0]*int(h*HZ)); log.append((round(gs,2),round(gd,2),'inner' if li is None else lines[li]['id'],round(h,2)))
    if li is not None: starts[li+1]=len(res)/HZ
    cur=max(cur,ge-0.03)
tail=gaps[-1][0] if gaps and gaps[-1][1]>T-0.08 else T
a,b=cur,min(T,tail+0.06); o0=len(res)/HZ
res.extend(fade(atempo(array.array('h',P[int(a*HZ):int(b*HZ)])))); segs.append((a,b,o0,len(res)/HZ))
def m(t):
    for a,b,o0,o1 in segs:
        if t<=b: return o0+max(0,t-a)/SPEED if t>=a else o0
    return segs[-1][3]
with wave.open(pre+'.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(HZ);w.writeframes(res.tobytes())
starts[0]=segs[0][2]; bounds[len(lines)-1]=segs[-1][3]
assert len(bounds)==len(lines) and len(starts)==len(lines), ('missing boundary',bounds,starts)
tl=[{'id':l['id'],'start':round(starts[i],3),'end':round(bounds[i],3)} for i,l in enumerate(lines)]
json.dump({'duration':round(len(res)/HZ,3),'raw_duration':round(T,3),'lines':tl,'pauses':log},open(pre+'_timings.json','w'),ensure_ascii=False,indent=1)
print(json.dumps(tl,ensure_ascii=False)); print('dur',len(res)/HZ); [print(x) for x in log]
