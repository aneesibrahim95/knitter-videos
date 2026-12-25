"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/pravasi-07/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_05'][1] + 6.3  # HOLD7 in art/scenes.js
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

def rain(a, b, lv=-39):
    """Steady rain on the lane."""
    n = int((b - a) * SR); put(a, edge(level(band(rng.standard_normal(n), 900, 9000), lv), .5, .6))
def motor(a, b, f=62, p=-31):
    """An auto or a bus pulling up."""
    t = t_(b - a); put(a, peak(edge(np.sign(np.sin(2 * np.pi * f * t)) * .4 + np.sin(2 * np.pi * f / 2 * t), .3, .5) * (.7 + .3 * np.sin(2 * np.pi * 9 * t)), p))
def murmur(a, b, lv=-39):
    """Low voices in the lane, no words."""
    if b - a < .3: return
    t = t_(b - a); x = band(rng.standard_normal(len(t)), 220, 900) * (.35 + .65 * np.abs(np.sin(2 * np.pi * 2.3 * t) * np.sin(2 * np.pi * .71 * t + 1)))
    put(a, edge(level(x, lv), .08, .06))

# The question: the talk in the lane stops when she comes out
day(0, s('h_04') - .4); murmur(0, e('h_01') - 1.05); steps(.2, e('h_01') - 1, .42, -34); steps(e('h_03') - 1.2, e('h_03') + .2, .4, -34)
night(s('h_04') - .4, s('h_06') - .3, .5); whoosh(s('h_04') + 1.5, .7, -33, 500, 4000); tap(s('h_04') + 3.4, -31, 170); tap(s('h_05') + .5, -34, 1200)
day(s('h_06') - .3, s('d_01') - .7, .4)
# Two months ago
day(s('d_01') - .7, s('d_06') - .3, .8); clank(s('d_03') + .6, -35); clank(s('d_03') + 1.6, -36); write(s('d_04') + .3, s('d_04') + 2.4); night(s('d_06') - .3, s('d_07') - .4, .4)
rain(s('d_07') - .4, s('d_08') - .3); motor(s('d_07') + .6, s('d_07') + 2.9, 48, -33); rain(s('d_08') - .3, s('d_09') - .3, -47); rain(s('d_09') - .3, s('l_01') - .6); motor(s('d_09') - .2, s('d_09') + 1.6)
# The talk grows
day(s('l_01') - .6, s('l_08') - .5, .7); steps(s('l_01') - .1, s('l_01') + 1.6, .42, -34); murmur(s('l_02') + 1.6, e('l_02') + .2); murmur(s('l_05'), e('l_05'), -41); [tap(s('l_05') + 2 + i * .22, -35, 700 + 60 * i) for i in range(6)]
buzz(s('l_06') + .1, 1); night(s('l_08') - .5, s('l_14') - .4, .5); night(s('l_14') - .4, s('l_16') - .5, .1); tap(s('l_14') + 3.4, -31, 1100); day(s('l_16') - .5, s('w_01') - .6, .2); tap(s('l_16') + 2.4, -31, 180); tap(s('l_16') + 3.6, -32, 260); tap(e('l_16') + .1, -28, 120)
# Why
day(s('w_01') - .6, s('w_10') - .3, .3); [tap(s('w_01') + x, -34, 600) for x in (0, .7)]; tap(s('w_03') + .4, -33, 1300); [tap(s('w_05') + x, -34, 420) for x in (0, .9, 1.8)]; page(s('w_06') + .8); page(s('w_06') + 2.7); page(s('w_06') + 3.5); steps(s('w_08') + 2.7, s('w_08') + 4.2, .42, -36)
night(s('w_10') - .3, s('w_11') - .3, .4); day(s('w_11') - .3, s('t_01') - .6, .3); clank(s('w_12') + 2.1, -30); steps(s('w_14') + .7, s('w_14') + 2.2, .42, -36)
# His mother, and the second call
day(s('t_01') - .6, s('t_03') - .5, .5); buzz(s('t_03') - .3, 1); night(s('t_03') - .5, s('t_08') - .5, .5); day(s('t_08') - .5, s('p_01') - .6, .4); clank(s('t_08') + .2, -37); tap(s('t_10') + 1, -32, 900)
# Back in the lane
day(s('p_01') - .6, s('g_01') - .6); whoosh(s('p_01') + 1.4, .7, -33, 500, 4000); murmur(s('p_02') - .3, e('p_02') - 1.05); steps(s('p_02') + .3, e('p_02') - 1, .42, -34); steps(s('p_03') + .6, s('p_03') + 2.5, .42, -34)
P5 = s('p_05') - .3; steps(P5 + 2.7, P5 + 4.7, .42, -34); motor(P5 + 3.3, P5 + 5.8, 48, -33); steps(s('p_06') - .1, s('p_06') + 1.5, .42, -35); murmur(s('p_10'), s('p_10') + 3, -42); [tap(s('p_10') + 2.4 + i * .28, -36, 800) for i in range(7)]; steps(s('p_11') + 1.2, s('p_11') + 3.4, .42, -35); steps(s('p_14') + .6, e('p_14') + .4, .42, -36)
# For the viewer
day(s('g_01') - .6, s('g_02') - .3, .6); night(s('g_02') - .3, s('g_04') - .3, .4); day(s('g_04') - .3, s('g_15') - .4, .4); msg(s('g_04') - .3 + (s('g_05') - s('g_04')) * .62 + .3, -31); murmur(s('g_05') + 1.8, e('g_05') - 1.7, -42); steps(s('g_07'), e('g_07'), .42, -36); steps(s('g_09'), e('g_09'), .42, -36)
[tap(s('g_11') + 1.4 + i * 1.6, -35, 500 + 300 * i) for i in range(3)]; [tap(s('g_14') + x, -35, 420) for x in (.1, .8, 1.5)]; tap(e('g_14') - 1.6, -30, 170)
night(s('g_15') - .4, s('e_03a') - .4, .3); clank(s('g_15') + .3, -31); [tap(s('g_16') + 4.2 + i * .4, -32, 1050) for i in range(3)]; [tap(s('g_17') + 2.4 + i * .4, -32, 1050) for i in range(5)]
# Close
msg(s('e_01') + 2.8); ticks(s('e_02a'), e('e_02b') - .2, .13); msg(e('e_02b') + .1, -30); day(s('e_03a') - .4, total, .7); ticks(s('e_03b') - .1, e('e_03b') + .3, .14); [tap(s('e_04') + .1 + i * .1, -37, 800) for i in range(19)]; roll(s('e_04') + 2.5, s('e_04') + 4.2)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
