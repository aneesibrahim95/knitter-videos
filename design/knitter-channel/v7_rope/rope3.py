import math
from rope2 import build
from rope import resample
BG='#ece3d2';EDGE='#7a2612';A='#c9482a';B='#9b3219';HL='#ea8e66'
def off(seg,k):
    o=[]
    for j in range(len(seg)):
        a=seg[max(j-1,0)];b=seg[min(j+1,len(seg)-1)];tx,ty=b[0]-a[0],b[1]-a[1];n=math.hypot(tx,ty) or 1
        o.append((seg[j][0]-ty/n*k,seg[j][1]+tx/n*k))
    return o
def render(P,w):
    P=resample(P,w*0.16);segs=[];step=4
    for i in range(0,len(P)-1,step):
        seg=P[i:i+step+1];segs.append((sum(p[2] for p in seg)/len(seg),i,seg))
    d=lambda s:'M'+' L'.join('%.1f %.1f'%(p[0],p[1]) for p in s)
    def layer(group,shadow):
        cap="butt" if shadow else "round"
        r=[]
        if shadow:
            for z,i,s in [x for x in segs if x[0]>0.7]:
                if z>0.7: r.append(f'<path d="{d(s)}" stroke="#3a140a" stroke-opacity="0.35" stroke-width="{w*1.55}" fill="none" stroke-linecap="butt" filter="url(#blur)"/>')
                if z>0.7: r.append(f'<path d="{d(s)}" stroke="{BG}" stroke-width="{w*1.22}" fill="none" stroke-linecap="butt"/>')
        for z,i,s in group: r.append(f'<path d="{d(s)}" stroke="{EDGE}" stroke-width="{w}" fill="none" stroke-linecap="{cap}" stroke-linejoin="round"/>')
        for z,i,s in group: r.append(f'<path d="{d(s)}" stroke="{A}" stroke-width="{w*0.84}" fill="none" stroke-linecap="{cap}" stroke-linejoin="round"/>')
        for z,i,seg in group:
            for k in range(len(seg)-1):
                if (i+k)%3: continue
                p,q=seg[k],seg[k+1];tx,ty=q[0]-p[0],q[1]-p[1];n=math.hypot(tx,ty) or 1;tx/=n;ty/=n;nx,ny=-ty,tx
                a=w*0.36;b=w*0.30
                r.append(f'<line x1="{p[0]-nx*a-tx*b:.1f}" y1="{p[1]-ny*a-ty*b:.1f}" x2="{p[0]+nx*a+tx*b:.1f}" y2="{p[1]+ny*a+ty*b:.1f}" stroke="{B}" stroke-width="{w*0.22:.1f}" stroke-linecap="round"/>')
        for z,i,s in group: r.append(f'<path d="M'+' L'.join('%.1f %.1f'%p for p in off(s,-w*0.2))+f'" stroke="{HL}" stroke-opacity="0.55" stroke-width="{w*0.1:.1f}" fill="none" stroke-linecap="butt"/>')
        return r
    def runs(g):
        g=sorted(g,key=lambda a:a[1]);out=[]
        for z,i,sg in g:
            if out and out[-1][3]==i-step: out[-1]=(max(out[-1][0],z),out[-1][1],out[-1][2]+sg[1:],i)
            else: out.append((z,i,list(sg),i))
        return [(z,i,sg) for z,i,sg,_ in out]
    under=runs([x for x in segs if x[0]<=0.3]);over=runs([x for x in segs if x[0]>0.3])
    return '\n'.join(layer(under,False)+layer(over,True))
P=build(400,350,88,1)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><defs><filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="800" height="800" fill="{BG}"/>{render(P,44)}</svg>'''
open('icon3.svg','w').write(svg)
