import math
BG='#ece3d2';A='#c9482a';B='#a83a20';HI='#e07a55'
def trefoil_open(cx,cy,s,gap=0.55,N=1400):
    pts=[]
    t0=math.pi  # bottom lobe after y flip
    for i in range(N+1):
        t=t0+gap+(2*math.pi-2*gap)*i/N
        x=math.sin(t)+2*math.sin(2*t); y=-(math.cos(t)-2*math.cos(2*t)); z=-math.sin(3*t)
        pts.append([cx+s*x,cy+s*y,z])
    return pts
def extend(pts,s,L1,L2):
    # extend both ends along tangent with gentle outward curve
    def tail(p,q,L,bend):
        dx,dy=p[0]-q[0],p[1]-q[1];n=math.hypot(dx,dy);dx/=n;dy/=n
        out=[];x,y=p[0],p[1];ang=math.atan2(dy,dx)
        for k in range(1,int(L)):
            ang+=bend; x+=math.cos(ang)*1.0; y+=math.sin(ang)*1.0; out.append([x,y,0.0])
        return out
    h=tail(pts[0],pts[3],L1,0.0012);t=tail(pts[-1],pts[-4],L2,-0.0012)
    return h[::-1]+pts+t
def resample(P,sp):
    out=[P[0]]
    for b in P[1:]:
        a=out[-1];L=math.hypot(b[0]-a[0],b[1]-a[1])
        while L>=sp:
            f=sp/L;a=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];out.append(a);L=math.hypot(b[0]-a[0],b[1]-a[1])
    return out
def rope(P,w,slant=0.55):
    sp=w*0.30;P=resample(P,sp);items=[]
    for i in range(len(P)-1):
        p,q=P[i],P[i+1];tx,ty=q[0]-p[0],q[1]-p[1];n=math.hypot(tx,ty);tx/=n;ty/=n;nx,ny=-ty,tx
        h=w/2;sl=w*slant
        def edge(c):return [(c[0]+nx*h+tx*sl/2,c[1]+ny*h+ty*sl/2),(c[0]-nx*h-tx*sl/2,c[1]-ny*h-ty*sl/2)]
        e1=edge(p);e2=edge(q)
        poly=[e1[0],e2[0],e2[1],e1[1]]
        z=(p[2]+q[2])/2;items.append((z,i,poly,(nx,ny,tx,ty,p,q)))
    items.sort(key=lambda a:(a[0],a[1]))
    out=[]
    for z,i,poly,(nx,ny,tx,ty,p,q) in items:
        if z>0.55:
            g=w*0.42
            gp=[(poly[0][0]+nx*g,poly[0][1]+ny*g),(poly[1][0]+nx*g,poly[1][1]+ny*g),(poly[2][0]-nx*g,poly[2][1]-ny*g),(poly[3][0]-nx*g,poly[3][1]-ny*g)]
            out.append('<polygon points="%s" fill="%s"/>'%(' '.join('%.1f,%.1f'%v for v in gp),BG))
        col=A if (i//2)%2==0 else B
        out.append('<polygon points="%s" fill="%s" stroke="%s" stroke-width="0.6"/>'%(' '.join('%.1f,%.1f'%v for v in poly),col,col))
    return '\n'.join(out)
def icon():
    k=trefoil_open(400,372,92)
    P=extend(k,92,330,330)
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="{BG}"/>{rope(P,46)}</svg>'
open('icon.svg','w').write(icon())
