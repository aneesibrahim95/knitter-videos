"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/pravasi-03/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_05'][1] + 6.3  # HOLD3 in art/scenes.js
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
def beep(at, f=1050, p=-36):
    t = t_(.11); put(at, peak(edge(np.sin(2 * np.pi * f * t), .01, .02), p))
def step(at, p=-33):
    n = int(.09 * SR); put(at, peak(band(rng.standard_normal(n), 70, 420) * np.exp(-np.arange(n) / 700), p))
def steps(a, b, gap=.3, p=-33):
    while a < b: step(a, p); a += gap
def gate(at):
    """An iron gate: a short creak, then the latch."""
    t = t_(.7); f = 520 + 160 * np.sin(2 * np.pi * 1.3 * t)
    put(at, peak(edge(np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .6 * np.sin(2 * np.pi * 31 * t)), .1, .2), -37)); clank(at + .75)
def clank(at, p=-30):
    t = t_(.3); put(at, peak(sum(np.sin(2 * np.pi * f * t) for f in (640, 1510, 2730)) * np.exp(-t * 24), p))
def roll(a, b, p=-41):
    """Toy car or suitcase wheels on tiles."""
    n = int((b - a) * SR); t = np.arange(n) / SR
    put(a, edge(level(band(rng.standard_normal(n), 250, 2200) * (1 + .5 * np.sin(2 * np.pi * 14 * t)), p), .15, .25))
def ratchet(a, b):
    while a < b: tap(a, -35, 1900); a += .075

# The gate
day(0, s('d_01') - .8); roll(.1, 2.5); steps(.2, 2.5, .42); steps(3.1, 4.1, .16, -31); whoosh(s('h_04') + .5, 1.4, -34, 80, 500)
# Two years earlier
[page(s('d_01') - .35 + i * .28) for i in range(6)]; day(s('d_01') - .8, s('d_03') - .3, .4)
street(s('d_03') - .3, s('d_04') - .4, -43); ratchet(s('d_03') + .3, s('d_03') + .9); clank(s('d_03') + 1.6, -33); ratchet(s('d_03') + 2.3, s('d_03') + 2.9)
night(s('d_04') - .4, s('d_10') - .4, .5); buzz(s('d_06') - .1, 2, -30); steps(s('d_08') - .3, s('d_08') + .2, .13, -32); steps(s('d_08') + 1.05, s('d_08') + 1.9, .13, -32); roll(s('d_09'), e('d_09'), -45)
day(s('d_10') - .4, s('d_12') - .4, .3); night(s('d_12') - .4, s('l_01') - .7, .2); whoosh(s('d_12') + 2.5, 1.6, -29, 50, 320)
# The first days of leave
day(s('l_01') - .7, s('l_05') - .4); steps(s('l_04') - .2, s('l_04') + .5, .15, -31); night(s('l_05') - .4, s('l_08') - .4); steps(s('l_07') + .3, s('l_07') + 1.6, .45, -36)
day(s('l_08') - .4, s('c_01') - .6, .6); tap(s('l_09') + 1.5, -26, 180)
# The quarrel, then why
day(s('c_01') - .6, s('w_01') - .7, 0); day(s('w_01') - .7, s('w_06') - .4, .3); [tap(s('w_02') - .1 + x, -34, 600) for x in (0, .7, 1.5)]; ticks(s('w_05') + 2.2, s('w_05') + 4.8, .32)
night(s('w_06') - .4, s('w_07') - .4, .4); day(s('w_07') - .4, s('w_09') - .3, 0); [tap(s('w_07') + .6 + i * .42, -35, 700) for i in range(7)]; tap(s('w_08'), -31, 500)
night(s('w_09') - .3, s('t_05') - .5, .5); roll(s('w_09'), e('w_09'), -43); steps(s('w_10') - .3, s('w_10') + .4, .13, -33); steps(s('t_01') - .8, s('t_01') + .6, .4, -36)
# The toy car
day(s('t_05') - .5, s('p_01') - .7, .7); steps(s('t_05') - .4, s('t_05') + 1.3, .45, -35); [tap(s('t_06') + x, -34, 1300) for x in (.5, 1.4, 2.3, 3.4)]
steps(s('t_10') - .2, s('t_10') + 1.8, .3, -34); tap(s('t_10') + 2.1, -31, 1100); steps(s('t_10') + 2.4, s('t_10') + 3.2, .35, -34); tap(s('t_13') + .9, -29, 1400); roll(s('t_14') - .2, e('t_14') + .4, -40)
# Slowly
day(s('p_01') - .7, s('p_06') - .5, .8); [tap(s('p_02') + .1 + i * .62, -32, 420) for i in range(5)]; gate(s('p_03') + .7); steps(s('p_03') + 1.8, s('p_03') + 3.6, .42, -35); steps(s('p_04') + .3, s('p_04') + 1.7, .15, -30)
night(s('p_06') - .5, s('g_01') - .7, .5); buzz(s('p_07') - .1, 1, -31)
# For the viewer
day(s('g_01') - .7, s('g_02') - .3, .4); night(s('g_02') - .3, s('g_07') - .3, .4); buzz(s('g_02') + .1, 2, -29); ticks(s('g_02') + 1.2, s('g_02') + 3.2, .35)
steps(s('g_06') + .6, s('g_06') + 1.4, .13, -33); tap(s('g_06') + 2.4, -31, 700)
day(s('g_07') - .3, s('g_11') - .3, .3); whoosh(s('g_07') + 1.6, .9, -33, 60, 400); [tap(s('g_08') + 1.8 + i * .4, -38, 2100) for i in range(7)]; page(s('g_10') + 2)
night(s('g_11') - .3, s('g_12') - .3, .5); day(s('g_12') - .3, s('g_17') - .4, .4); [tap(s('g_13') + .6 + i, -32, 420) for i in range(4)]; steps(s('g_13') + 2.7, s('g_13') + 4.3, .32, -34); steps(s('g_14'), s('g_14') + 1.4, .3, -34)
day(s('g_17') - .4, s('g_18') - .3, 0); day(s('g_18') - .3, s('g_21') - .3); [whoosh(s('g_20') + x, .4, -37, 600, 4000) for x in (.2, 1.3, 2.4, 3.5)]; day(s('g_21') - .3, s('g_22') - .3, 0); day(s('g_22') - .3, s('e_01') - .7)
# Close
msg(s('e_01') + 1.9); ticks(s('e_02'), e('e_02'), .13); msg(e('e_02') + .3, -30); day(s('e_03a') - .4, s('e_04') - .4, 0); ticks(s('e_03b') + .3, e('e_03c'), .14); day(s('e_04') - .4, s('e_05') - .3, 0); day(s('e_05') - .3, total)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
