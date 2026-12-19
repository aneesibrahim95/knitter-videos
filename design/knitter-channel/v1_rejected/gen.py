import math, sys
def knot(cx, cy, s, w, N=720):
    pts=[]
    for i in range(N+1):
        t=2*math.pi*i/N
        x=math.sin(t)+2*math.sin(2*t); y=math.cos(t)-2*math.cos(2*t); z=-math.sin(3*t)
        pts.append((cx+s*x, cy+s*y, z, i/N))
    segs=[]
    step=6
    for i in range(0,N,step):
        seg=pts[i:i+step+1]
        z=sum(p[2] for p in seg)/len(seg)
        segs.append((z,seg))
    segs.sort(key=lambda a:a[0])
    def col(u):
        # teal -> cream -> orange
        u=(1-math.cos(2*math.pi*u))/2
        a=(42,140,140); b=(243,230,204); c=(232,116,59)
        if u<0.5: k=u/0.5; p,q=a,b
        else: k=(u-0.5)/0.5; p,q=b,c
        return '#%02x%02x%02x'%tuple(int(p[j]+(q[j]-p[j])*k) for j in range(3))
    out=[]
    for z,seg in segs:
        d='M'+' L'.join('%.1f %.1f'%(p[0],p[1]) for p in seg)
        out.append(f'<path d="{d}" stroke="#15110f" stroke-width="{w*1.7:.1f}" fill="none" stroke-linecap="butt"/>')
        u=seg[len(seg)//2][3]
        out.append(f'<path d="{d}" stroke="{col(u)}" stroke-width="{w:.1f}" fill="none" stroke-linecap="round"/>')
    return '\n'.join(out)
GRAIN='''<filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 0.09 0"/></filter>
<radialGradient id="v" cx="50%" cy="50%" r="70%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.55"/></radialGradient>
<linearGradient id="band" x1="0" x2="1"><stop offset="0" stop-color="#15110f" stop-opacity="0"/><stop offset="0.22" stop-color="#15110f" stop-opacity="0.92"/><stop offset="0.78" stop-color="#15110f" stop-opacity="0.92"/><stop offset="1" stop-color="#15110f" stop-opacity="0"/></linearGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#3a2a20"/><stop offset="100%" stop-color="#15110f"/></radialGradient>'''
CSS='<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Malayalam:wght@600;800&family=Fraunces:opsz,wght@144,600&display=swap" rel="stylesheet"><style>html,body{margin:0;background:#15110f}</style>'
# icon
icon=f'''<!DOCTYPE html><html><head>{CSS}</head><body><svg width="800" height="800" xmlns="http://www.w3.org/2000/svg"><defs>{GRAIN}</defs>
<rect width="800" height="800" fill="url(#glow)"/>{knot(400,410,92,34)}
<rect width="800" height="800" filter="url(#g)"/><rect width="800" height="800" fill="url(#v)"/></svg></body></html>'''
open('icon.html','w').write(icon)
# banner
threads=[]
for k,(c,yo,a) in enumerate([('#2a8c8c',620,0.35),('#e8743b',820,0.3),('#f3e6cc',720,0.12)]):
    d='M0 %d'%yo + ''.join(' Q%d %d %d %d'%(x+160,yo+(90 if (x//320)%2 else -90)*(1 if k%2 else -1),x+320,yo) for x in range(0,2560,320))
    threads.append(f'<linearGradient id="t{k}" gradientUnits="userSpaceOnUse" x1="0" x2="2560"><stop offset="0" stop-color="{c}" stop-opacity="{a}"/><stop offset="0.24" stop-color="{c}" stop-opacity="{a}"/><stop offset="0.3" stop-color="{c}" stop-opacity="0"/><stop offset="0.74" stop-color="{c}" stop-opacity="0"/><stop offset="0.8" stop-color="{c}" stop-opacity="{a}"/><stop offset="1" stop-color="{c}" stop-opacity="{a}"/></linearGradient><path d="{d}" stroke="url(#t{k})" stroke-width="10" fill="none"/>')
banner=f'''<!DOCTYPE html><html><head>{CSS}</head><body><svg width="2560" height="1440" xmlns="http://www.w3.org/2000/svg"><defs>{GRAIN}</defs>
<rect width="2560" height="1440" fill="url(#glow)"/>{''.join(threads)}

{knot(760,720,52,19)}
<text x="1000" y="735" font-family="Fraunces" font-weight="600" font-size="200" fill="#f3e6cc">Knitter</text>
<text x="1008" y="830" font-family="Noto Sans Malayalam" font-weight="800" font-size="62" fill="#e8743b">മനുഷ്യ മനസ്സ്, ശാസ്ത്രത്തിലൂടെ</text>
<text x="1010" y="895" font-family="Fraunces" font-weight="600" font-size="40" fill="#f3e6cc" fill-opacity="0.75">Psychology &amp; behaviour, explained in Malayalam</text>
<rect width="2560" height="1440" filter="url(#g)"/><rect width="2560" height="1440" fill="url(#v)"/></svg></body></html>'''
open('banner.html','w').write(banner)
