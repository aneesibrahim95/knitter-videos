"""Synthesised ambient pad + wind + reveal swells (placeholder music; a real CC-BY/YouTube Audio Library track sounds better).
    python3 music_pad.py out.wav '{"end": 32.7, "b": [0, 6.6, 11.1, 14.5, 18.2, 25.6, 33.7], "sw": [11.1, 25.6], "mood": "tension"}'
"""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
import wave, sys
import json
TI=json.loads(sys.argv[2]); SR=48000; T=TI["end"]; N=int(SR*T); t=np.arange(N)/SR
rng=np.random.default_rng(7)
def nf(n): return 440*2**((n-69)/12)
def saw(f, ph=0):
    return 2*((t*f+ph)%1)-1
b=TI["b"]  # chord-change times (s): 0, scene cuts..., end+1
MOODS={
 "tension":   [[57,60,64,69],[53,57,60,65],[50,53,57,62],[52,56,59,64]],   # Am F Dm E
 "reflective":[[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]],   # Am F C G
 "hopeful":   [[48,52,55,60],[55,59,62,67],[57,60,64,69],[53,57,60,65]],   # C G Am F
 "night":     [[50,53,57,62],[46,50,53,58],[53,57,60,65],[48,52,55,60]],   # Dm Bb F C
}
prog=MOODS[TI.get("mood","tension")]
chords=[(b[i],b[i+1],prog[i%len(prog)]) for i in range(len(b)-1)]
pad=np.zeros(N)
for a,b,notes in chords:
    env=np.clip((t-a)/1.2,0,1)*np.clip((b+1.0-t)/1.2,0,1)
    env=np.sin(env*np.pi/2)**2
    sig=np.zeros(N)
    for n in notes:
        for det in (-0.07,0,0.08):
            sig+=saw(nf(n)*(1+det/100*12), rng.random())
    root=notes[0]-12
    sig+=1.5*np.sin(2*np.pi*nf(root)*t)
    pad+=sig*env
lp=butter(4,900,'low',fs=SR,output='sos'); pad=sosfilt(lp,pad)
pad*=1+0.15*np.sin(2*np.pi*0.2*t)
# wind
w=rng.normal(size=N); w=sosfilt(butter(2,[200,900],'band',fs=SR,output='sos'),w)
w*= (0.6+0.4*np.sin(2*np.pi*0.13*t+1))*(0.5+0.5*np.sin(2*np.pi*0.07*t))
# swells before reveals
sw=np.zeros(N)
for c in TI['sw']:
    m=(t>c-1.6)&(t<c+0.3)
    e=np.zeros(N); e[m]=((t[m]-(c-1.6))/1.6).clip(0,1)**2
    e[t>=c]=np.exp(-(t[t>=c]-c)*8)[: (t>=c).sum()] * (t[t>=c]<c+0.3)
    n=rng.normal(size=N); n=sosfilt(butter(2,[800,5000],'band',fs=SR,output='sos'),n)
    sw+=n*e
# low boom at reveals
for c in TI['sw']:
    d=np.clip(t-c,0,None); sw+= 3*np.sin(2*np.pi*48*d)*np.exp(-d*2.5)*(t>=c)
mus=pad/np.abs(pad).max()*0.9 + w/np.abs(w).max()*0.25 + sw/np.abs(sw).max()*0.5
ir_len=int(SR*2.2); ir=rng.normal(size=ir_len)*np.exp(-np.arange(ir_len)/SR*2.8)
rev=fftconvolve(mus,ir)[:N]; rev/=np.abs(rev).max()
out=0.6*mus/np.abs(mus).max()+0.5*rev
fade=np.clip(t/1.0,0,1)*np.clip((T-t)/1.5,0,1); out*=fade
out=out/np.abs(out).max()*0.8
st=np.stack([out,np.roll(out,240)],1)
with wave.open(sys.argv[1],'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st*32767).astype('<i2').tobytes())
