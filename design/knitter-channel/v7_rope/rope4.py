import math,re
from rope import trefoil_open
import rope3
def tail(p,q,L,bend):
    dx,dy=p[0]-q[0],p[1]-q[1];ang=math.atan2(dy,dx);x,y=p[0],p[1];out=[]
    for k in range(1,int(L)):
        b=bend*min(1,k/120); ang+=b; x+=math.cos(ang);y+=math.sin(ang);out.append([x,y,0.6])
    return out
def build(cx,cy,s,b):
    k=trefoil_open(cx,cy,s)
    h=tail(k[0],k[2],420,b); t=tail(k[-1],k[-3],420,-b)
    return h[::-1]+k+t
rope3.build=build
