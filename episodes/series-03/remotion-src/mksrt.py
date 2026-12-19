import json
tm=json.load(open('/home/claude/s03/public/timings.json'))
rows=[l.rstrip('\n').split('\t',1) for l in open('/mnt/project-files/scripts/series-03_rejection-sensitivity/narration.tsv',encoding='utf-8')]
def fmt(s):
    ms=int(round(s*1000)); h=ms//3600000; m=ms//60000%60; sec=ms//1000%60; return f"{h:02d}:{m:02d}:{sec:02d},{ms%1000:03d}"
def chunks(text,maxc=42):
    words=text.split(); lines=[]; cur=''
    for w in words:
        if len(cur)+len(w)+1>maxc and cur: lines.append(cur); cur=w
        else: cur=(cur+' '+w).strip()
    if cur: lines.append(cur)
    return [lines[i:i+2] for i in range(0,len(lines),2)]
out=[];n=1
for sid,text in rows:
    st=tm[sid]['start']; d=tm[sid]['dur']; cs=chunks(text); tot=sum(len(' '.join(c)) for c in cs)
    t=st
    for c in cs:
        dd=d*len(' '.join(c))/tot
        out.append(f"{n}\n{fmt(t)} --> {fmt(t+dd)}\n"+"\n".join(c)+"\n"); n+=1; t+=dd
open('/mnt/project-files/videos/series-03/upload/series-03_ml.srt','w',encoding='utf-8').write("\n".join(out))
print(n-1)
