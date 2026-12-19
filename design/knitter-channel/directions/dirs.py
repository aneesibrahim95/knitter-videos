import math,sys
sys.path.insert(0,'/root/brand2')
RUST='#c8462a';INK='#1d1916';PAPER='#ece3d2';TEAL='#1f6f6a'
def tref(cx,cy,s,N=900,rot=0):
    P=[]
    for i in range(N+1):
        t=2*math.pi*i/N
        x=math.sin(t)+2*math.sin(2*t); y=-(math.cos(t)-2*math.cos(2*t)); z=-math.sin(3*t)
        a=math.radians(rot);X=x*math.cos(a)-y*math.sin(a);Y=x*math.sin(a)+y*math.cos(a)
        P.append((cx+s*X,cy+s*Y,z))
    return P
def mono(P,w,col,bg):
    step=6;segs=[(sum(p[2] for p in P[i:i+step+1])/(len(P[i:i+step+1])),P[i:i+step+1]) for i in range(0,len(P)-1,step)]
    o=[];d=lambda s:'M'+' L'.join('%.1f %.1f'%(p[0],p[1]) for p in s)
    for z,s in segs:
        if z<=0.25:o.append(f'<path d="{d(s)}" stroke="{col}" stroke-width="{w}" fill="none" stroke-linecap="round"/>')
    for z,s in segs:
        if z>0.7:o.append(f'<path d="{d(s)}" stroke="{bg}" stroke-width="{w*2.0}" fill="none" stroke-linecap="round"/>')
    for z,s in segs:
        if z>0.25:o.append(f'<path d="{d(s)}" stroke="{col}" stroke-width="{w}" fill="none" stroke-linecap="round"/>')
    return ''.join(o)
def stitch(x,y,w,h,col,lw):
    # one knit stitch = a V made of two leaning loops
    l=f'M{x:.1f} {y:.1f} C{x+w*0.05:.1f} {y+h*0.55:.1f} {x+w*0.35:.1f} {y+h*0.95:.1f} {x+w*0.5:.1f} {y+h:.1f}'
    r=f'M{x+w:.1f} {y:.1f} C{x+w*0.95:.1f} {y+h*0.55:.1f} {x+w*0.65:.1f} {y+h*0.95:.1f} {x+w*0.5:.1f} {y+h:.1f}'
    return f'<path d="{l}" stroke="{col}" stroke-width="{lw}" fill="none" stroke-linecap="round"/><path d="{r}" stroke="{col}" stroke-width="{lw}" fill="none" stroke-linecap="round"/>'
def A():  # bold flat monoline knot, paper on rust
    return f'<rect width="800" height="800" fill="{RUST}"/>'+mono(tref(400,410,98),58,PAPER,RUST)
def B():  # stockinette knit stitches as leaf pairs; one stitch rust
    o=[f'<rect width="800" height="800" fill="{PAPER}"/>']
    W=170;H=150
    for r in range(-1,7):
        for c in range(-1,6):
            cx=c*W+ (85 if False else 0)+60; cy=r*H+25
            col=RUST if (r==2 and c==2) else INK
            for sgn in (-1,1):
                o.append(f'<ellipse cx="{cx+sgn*W*0.24:.1f}" cy="{cy:.1f}" rx="{W*0.21:.1f}" ry="{H*0.62:.1f}" transform="rotate({sgn*28} {cx+sgn*W*0.24:.1f} {cy:.1f})" fill="{col}" stroke="{PAPER}" stroke-width="10"/>')
    return ''.join(o)
def C():  # lowercase k drawn as one thread with a loop
    p='M300 150 L300 650 M300 470 C380 420 470 340 520 250 C560 180 480 150 450 220 C420 290 470 380 520 450 L560 650'
    return f'<rect width="800" height="800" fill="{INK}"/><path d="{p}" stroke="{PAPER}" stroke-width="62" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="560" cy="650" r="0"/>'
def D():  # flat teal knot with rust thread end, on paper
    return f'<rect width="800" height="800" fill="{PAPER}"/>'+mono(tref(400,400,95),50,INK,PAPER)+f'<circle cx="400" cy="400" r="0"/>'
def svg(body):return f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">{body}</svg>'
for n,f in zip('ABCD',[A,B,C,D]):open(f'{n}.svg','w').write(svg(f()))
