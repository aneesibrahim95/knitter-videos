import sys,json
def cr(P,n=40,alpha=0.5):
    # centripetal catmull-rom
    import math
    P=[P[0]]+P+[P[-1]]
    out=[]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=P[i-1],P[i],P[i+1],P[i+2]
        def tj(ti,a,b):
            d=math.hypot(b[0]-a[0],b[1]-a[1]);return ti+max(d,1e-3)**alpha
        t0=0;t1=tj(t0,p0,p1);t2=tj(t1,p1,p2);t3=tj(t2,p2,p3)
        for k in range(n):
            t=t1+(t2-t1)*k/n
            def L(a,b,ta,tb):return tuple(((tb-t)*a[j]+(t-ta)*b[j])/(tb-ta) for j in range(2))
            A1=L(p0,p1,t0,t1);A2=L(p1,p2,t1,t2);A3=L(p2,p3,t2,t3)
            B1=L(A1,A2,t0,t2);B2=L(A2,A3,t1,t3);out.append(L(B1,B2,t1,t2))
    out.append(P[-2]);return out
pts=[tuple(p) for p in json.loads(sys.argv[1])]; sw=float(sys.argv[2]); bg=sys.argv[3]; fg=sys.argv[4]
c=cr(pts)
d='M'+' L'.join('%.1f %.1f'%p for p in c)
print(f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="{bg}"/><path d="{d}" fill="none" stroke="{fg}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>')
