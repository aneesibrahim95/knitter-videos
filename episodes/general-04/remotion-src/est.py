import json,sys
sys.path.insert(0,'/home/claude/g04work'); from gaps import GAPS
rows=[l.rstrip('\n').split('\t',1) for l in open('/home/claude/g04work/narration.tsv',encoding='utf-8')]
t=0;tm={}
for sid,tx in rows:
    t+=GAPS.get(sid,0.6); d=len(tx)*0.055; tm[sid]={"start":round(t,3),"dur":round(d,3)}; t+=d
tm["end"]=round(t+15,3); json.dump(tm,open('/home/claude/g04/public/timings.json','w'),indent=1); print(tm["end"])
