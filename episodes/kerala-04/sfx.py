"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/kerala-04/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_04'][1] + 6.3  # HOLDK in art/scenes.js
out = np.zeros(int(total * SR) + SR, np.float32)
rng = np.random.default_rng(7)
db = lambda x: 10 ** (x / 20)
s, e = (lambda k: q[k][0]), (lambda k: q[k][1])
def band(x, lo, hi):
    n = 1 << (len(x) - 1).bit_length(); f = np.fft.rfftfreq(n, 1 / SR) + 1e-6
    gain = 1 / np.sqrt((1 + (lo / f) ** 4) * (1 + (f / hi) ** 4))
    return np.fft.irfft(np.fft.rfft(x, n) * gain, n)[:len(x)]
def level(x, rms_db):
    return x * db(rms_db) / (np.sqrt(np.mean(x ** 2)) + 1e-9)
def t_(d):
    return np.arange(int(d * SR)) / SR
def edge(x, a=.4, b=.4):
    n = len(x); a, b = min(int(a * SR), n // 2), min(int(b * SR), n // 2); x = x.copy()
    x[:a] *= np.linspace(0, 1, a); x[n - b:] *= np.linspace(1, 0, b); return x
def put(at, x):
    i = max(0, int(at * SR)); x = x[:len(out) - i]; out[i:i + len(x)] += x.astype(np.float32)
def peak(x, p):
    return x * db(p) / (np.abs(x).max() + 1e-9)

# --- Beds ---
def night(a, b, crickets=1, lv=-46):
    d = b - a; t = t_(d); room = level(band(rng.standard_normal(len(t)), 60, 400), lv)
    c = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 17 * t) > 0) * (np.sin(2 * np.pi * .8 * t) > .1)
    put(a, edge(room + crickets * level(band(c, 3500, 5200), lv - 4)))
def day(a, b, birds=1, lv=-47):
    d = b - a; t = t_(d); put(a, edge(level(band(rng.standard_normal(len(t)), 120, 1200), lv)))
    x = a + 1
    while birds and x < b - 1:
        for k in range(rng.integers(2, 5)):
            u = t_(.09); f = 2600 + 900 * rng.random()
            put(x + k * .14, peak(np.sin(2 * np.pi * (f + 5000 * u) * u) * np.hanning(len(u)), -38))
        x += 2.4 + 2.5 * rng.random()
def street(a, b, lv=-42):
    n = int((b - a) * SR); put(a, edge(level(band(rng.standard_normal(n), 70, 700), lv)))

# --- One-shots ---
def tap(at, p=-30, f=900):
    t = t_(.07); put(at, peak(np.sin(2 * np.pi * f * t) * np.exp(-t * 70), p))
def msg(at, p=-27):
    for i, f in enumerate((880, 1320)):
        t = t_(.16); put(at + i * .08, peak(np.sin(2 * np.pi * f * t) * np.exp(-t * 26), p))
def buzz(at, n=2, p=-27):
    for i in range(n):
        t = t_(.5); put(at + i * .85, peak(edge(np.sign(np.sin(2 * np.pi * 150 * t)) * .5 + np.sin(2 * np.pi * 75 * t), .03, .05), p))
def call_end(at):
    for i in range(2):
        t = t_(.16); put(at + i * .28, peak(edge(np.sin(2 * np.pi * 425 * t), .01, .02), -29))
def whoosh(at, d=1.3, p=-26, lo=80, hi=900):
    n = int(d * SR); put(at, peak(band(rng.standard_normal(n), lo, hi) * np.hanning(n) ** 2, p))
def page(at):
    whoosh(at, .22, -31, 900, 5000)
def ticks(a, b, step=.12):
    while a < b: tap(a, -36, 1500); a += step
def step(at, p=-33):
    n = int(.09 * SR); put(at, peak(band(rng.standard_normal(n), 70, 420) * np.exp(-np.arange(n) / 700), p))
def steps(a, b, gap=.3, p=-33):
    while a < b: step(a, p); a += gap
def clank(at, p=-30):
    t = t_(.3); put(at, peak(sum(np.sin(2 * np.pi * f * t) for f in (640, 1510, 2730)) * np.exp(-t * 24), p))
def roll(a, b, p=-41):
    """Toy car or suitcase wheels on tiles."""
    n = int((b - a) * SR); t = np.arange(n) / SR
    put(a, edge(level(band(rng.standard_normal(n), 250, 2200) * (1 + .5 * np.sin(2 * np.pi * 14 * t)), p), .15, .25))
def stitch(a, b):
    """The sewing machine's needle, a fast soft clatter."""
    while a < b: tap(a, -36, 1900); a += .075
def write(a, b):
    """A pen on paper, in short strokes."""
    while a < b: whoosh(a, .1 + .05 * rng.random(), -39, 1800, 6500); a += .2
def oven(a, b, lv=-43):
    n = int((b - a) * SR); put(a, edge(level(band(rng.standard_normal(n), 50, 300), lv)))

def smoke(a, b):
    """Oil hissing in the pan."""
    n = int((b - a) * SR); put(a, edge(level(band(rng.standard_normal(n), 2500, 8000), -47), .5, .4))
def plate(at, p=-34):
    clank(at, p); tap(at, p + 2, 520)

# The question
def thud(at, p=-28): tap(at, p, 170)
def hammer(at, p=-24): clank(at, p); tap(at, p - 2, 240)
def notes(at, n, gap): [page(at + i * gap) for i in range(n)]
def cards(at, n=1, gap=.5): [page(at + i * gap) for i in range(n)]

street(0, s('h_06') - .3, -46); roll(0, .5, -40); [tap(.05 + i * .16, -36, 1400) for i in range(3)]; H2 = s('h_02') - .3; W2 = s('h_03a') - .2 - H2; steps(H2 + W2 * .55, H2 + W2 * .55 + 1.2, .4, -33); page(s('h_04') + .2); page(s('h_04') + 1.9)
day(s('h_06') - .3, s('h_08') - .3, .4); D6 = s('h_07') - s('h_06'); [tap(s('h_06') - .3 + x, -31, 260) for x in (1.1, 2.1)]; [tap(s('h_06') - .3 + D6 * .52 + i * .16, -37, 1100) for i in range(12)]; notes(s('h_08') - .1, 10, .24)
# Twenty-three years earlier
street(s('d_01') - .7, s('d_07') - .4, -45)
[hammer(s('d_01') - .7 + (6.283 * i + 1.57) / 6.2) for i in range(4) if (6.283 * i + 1.57) / 6.2 < 3.6]
A3 = s('d_03') - .3; tap(A3 + (s('d_04') - .3 - A3) * .45 + 1.1, -31, 700); page(A3 + (s('d_04') - .3 - A3) * .45 + .2)
write(s('d_05a'), e('d_05a')); write(s('d_05b'), e('d_05b')); T6 = (s('d_07') - .4 - s('d_06') + .3 - .6) / 3; [(page(s('d_06') - .3 + i * T6 + .5), tap(s('d_06') - .3 + i * T6 + 1.2, -32, 700)) for i in range(3)]
day(s('d_07') - .4, s('d_11a') - .4, .7); whoosh(s('d_07') - .2, 1.5, -32); whoosh(s('d_09') + .2, 2.2, -31, 60, 500); night(s('d_11a') - .4, s('d_12a') - .4, .6)
day(s('d_12a') - .4, s('d_13') - .3, .7); write(s('d_12b') + .4, s('d_12b') + 1.8); night(s('d_13') - .3, s('l_01') - .7, .5); write(e('d_13') + .7, e('d_13') + 2.2)
# One more year
day(s('l_01') - .7, s('l_02') - .4, .4); L1 = s('l_02') - .4 - s('l_01') + .7; [page(s('l_01') - .4 + i * L1 * .155) for i in range(4)]; [tap(s('l_01') - .4 + i * .42, -36, 420) for i in range(int(L1 * .6 / .42))]
street(s('l_02') - .4, s('l_03') - .3, -46); buzz(s('l_02') - .1, 1, -33); notes(s('l_02') + 1.3, 4, .22); night(s('l_03') - .3, s('l_05') - .4, .2); street(s('l_05') - .4, s('l_06') - .3, -46); L5 = s('l_06') - s('l_05'); [page(s('l_05') - .2 + L5 * f) for f in (0, .24, .46)]
night(s('l_06') - .3, s('l_07') - .5, .2); day(s('l_07') - .5, s('l_13') - .5, .4); L7 = s('l_13') - s('l_07'); steps(s('l_07') - .5 + L7 * .5, s('l_07') - .5 + L7 * .85, .46, -35)
night(s('l_13') - .5, s('l_15') - .5, .5); day(s('l_15') - .5, s('l_08') - .4, .4); L15 = s('l_08') - s('l_15'); steps(s('l_15') - .2, s('l_15') - .5 + L15 * .85, .46, -34); roll(s('l_15') - .2, s('l_15') - .5 + L15 * .85, -38)
street(s('l_08') - .4, s('l_09') - .3, -39); L8 = s('l_09') - s('l_08'); whoosh(s('l_08') - .4 + L8 * .55, 1.6, -27, 60, 500); [tap(s('l_09') + 1 + i * .5, -36, 1000) for i in range(5)]
street(s('l_10') - .5, s('w_01') - .7, -48); L10 = s('l_11') - s('l_10'); page(s('l_10') - .5 + L10 * .4 + .2); page(s('l_10') - .5 + L10 * .4 + .8); L11 = s('l_12') - s('l_11'); [page(s('l_11') - .2 + i * L11 * .5 / 7) for i in range(7)]
# Where the money went
day(s('w_01') - .7, s('w_12') - .5, .2); [tap(s('w_01') + .1 + i * .18, -36, 600) for i in range(4)]; W3 = s('w_08') - .3 - (s('w_03') - .3) - .6; [whoosh(s('w_03') - .3 + W3 * (i + .55) / 3, .6, -29, 200, 1800) for i in range(3)]

[tap(s('w_08') - .3 + (s('w_10') - s('w_08')) * .66 + i * .08, -33, 900) for i in range(4)]; W10 = s('w_11') - s('w_10'); [whoosh(s('w_10') - .4 + x, .7, -31, 300, 2500) for x in (.7, W10 * .36, W10 * .66)]
night(s('w_12') - .5, s('t_07') - .5, .5); W12 = s('t_01') - .7 - s('w_12') + .5; tap(s('w_12') - .7 + W12 * .5, -30, 260); [page(s('w_12') + W12 * .5 + i * .45) for i in range(4)]
# The slip
T1 = s('t_02a') - s('t_01'); page(s('t_01') - .7 + T1 * .52 + .3); page(s('t_01') - .7 + T1 * .52 + 1.2); day(s('t_07') - .5, s('p_03') - .4, .7); steps(s('t_07') - .4, s('t_07') + 4.2, .42, -34)
# The same nail
street(s('p_01') - .6, s('p_01') + 1.4, -39); P2 = s('p_03') - s('p_02'); [clank(s('p_02') + i * .45, -37) for i in range(int(P2 * .55 / .45))]; oven(s('p_02') - .4 + P2 * .6, s('p_03') - .5, -42)
night(s('p_03') - .4, s('p_13a') - .4, .5); day(s('p_13a') - .4, s('p_04') - .4, .8); D13 = s('p_13b') - s('p_13a'); [tap(s('p_13a') + .1 + i * .25, -30, 300) for i in range(3)]; clank(s('p_13a') - .4 + D13 * .5, -34); write(s('p_13b') + .4, s('p_13b') + 1.7)
day(s('p_04') - .4, s('p_08') - .4, .6); steps(s('p_04') - .3, s('p_04') + 1.2, .42, -34); page(s('p_05b') + .5); night(s('p_08') - .4, s('p_12') - .4, .4); buzz(s('p_08') - .2, 3, -28)
M11 = (s('p_11a') + e('p_11a')) / 2; page(s('p_11a') + .7); write(M11, M11 + 1.6); day(s('p_12') - .4, s('g_04') - .3, .5); msg(s('p_12') + .1)
# For the viewer
write(s('g_02') + .3, s('g_02') + 1); G2 = s('g_03') - s('g_02'); [write(s('g_02') - .3 + G2 * f, s('g_02') + 1 + G2 * f) for f in (.3, .52)]; G3 = s('g_04') - s('g_03'); [write(s('g_03') - .3 + x, s('g_03') + .6 + x) for x in (.3, G3 * .27, G3 * .52)]
night(s('g_04') - .3, s('g_07') - .3, .4)
day(s('g_07') - .3, s('g_17') - .5, .3); G7 = s('g_08') - s('g_07'); page(s('g_07') - .2 + G7 * .42); page(s('g_07') - .2 + G7 * .72); G8 = s('g_09') - s('g_08'); [page(s('g_08') + .3 + G8 * .42 + i * .22) for i in range(int(G8 * .34 / .22))]
tap(s('g_09') + .2, -32, 420); tap(s('g_11') - .3 + (s('g_12') - s('g_11')) * .55, -31, 900); page(s('g_16') + .1); tap(s('g_16') - .3 + (s('g_17') - s('g_16')) * .45, -33, 1300)
night(s('g_17') - .5, s('e_03a') - .4, .5); steps(s('g_17') - .3, s('g_17') + 1.5, .46, -34); G18 = s('e_01') - .6 - s('g_18') + .4; [tap(s('g_18') - .4 + G18 * .24 + i * .42, -32, 1050) for i in range(5)]
# Close
msg(s('e_01') + .8); ticks(s('e_02a'), e('e_02a') - .2, .13); ticks(s('e_02b'), e('e_02b') - .2, .13); msg(e('e_02b') + .1, -30); street(s('e_03a') - .4, s('e_03b') - .2, -47); ticks(s('e_03b') - .1, e('e_03b') + .4, .14); day(s('e_03b') - .2, total)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
