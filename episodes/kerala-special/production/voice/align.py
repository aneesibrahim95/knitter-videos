import json,re,subprocess,sys
c=sys.argv[1]; P=json.load(open('/home/claude/ks_prompts.json'))[c]
L=[l for l in P.split('\n')[1:] if l.strip()]
raw=f'raw/{c}_take1.mp3'
out=subprocess.check_output(['ffmpeg','-hide_banner','-i',raw,'-af','silencedetect=noise=-38dB:d=0.26','-f','null','-'],stderr=subprocess.STDOUT,text=True)
gaps=[(float(e)-float(d),float(e),float(d)) for e,d in re.findall(r'silence_end:\s*([\d.]+)\s*\|\s*silence_duration:\s*([\d.]+)',out)]
T=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',raw]))
inner=[g for g in gaps if g[0]>0.25 and g[1]<T-0.25]
def sp_before(t): return t-sum(min(g[2],max(0,t-g[0])) for g in gaps if g[0]<t)
sp=sp_before(T)
# sentence ends
text=' '.join(L); tot=len(text)
sents=[]; pos=0; lineend=[]
for li,l in enumerate(L):
    for m in re.finditer(r'[.?!]', l):
        sents.append(((pos+m.end())/tot, li, m.end()==len(l.rstrip())))
    pos+=len(l)+1
sents=[s for s in sents if s[0]<0.999]
G=[(sp_before(g[0])/sp,g) for g in inner]
n,m=len(sents),len(G)
INF=1e9; D=[[INF]*(m+1) for _ in range(n+1)]; B=[[None]*(m+1) for _ in range(n+1)]
for j in range(m+1): D[0][j]=0
for i in range(1,n+1):
    for j in range(1,m+1):
        a=D[i][j-1]; b=D[i-1][j-1]+abs(sents[i-1][0]-G[j-1][0])*100 - G[j-1][1][2]*0.5
        D[i][j],B[i][j]=(a,'skip') if a<b else (b,'take')
i,j=n,m; asg={}
while i>0:
    if B[i][j]=='take': asg[i-1]=G[j-1][1]; i-=1; j-=1
    else: j-=1
res=[]
for k,s in enumerate(sents):
    if s[2]: res.append((L[s[1]][-15:], round(asg[k][0],3), round(asg[k][2],2)))
print(len(sents),'sentences',m,'gaps')
for r in res: print(r)
# per-line rate check + write lines json
ends=[r for r in [(k,s) for k,s in enumerate(sents) if s[2]]]
bounds=[asg[k] for k,s in ends]
starts=[gaps[0][1] if gaps[0][0]<0.08 else 0.0]+[b[1] for b in bounds]
endt=[b[0] for b in bounds]+[T]
out=[]
for i,l in enumerate(L):
    d=sp_before(endt[i])-sp_before(starts[i]); out.append({"id":f"{c}_{i+1:02d}","start":round(starts[i],3),"end":round(endt[i],3)})
    print(out[-1]['id'], len(l), round(d,2), round(len(l)/d,1))
json.dump(out[:-1]+[out[-1]],open(f'lines_{c}_auto.json','w'))
