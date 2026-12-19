import math,sys

from crlib import cr
from rope import trefoil_open, resample
BG='#ece3d2';A='#c9482a';B='#9e341b'
def build(cx,cy,s,spread):
    k=trefoil_open(cx,cy,s)
    sx=lambda v:cx+(v-400)*s/92; sy=lambda v:cy+(v-372)*s/92
    right=[(sx(516),sy(534)),(sx(526),sy(590)),(sx(565),sy(650)),(sx(640),sy(700)),(sx(760),sy(735)),(sx(900),sy(750))]
    left=[(sx(284),sy(534)),(sx(274),sy(590)),(sx(235),sy(650)),(sx(160),sy(700)),(sx(40),sy(735)),(sx(-100),sy(750))]
    pre=[list(p)+[0.6] for p in cr([tuple(p) for p in [k[30][:2],k[0][:2]]+right[1:]],40)][::-1]
    post=[list(p)+[0.6] for p in cr([tuple(p) for p in [k[-31][:2],k[-1][:2]]+left[1:]],40)]
    # pre currently goes from tail-end to k[8]; drop overlap
    return pre[:-40]+k+post[40:]
def render(P,w):
    P=resample(P,w*0.16)
    segs=[];step=4
    for i in range(0,len(P)-1,step):
        seg=P[i:i+step+1];segs.append((sum(p[2] for p in seg)/len(seg),i,seg))
    segs.sort(key=lambda a:(a[0],a[1]))
    out=[];d=lambda s:'M'+' L'.join('%.1f %.1f'%(p[0],p[1]) for p in s)
    under=[x for x in segs if x[0]<=0.3];over=[x for x in segs if x[0]>0.3]
    def base(i,seg): return [f'<path d="{d(seg)}" stroke="{A}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>']
    def body(i,seg):
        r=[]
        for k in range(len(seg)-1):
            if (i+k)%3: continue
            p,q=seg[k],seg[k+1];tx,ty=q[0]-p[0],q[1]-p[1];n=math.hypot(tx,ty) or 1;tx/=n;ty/=n;nx,ny=-ty,tx
            a=w*0.42;b=w*0.34
            r.append(f'<line x1="{p[0]-nx*a-tx*b:.1f}" y1="{p[1]-ny*a-ty*b:.1f}" x2="{p[0]+nx*a+tx*b:.1f}" y2="{p[1]+ny*a+ty*b:.1f}" stroke="{B}" stroke-width="{w*0.24:.1f}" stroke-linecap="round"/>')
        return r
    for z,i,s in under: out+=base(i,s)
    for z,i,s in under: out+=body(i,s)
    for z,i,s in over:
        if z>0.7: out.append(f'<path d="{d(s)}" stroke="{BG}" stroke-width="{w*1.8}" fill="none" stroke-linecap="round"/>')
    for z,i,s in over: out+=base(i,s)
    for z,i,s in over: out+=body(i,s)
    return '\n'.join(out)
if __name__=='__main__':
    P=build(400,350,88,1)
    open('icon2.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="{BG}"/>{render(P,44)}</svg>')
