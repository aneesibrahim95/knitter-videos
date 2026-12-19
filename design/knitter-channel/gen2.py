import math, random
random.seed(7)
def catmull(P, n=24):
    out=[]
    for i in range(len(P)-1):
        p0=P[max(i-1,0)];p1=P[i];p2=P[i+1];p3=P[min(i+2,len(P)-1)]
        for k in range(n):
            t=k/n;t2=t*t;t3=t2*t
            out.append(tuple(0.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3) for j in range(3)))
    out.append(P[-1]);return out
def knot_pts(cx,cy,s,tailL,tailR):
    # open trefoil (overhand knot); opening at the bottom lobe
    t0=math.pi  # point (0,3) bottom lobe in screen coords (y down)
    raw=[]
    N=600; d=0.42
    for i in range(N+1):
        t=t0+d+(2*math.pi-2*d)*i/N
        x=math.sin(t)+2*math.sin(2*t); y=-(math.cos(t)-2*math.cos(2*t)); z=-math.sin(3*t)
        raw.append((x*1.08,y*0.95,z))
    ph=[random.uniform(0,6.28) for _ in range(3)]
    pts=[]
    for i,(x,y,z) in enumerate(raw):
        u=i/N
        w=0.025*math.sin(5*math.pi*u+ph[0])+0.02*math.sin(11*math.pi*u+ph[1])
        a=math.radians(0)
        X=x*math.cos(a)-y*math.sin(a); Y=x*math.sin(a)+y*math.cos(a)
        pts.append((cx+s*(X+w),cy+s*(Y+w*0.6),z))
    head=[(cx+s*p[0],cy+s*p[1],0) for p in tailL]+[pts[0]]
    tail=[pts[-1]]+[(cx+s*p[0],cy+s*p[1],0) for p in tailR]
    return catmull(head,30)[:-1]+pts+catmull(tail,30)[1:]
def yarn(pts,w,col,dark,bg):
    # segments with z ordering; gap in paper colour at crossings
    segs=[];step=5
    for i in range(0,len(pts)-1,step):
        seg=pts[i:i+step+1];segs.append((sum(p[2] for p in seg)/len(seg),seg))
    segs.sort(key=lambda a:a[0])
    o=[]
    under=[x for x in segs if x[0]<=0.25]; over=[x for x in segs if x[0]>0.25]
    def P(seg): return 'M'+' L'.join('%.1f %.1f'%(p[0],p[1]) for p in seg)
    def body(seg):
        r=[f'<path d="{P(seg)}" stroke="{col}" stroke-width="{w:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>']
        for k in range(len(seg)-1):
            (x1,y1,_),(x2,y2,_)=seg[k],seg[k+1]
            L=math.hypot(x2-x1,y2-y1) or 1
            tx,ty=(x2-x1)/L,(y2-y1)/L; nx,ny=-ty,tx; a=w*0.42
            r.append(f'<line x1="{x1-nx*a-tx*a*0.7:.1f}" y1="{y1-ny*a-ty*a*0.7:.1f}" x2="{x1+nx*a+tx*a*0.7:.1f}" y2="{y1+ny*a+ty*a*0.7:.1f}" stroke="{dark}" stroke-width="{w*0.11:.1f}" stroke-linecap="round" opacity="0.55"/>')
        return r
    for z,seg in under: o+=body(seg)
    for z,seg in over:
        if z>0.6: o.append(f'<path d="{P(seg)}" stroke="{bg}" stroke-width="{w*1.9:.1f}" fill="none" stroke-linecap="butt"/>')
    for z,seg in over: o+=body(seg)
    return '\n'.join(o)
def dens(pts,spacing):
    # resample to equal spacing
    out=[pts[0]];acc=0
    for i in range(1,len(pts)):
        a=out[-1];b=pts[i];L=math.hypot(b[0]-a[0],b[1]-a[1])
        while L>=spacing:
            f=spacing/L;a=(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);out.append(a);L=math.hypot(b[0]-a[0],b[1]-a[1])
    return out
BG='#ece3d2';INK='#1f1a16';YARN='#d4502a';YDARK='#7e2a12'
PAPER='''<filter id="p"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.2  0 0 0 0.10 0"/></filter>
<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter>'''
CSS='<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Malayalam:wght@600&family=Bricolage+Grotesque:opsz,wght@96,700&display=swap" rel="stylesheet"><style>html,body{margin:0}</style>'
# icon
pts=dens(knot_pts(400,330,98,[(-4.8,3.9),(-3.0,3.4),(-1.6,2.7)],[(1.6,2.8),(3.0,3.5),(4.8,4.1)]),12)
icon=f'''<!DOCTYPE html><html><head>{CSS}</head><body><svg width="800" height="800" xmlns="http://www.w3.org/2000/svg"><defs>{PAPER}</defs>
<rect width="800" height="800" fill="{BG}"/><g filter="url(#rough)">{yarn(pts,40,YARN,YDARK,BG)}</g>
<rect width="800" height="800" filter="url(#p)"/></svg></body></html>'''
open('icon.html','w').write(icon)
# banner: thread enters from left edge, knot in safe area, tail trails right under the name
bp=dens(knot_pts(760,700,46,[(-18,2.4),(-15,1.8),(-10,3.6),(-5.5,2.2),(-2.6,2.6),(-1.4,2.6)],[(1.6,2.7),(4,3.4),(9,3.0),(18,3.25),(26,3.1)]),8)
banner=f'''<!DOCTYPE html><html><head>{CSS}</head><body><svg width="2560" height="1440" xmlns="http://www.w3.org/2000/svg"><defs>{PAPER}</defs>
<rect width="2560" height="1440" fill="{BG}"/><g filter="url(#rough)">{yarn(bp,22,YARN,YDARK,BG)}</g>
<text x="1000" y="720" font-family="Bricolage Grotesque" font-weight="700" font-size="190" letter-spacing="-6" fill="{INK}">knitter</text>
<text x="1006" y="808" font-family="Noto Sans Malayalam" font-weight="600" font-size="54" fill="{INK}" fill-opacity="0.85">മനുഷ്യ മനസ്സ്, ശാസ്ത്രത്തിലൂടെ</text>
<rect width="2560" height="1440" filter="url(#p)"/></svg></body></html>'''
open('banner.html','w').write(banner)
