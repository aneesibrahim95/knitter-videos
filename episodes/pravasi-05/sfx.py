"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/pravasi-05/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_05'][1] + 6.3  # HOLD5 in art/scenes.js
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
day(0, s('h_04') - .5); night(s('h_04') - .5, s('d_01') - .7, .5); [plate(s('h_04') + x, -38) for x in (.6, 2.3)]; plate(s('h_06') + .7, -33); tap(s('h_06') + 1.7, -30, 190); steps(s('h_06') + 2, e('h_06') + .2, .42, -33)
[page(s('h_08') + .1 + i * .3) for i in range(6)]
# The day he came
day(s('d_01') - .7, s('d_03') - .3, .8); street(s('d_01') - .6, s('d_01') + 1.4, -38); tap(s('d_01') + 1.7, -28, 160); street(s('d_03') - .3, s('d_04') - .3, -45); write(s('d_03') + .3, e('d_03') - .5)
day(s('d_04') - .3, s('d_11') - .3, .5); roll(s('d_04') - .2, s('d_04') + 1.9); steps(s('d_04') - .2, s('d_04') + 1.9, .42, -35); [plate(s('d_07') + x, -37) for x in (.7, 1.6, 2.9, 3.8)]; ticks(s('d_08') + 2, e('d_08'), .5)
D9 = s('d_09') - .3; W9 = s('d_10') - .3 - D9 - 1.9; [plate(D9 + 1.2 + W9 * (i + .95) / 7, -33) for i in range(7)]
day(s('d_11') - .3, s('l_01') - .7, 0); smoke(s('d_11') - .3, s('d_13a') - .3); [plate(s('d_11') + x, -35) for x in (1.7, 2.3, 2.9)]
# The fifth of the month
day(s('l_01') - .7, s('l_02') - .3, .3); tap(s('l_01') + .4, -33, 900); [msg(s('l_02') - .1 + i * .45, -33) for i in range(8)]; day(s('l_03') - .3, s('l_06') - .5, 0)
night(s('l_06') - .5, s('w_01') - .7, .6); roll(s('l_08') + 1.1, s('l_08') + 2.5, -44); tap(s('l_08') + 2.65, -29, 130)
# Why
day(s('w_01') - .7, s('w_03') - .4, 0); [tap(s('w_02') + 3.3 + i * .4, -36, 700) for i in range(5)]; night(s('w_03') - .4, s('w_04') - .3, .3); plate(s('w_03') + 1, -32)
day(s('w_04') - .3, s('w_09') - .4, .4); [tap(s('w_04') + 2.1 + i * .35, -35, 700) for i in (0, 1, 3)]; plate(s('w_06') + 2.6, -34); tap(s('w_07') + 1.2, -33, 260); tap(s('w_07') + 2.7, -33, 260); page(s('w_08') + 4.7); night(s('w_09') - .4, s('t_01') - .7, .4)
# The truth
day(s('t_01') - .7, s('t_06') - .4, .5); steps(s('t_01') + 1.4, s('t_01') + 2.7, .42, -36); night(s('t_06') - .4, s('p_01') - .7, .5); steps(s('t_06') - .2, s('t_06') + 1, .42, -34); tap(s('t_06') + 1.3, -32, 150)
write(s('t_12') + 2.4, e('t_12') - .5); page(s('t_13') + .6)
# A place of his own
day(s('p_01') - .7, s('p_07') - .3, .6); steps(s('p_01') - .4, s('p_01') + 1, .42, -35); tap(s('p_02') + .1, -32, 420); street(s('p_04') - .2, s('p_04') + 1.3, -44); tap(s('p_04') + 2.1, -33, 1200); [page(s('p_06') + x) for x in (2.4, 2.8)]
street(s('p_07') - .3, s('p_08') - .4, -46); write(s('p_07') + .3, s('p_07') + 2); day(s('p_08') - .4, s('g_01') - .7, .9); steps(s('p_08') - .3, s('p_08') + 1.4, .42, -34); steps(s('p_10') - .3, s('p_10') + .6, .42, -35); tap(s('p_12') + 2.3, -30, 160)
# For the viewer
day(s('g_01') - .7, s('g_04') - .3, .4); page(s('g_02') + 1.6); write(s('g_03'), s('g_03') + 2); night(s('g_04') - .3, s('g_07') - .3, .4); write(s('g_06') + .1, e('g_06') - .4)
day(s('g_07') - .3, s('g_18') - .4, .3); [tap(s('g_07') + .1 + i * .14, -38, 420) for i in range(12)]; plate(s('g_11') + 1, -36); smoke(s('g_13') + .8, s('g_14') - .3); [tap(s('g_14') + i * .12, -36, 700) for i in range(7)]; [page(s('g_15') + 1.9 + i * .37) for i in range(11)]
[tap(s('g_16') + x, -35, 700) for x in (1.6, 4.3)]; [page(s('g_17') + 2.5 + i * .16) for i in range(5)]
night(s('g_18') - .4, s('e_03a') - .4, .4); steps(s('g_18') + 2.3, s('g_18') + 3.5, .42, -36); [tap(s('g_19') - .1 + i * .42, -32, 1050) for i in range(5)]
# Close
msg(s('e_01') + 2.1); ticks(s('e_02'), e('e_02') - .3, .13); msg(e('e_02') + .1, -30); day(s('e_03a') - .4, s('e_04') - .4, .4); [tap(s('e_03a') + .8 + i * .6, -36, 700) for i in range(3)]; ticks(s('e_03b') - .1, e('e_03b') + .4, .14)
night(s('e_04') - .4, s('e_05') - .3, .7); ticks(s('e_04') + .1, s('e_04') + .9, .13); ticks(s('e_04') + 2.4, e('e_04'), .5); day(s('e_05') - .3, total)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
