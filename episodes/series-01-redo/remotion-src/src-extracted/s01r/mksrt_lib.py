import json,sys
def run(tmf,tsv,out):
    tm=json.load(open(tmf))
    rows=[l.rstrip('\n').split('\t',1) for l in open(tsv,encoding='utf-8') if '\t' in l]
    def fmt(s):
        ms=int(round(s*1000)); h=ms//3600000; m=ms//60000%60; sec=ms//1000%60; return f"{h:02d}:{m:02d}:{sec:02d},{ms%1000:03d}"
    def chunks(text,maxc=42):
        words=text.split(); lines=[]; cur=''
        for w in words:
            if len(cur)+len(w)+1>maxc and cur: lines.append(cur); cur=w
            else: cur=(cur+' '+w).strip()
        if cur: lines.append(cur)
        return [lines[i:i+2] for i in range(0,len(lines),2)]
    o=[];n=1
    for sid,text in rows:
        st=tm[sid]['start']; d=tm[sid]['dur']; cs=chunks(text.strip()); tot=sum(len(' '.join(c)) for c in cs); t=st
        for c in cs:
            dd=d*len(' '.join(c))/tot; o.append(f"{n}\n{fmt(t)} --> {fmt(t+dd)}\n"+"\n".join(c)+"\n"); n+=1; t+=dd
    open(out,'w',encoding='utf-8').write("\n".join(o)); print(out,n-1)
run(*sys.argv[1:])
