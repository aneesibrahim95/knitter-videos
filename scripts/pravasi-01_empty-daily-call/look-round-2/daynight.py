import re
night=set()
def r(p,a,b): night.update(f"{p}_{i:02d}" for i in range(a,b+1))
r('h',1,10);r('d',14,15);r('c',1,13);r('t',1,1);r('p',1,12);r('g',20,21);r('g',25,26);r('e',4,6);r('e',8,8)
D=N=dn=nn=0
for l in open('/home/claude/kv/scripts/pravasi-01_empty-daily-call/narration.tsv'):
    if '\t' not in l: continue
    i,t=l.rstrip('\n').split('\t')[:2]
    if i in night: N+=len(t)+12;nn+=1
    else: D+=len(t)+12;dn+=1
print(dn,nn,round(100*D/(D+N)))
