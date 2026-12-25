"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/pravasi-06/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_05'][1] + 6.3  # HOLD6 in art/scenes.js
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

def bell(at, p=-30):
    """The phone ringing across the room."""
    for i in range(6):
        t = t_(.12); put(at + i * .16, peak(np.sin(2 * np.pi * (1050 if i % 2 else 1400) * t) * np.exp(-t * 14), p))
def ride(a, b, lv=-40):
    """A delivery bike's engine under the city."""
    n = int((b - a) * SR); t = np.arange(n) / SR
    put(a, edge(level(band(np.sign(np.sin(2 * np.pi * (62 + 3 * np.sin(t)) * t)) + .6 * rng.standard_normal(n), 40, 420), lv), .5, .4))

# Online, but no call
night(0, s('d_01') - .7, .6); msg(.5, -33); [tap(s('h_05') + .7 + i * .38, -36, 700) for i in range(6)]
[tap(s('h_07') + x, -34, 520) for x in (.7, 1.8, 2.9)]; roll(s('h_08') + .6, s('h_08') + 1.8, -46)
# A month before
[page(s('d_01') - .3 + i * .35) for i in range(4)]; day(s('d_01') - .7, s('d_03') - .3, .8); stitch(s('d_02') + 2.4, e('d_02') + .2)
ride(s('d_03') - .3, s('d_04') - .4); night(s('d_04') - .4, s('d_05') - .3, .6)
D5 = s('d_05') - .3; W5 = (s('d_06') - .3 - D5) * .56; ride(D5, D5 + W5); night(D5 + W5, s('d_07') - .4, .6); msg(D5 + W5 + .5)
day(s('d_07') - .4, s('d_11') - .3, .5); steps(s('d_09') + .5, s('d_09') + 2.1, .42, -34)
L10 = s('d_10') - .3; x = L10 + 1.8
while x < s('d_11') - .9: stitch(x, x + .5); x += 1.15
night(s('d_11') - .3, s('l_01') - .7, .4); [page(s('d_11') + 1.6 + i * .92) for i in range(3)]
# The screenshot
night(s('l_01') - .7, s('w_01') - .7, .5); tap(s('l_02') + 1.6, -25, 1700); tap(s('l_02') + 1.68, -27, 1100); msg(s('l_02') + 2.9, -30); ticks(s('l_03') - .1, e('l_03') - .2, .13)
buzz(s('l_04') - .1, 3, -29); [call_end(e('l_07') + .15)]; tap(s('l_08') + 1.7, -28, 1000); tap(s('l_08') + 2.9, -28, 800); msg(s('l_11') + 1.9, -33); msg(s('l_11') + 3, -33)
# Why
night(s('w_01') - .7, s('w_05') - .3, .3); [tap(s('w_01') + x, -34, 520) for x in (1.7, 2.7, 3.7)]; [tap(s('w_03') + x, -32, 260) for x in (1.1, 3)]
day(s('w_05') - .3, s('w_06') - .4, 0); [tap(s('w_05') + .1 + i * .1, -39, 420) for i in range(12)]; night(s('w_06') - .4, s('w_08') - .3, .4); whoosh(s('w_06') + 3.1, 1.5, -34)
x = s('w_07') - .3
while x < s('w_08') - .8: tap(x, -33, 700); x += 1.15
day(s('w_08') - .3, s('w_10') - .3, .3); night(s('w_10') - .3, s('w_11') - .3, .3); write(s('w_10') + 2.9, s('w_10') + 3.7)
day(s('w_11') - .3, s('t_01') - .7, 0); [steps(s('w_11') + x, s('w_11') + x + .8, .4, -36) for x in (.1, 1.5, 3.1, 3.8)]; [page(s('w_12') + i * .2) for i in range(10)]
# The fourth morning
day(s('t_01') - .7, s('t_04') - .4, .9); write(s('t_01') + 3.4, s('t_01') + 3.8); tap(s('t_02') + .4, -30, 900); msg(e('t_03b') + .5, -30)
street(s('t_04') - .4, s('t_06') - .5); tap(s('t_04') + 1.4, -31, 900); night(s('t_06') - .5, s('t_15') - .4, .3); tap(s('t_06') + .5 * (e('t_06') - s('t_06')), -31, 900)
ticks(s('t_11b') + .1, s('t_11b') + 1.1, .13); ticks(s('t_11b') + 1.7, s('t_11b') + 2.7, .09)
A = s('t_15') - .3; W = (s('t_16') - .3 - A) * .55; street(A, A + W, -43); day(A + W, s('t_16') - .4, 0); night(s('t_16') - .4, s('p_04') - .4, .4)
# One honest line
msg(s('p_03a') - .1); buzz(s('p_04') - .4, 2, -29); day(s('p_04') - .4, s('p_06') - .4, .7); tap(s('p_05') + 3.2, -33, 520)
night(s('p_06') - .4, s('p_07') - .4, .6); buzz(s('p_06') + 2.3, 1, -34); street(s('p_07') - .4, s('p_08') - .5, -44); tap(s('p_07') + 1, -29, 800); tap(s('p_07') + 1.9, -29, 1000)
night(s('p_08') - .5, s('g_01') - .7, .6); msg(s('p_08') + .1, -33); msg(s('p_09') + 1.4, -29); ticks(s('p_10') - .1, e('p_10') - .2, .13); tap(s('p_11') + 2.9, -29, 170)
# For the viewer
day(s('g_01') - .7, s('g_02') - .3, .4); night(s('g_02') - .3, s('g_04') - .4, .3); write(s('g_02') + 3.4, s('g_02') + 3.8); tap(s('g_02') + 4.3, -33, 520); tap(s('g_02') + 5.5, -33, 520)
street(s('g_04') - .4, s('g_05') - .3, -44); msg(s('g_04') + 2.3, -31); day(s('g_05') - .3, s('g_06') - .3, .3); [msg(s('g_05') + 1.1 + i * .9, -35) for i in range(4)]
night(s('g_06') - .3, s('g_12') - .3, .4); write(s('g_06') + 3, s('g_06') + 3.4); tap(s('g_06') + 3.6, -33, 520); ticks(s('g_08') + .1, s('g_08') + 1.7, .13)
tap(s('g_09') + 4.3, -31, 200); bell(s('g_09') + 5, -36); ticks(s('g_10') + 1.9, e('g_10') - .3, .5)
day(s('g_12') - .3, s('g_14') - .3, .2); [tap(s('g_12') + x, -33, 420) for x in (1.5, 3.1, 4.7)]; night(s('g_14') - .3, s('e_04') - .4, .3); [tap(s('g_15') + x, -33, 420) for x in (.1, 1.9, 4.6)]
[tap(s('g_16') + 2 + i * .42, -32, 1050) for i in range(3)]; [tap(s('g_17') + 2.1 + i * .3, -32, 1050) for i in range(5)]
# Close
msg(s('e_01') + 1.9); ticks(s('e_02a'), e('e_02a') - .2, .13); ticks(s('e_02b'), e('e_02b') - .3, .13); [tap(s('e_03a') + 1.1 + i * .7, -35, 520) for i in range(3)]; ticks(s('e_03b') - .1, e('e_03b') + .4, .14)
day(s('e_04') - .4, total, .7); steps(s('e_04') + .9, e('e_04'), .5, -36)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
