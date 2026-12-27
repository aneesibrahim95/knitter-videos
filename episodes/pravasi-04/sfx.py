"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/pravasi-04/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_05'][1] + 6.3  # HOLD4 in art/scenes.js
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

# Three hundred rupees
day(0, s('h_05') - .3); steps(.5, 1.7, .42, -35); page(s('h_04') + .1); write(s('h_04') + 1.6, e('h_04') - .5)
oven(s('h_05') - .3, s('h_05') + 1.8); day(s('h_05') + 1.8, s('d_01') - .7, 0); tap(s('h_05') + 3.15, -30, 1100); msg(s('h_05') + 3.5, -31)
[whoosh(s('h_07') + x, .5, -38, 500, 3500) for x in (.1, .6, 1.1, 1.6, 2.1)]
# Six years earlier
[page(s('d_01') - .3 + i * .28) for i in range(6)]; day(s('d_01') - .7, s('d_07') - .3, .5); stitch(s('d_03') + .2, s('d_03') + 1.5); stitch(s('d_03') + 2, s('d_03') + 3.1)
write(s('d_06') + .8, e('d_06') - .6); day(s('d_07') - .3, s('l_01') - .7, .6); msg(s('d_08') + 3.2, -31)
# The slippers and the call
street(s('l_01') - .7, s('l_05') - .5); steps(s('l_01') - .2, s('l_01') + 2.6, .42, -33); steps(s('l_02') - .1, s('l_02') + 1.6, .8, -31); clank(s('l_02') + 1.75, -33); tap(s('l_02') + 1.75, -29, 240); tap(s('l_03') + 3.45, -33, 1900)
night(s('l_05') - .5, s('l_12') - .5, .6); buzz(s('l_05') - .1, 2, -30); oven(s('l_12') - .5, s('l_14') - .5); day(s('l_14') - .5, s('w_01') - .7, .3); tap(s('l_15') + .5, -33, 420)
# Why it hurts
day(s('w_01') - .7, s('w_06') - .3, .3); street(s('w_06') - .3, s('w_08') - .3, -45); [tap(s('w_06') + 3.4 + i * .3, -35, 700) for i in range(4)]; day(s('w_08') - .3, s('t_01') - .7, .3)
# The last page
day(s('t_01') - .7, s('t_10') - .4, .4); clank(s('t_02') + .2, -36); [page(s('t_04') + x) for x in (.1, .7, 1.3)]; page(s('t_05a') - .3)
[tap(s('t_10') + .6 + i * .5, -36, 420) for i in range(3)]; night(s('t_10') + 2.2, s('p_01') - .7, .5); buzz(s('t_10') + 2.5, 1, -32)
# Three amounts
day(s('p_01') - .7, s('p_06') - .4, .4); [page(s('p_01') + x) for x in (.7, 1.5, 2.3)]; [tap(s('p_02') + x, -33, 420) for x in (.5, 2.3, 4)]; msg(s('p_03') - .1, -31)
night(s('p_06') - .4, s('p_07') - .4, .4); street(s('p_07') - .4, s('p_08') - .3, -46); page(s('p_07') + 2.6); day(s('p_08') - .3, s('g_01') - .7, .7); tap(s('p_08') + 1.4, -31, 260); page(s('p_10') + .3); tap(s('p_10') + 2.2, -30, 200)
# For the viewer
day(s('g_01') - .7, s('g_02') - .3, .5); night(s('g_02') - .3, s('g_06') - .3, .4); [tap(s('g_03') + x, -34, 700) for x in (.4, 1.4)]; ticks(s('g_05') + .5, s('g_05') + 3, .14); msg(s('g_05') + 3.3, -31)
day(s('g_06') - .3, s('g_10') - .4, 0); [page(s('g_06') + x) for x in (1.6, 3)]; [tap(s('g_07') + 1 + i * .45, -36, 700) for i in range(4)]; [msg(s('g_08') + x, -33) for x in (.7, 1.9)]
night(s('g_10') - .4, s('g_16') - .3, .4); ticks(s('g_11') + 2.2, s('g_11') + 4.4, .32); whoosh(s('g_12') + 1, .25, -34, 900, 5000)
day(s('g_16') - .3, s('g_19') - .4, .3); [tap(s('g_16') + x, -35, 1300) for x in (.8, 1.7)]; tap(s('g_18') + 1.7, -32, 1300); street(s('g_19') - .4, s('g_20') - .3, -48); [tap(s('g_20') + 1.2 + i * .35, -32, 1050) for i in range(3)]
# Close
night(s('g_20') - .3, s('e_03a') - .4, .3); msg(s('e_01') + 2.1); ticks(s('e_02a'), e('e_02b') - .3, .13); msg(e('e_02b') + .1, -30)
day(s('e_03a') - .4, s('e_04') - .4, .3); ticks(s('e_03b') + .1, e('e_03b') + .3, .14); street(s('e_04') - .4, s('e_05') - .3, -46); day(s('e_05') - .3, total)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
