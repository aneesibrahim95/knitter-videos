"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/general-22/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_02b'][1] + 6.3  # HOLD22 in art/scenes.js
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

def engine(a, b, p=-37):
    """A small motorbike that comes closer and stops."""
    n = int((b - a) * SR); t = np.arange(n) / SR
    put(a, edge(level(band(rng.standard_normal(n), 60, 500) * (1 + .8 * np.sin(2 * np.pi * 27 * t)), p) * np.linspace(.3, 1, n), .3, .35))
def train(a, b, p=-37):
    """Wheels over the rail joints, two beats at a time."""
    n = int((b - a) * SR); put(a, edge(level(band(rng.standard_normal(n), 50, 350), p), .8, .8)); x = a + .5
    while x < b - .5: step(x, -34); step(x + .17, -36); x += .95
def chime(at):
    for i, f in enumerate((659, 523, 784)):
        t = t_(.7); put(at + i * .38, peak(edge(np.sin(2 * np.pi * f * t) * np.exp(-t * 4), .01, .1), -29))
def glass(at, p=-33): clank(at, p); tap(at, p, 1900)

# The unsent message
day(0, s('h_03') - .3, 0, -48); ticks(.3, e('h_01'), .1); msg(s('h_02') + (s('h_03') - s('h_02')) * .62, -32)
night(s('h_04') - .4, s('h_07') - .35, .5); tap(s('h_07') + .05, -32, 420)
# The station
night(s('d_01') - .8, s('d_03') - .4, .6); train(s('d_01') - .8, s('d_01') + 2.5, -45); day(s('d_03') - .4, s('d_07') - .4, .3); [page(s('d_06') - .3 + i * (s('d_07') - s('d_06')) * .17) for i in (1, 2, 3)]
chime(s('d_07') - .3); night(s('d_07') - .4, s('d_12') - .35, .5); train(s('d_12') - .35, s('l_02') - .3, -38)
# After the train left
night(s('l_02') - .3, s('l_05') - .6, .5); day(s('l_05') - .6, s('l_08') - .4, .6); engine(s('l_05') - .5, s('l_05') + 1.2); day(s('l_08') - .4, s('l_10') - .35, .2)
night(s('l_10') - .35, s('w_01') - .8, .5); ticks(s('l_10') - .3, s('l_10') + 1.5, .5); W = s('w_01') - .8 - s('l_14') + .4; tap(s('l_14') - .4 + W * .6, -28, 260)
[msg(s('l_13') - .35 + i * .45, -37) for i in range(4)]
# Who needs love more
[tap(s('w_03') + i * .08, -38, 1200) for i in range(16)]; [page(s('w_04') + i * (s('w_05a') - s('w_04')) / 12) for i in range(0, 12, 2)]
night(s('w_05a') - .4, s('w_05b') - .3, .4); night(s('w_07b') - .3, s('w_07d') - .35, .3); [tap(s('w_08a') - .3 + i * .16, -38, 700) for i in range(5)]; page(s('w_08b') - .2)
night(s('w_10') - .35, s('w_11') - .35, .3); X = s('w_11') - s('w_10'); ticks(s('w_10') - .3, s('w_10') + X * .24, .12); ticks(s('w_10') + X * .44, s('w_10') + X * .56, .08); ticks(s('w_10') + X * .58, s('w_10') + X * .76, .12)
X = s('w_13b') - s('w_13a'); [tap(s('w_13a') + X * f, -34, 900) for f in (.5, .62, .8)]; X = s('w_14') - s('w_13b'); [tap(s('w_13b') + X * f, -34, 900) for f in (.45, .6, .78)]
X = s('w_15b') - s('w_15a'); tap(s('w_15a') - .4 + X * .42, -28, 260); night(s('w_15b') - .35, s('w_16') - .5, .5); X = s('t_01') - s('w_18b'); tap(s('w_18b') - .3 + X * .53, -28, 260)
# The evening of the list
day(s('t_01') - .8, s('t_10') - .4, .2); X = s('t_04') - s('t_03'); [whoosh(s('t_03') - .3 + X * f, .3, -35, 900, 4000) for f in (.05, .22, .52, .72)]; msg(s('t_04') + .2, -30)
X = e('t_05') - s('t_05'); ticks(s('t_05') + X * .45, e('t_05') - .1, .1); ticks(s('t_07'), e('t_07') + .3, .15); buzz(s('t_08') - .3, 2, -28)
night(s('t_12') - .5, s('p_01') - .8, .6); engine(s('t_12') - .4, s('t_12') - .5 + (s('t_13') - s('t_12')) * .72); glass(s('t_13') + .8); glass(s('t_17') + .3, -36)
# What changed
night(s('p_01') - .8, s('p_04') - .5, .5); X = s('p_03') - s('p_02'); [page(s('p_02') - .2 + i * X * .22) for i in range(4)]
day(s('p_04') - .5, s('g_01') - .8, .7); page(s('p_06') - .1); page(s('p_06') + .3); X = s('p_08a') - s('p_07'); tap(s('p_07') - .3 + X * .62, -30, 1300)
# For the viewer
[tap(s(k) - .15, -31, 520) for k in ('g_02', 'g_06', 'g_09', 'g_16a')]; X = s('g_05') - s('g_04'); msg(s('g_04') + X * .5, -32); buzz(s('g_05') + (s('g_06') - s('g_05')) * .36, 1, -33)
day(s('g_06') - .5, s('g_08') - .4, .3); night(s('g_08') - .4, s('g_09') - .5, .4); glass(s('g_08') + .7); glass(s('g_08') + 1.1); night(s('g_10') - .35, s('g_11') - .4, .4); day(s('g_11') - .4, s('g_12a') - .3, .7)
night(s('g_16a') - .6, s('g_20') - .35, .3); [msg(s('g_17') - .4 + .6 * i, -35) for i in range(1, 6)]; X = s('g_17') - s('g_16b'); [tap(s('g_16b') - .3 + X * .62 * i / 5, -36, 1300) for i in range(1, 5)]; tap(s('g_16b') - .3 + X * .64, -30, 300)
X = s('e_01') - .7 - s('g_20') + .35; [tap(s('g_20') + .25 + X * .24 + X * .06 * i, -33, 1050) for i in range(5)]
# Close
night(s('e_01') - .7, s('e_02a') - .5, .6); train(s('e_01') - .7, s('e_01') + 2, -45); day(s('e_02a') - .5, total, .6); ticks(s('e_02b'), s('e_02b') + 1, .1)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
