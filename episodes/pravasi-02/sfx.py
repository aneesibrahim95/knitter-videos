"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/pravasi-02/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_06'][1] + 6.3  # HOLD in art/scenes.js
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
def scooter(a, b, lv=-36, f0=34, f1=46):
    t = t_(b - a); f = np.linspace(f0, f1, len(t)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(ph * k) / k for k in (1, 2, 3, 5, 7)) + .4 * band(rng.standard_normal(len(t)), 200, 900) * (1 + np.sin(ph)) / 2
    put(a, edge(level(x, lv), .3, .5))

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
def shutter(at):
    for i in (0, .07):
        n = int(.03 * SR); put(at + i, peak(band(rng.standard_normal(n), 1500, 7000) * np.exp(-np.arange(n) / 350), -24))
def whoosh(at, d=1.3, p=-26, lo=80, hi=900):
    n = int(d * SR); put(at, peak(band(rng.standard_normal(n), lo, hi) * np.hanning(n) ** 2, p))
def sizzle(a, b, p=-40):
    n = int((b - a) * SR); x = band(rng.standard_normal(n), 3000, 9000) * (.6 + .4 * (rng.random(n) > .995)); put(a, edge(level(x, p)))
def plate(at):
    t = t_(.25); put(at, peak(sum(np.sin(2 * np.pi * f * t) for f in (2100, 3370, 4900)) * np.exp(-t * 30), -33))
def horn(at, f=420, d=.35, p=-28):
    t = t_(d); put(at, peak(edge(np.sign(np.sin(2 * np.pi * f * t)) + np.sign(np.sin(2 * np.pi * f * 1.26 * t)), .02, .05), p))
def page(at):
    whoosh(at, .22, -31, 900, 5000)
def ticks(a, b, step=.12):
    while a < b: tap(a, -36, 1500); a += step

def water(a, b, lv=-34, close=1):
    """The running tap: hiss plus a wandering gurgle. close=0 is the same tap heard through the door."""
    n = int((b - a) * SR); t = np.arange(n) / SR
    hiss = band(rng.standard_normal(n), 500 if close else 150, 6500 if close else 700)
    gurgle = band(rng.standard_normal(n), 180, 520) * (1 + .7 * np.sin(2 * np.pi * 3.1 * t + 2 * np.sin(2 * np.pi * .7 * t)))
    put(a, edge(level(hiss + .8 * gurgle, lv), .12, .18))
def drip(at, p=-30):
    t = t_(.12); f = 900 + 1500 * t / .12; put(at, peak(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 32), p))
def beep(at, f=1050, p=-36):
    t = t_(.11); put(at, peak(edge(np.sin(2 * np.pi * f * t), .01, .02), p))
def ward(a, b):
    street(a, b, -48)
    x = a + .8
    while x < b - .3: beep(x, 880, -42); x += 1.9
def shop(a, b):
    street(a, b, -45); beep(a + .7); beep(a + 1.6)
def auto(a, b, lv=-35):
    scooter(a, b, lv, 27, 30)
def bell(at):
    t = t_(1.6); put(at, peak(sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((1180, 3), (2360, 5), (3190, 8))), -33))

# Opening: the tap is the first sound, muffled outside the door, and stops when she answers
water(0, s('h_02') - .3); water(s('h_02') - .3, s('h_03') - .3, -40, 0); water(s('h_03') - .3, s('h_04') + .15); buzz(s('h_03') - .1, 3)
night(s('h_04'), s('h_10') - .4, .3); night(s('h_11') - .4, s('d_01') - .7, .4); call_end(s('h_11') + .7)
day(s('h_10') - .4, s('h_11') - .4, 0)
# Three months earlier
page(s('d_01') - .1); page(s('d_01') + .25); page(s('d_01') + .6); day(s('d_01') - .7, s('d_03') - .3); shop(s('d_03') - .3, s('d_04') - .3); plate(s('d_04') + .6); plate(s('d_04') + 1.7)
day(s('d_04') - .3, s('d_06a') - .2, 0); shop(s('d_06a') - .2, s('d_08') - .3); day(s('d_08') - .3, s('f_01') - .7, 0)
# The fever night
night(s('f_01') - .7, s('f_03') - .3); auto(s('f_03') - .3, s('f_04') - .2); ward(s('f_04') - .3, s('f_07') - .5)
day(s('f_07') - .5, s('f_10') - .5); bell(s('f_10') - .2); night(s('f_10') - .5, s('f_14') - .4, .8)
m = s('f_14') - .4; water(m, m + (s('w_01') - .7 - m) / 2); night(m + (s('w_01') - .7 - m) / 2, s('w_01') - .7, .3)
# Why nobody knows
day(s('w_01') - .7, s('w_02') - .3); plate(s('w_02') + .5); plate(s('w_03') + .9); plate(s('w_03') + 2.6); day(s('w_02') - .3, s('w_05') - .3, 0)
[page(s('w_05') + x) for x in (0, .5, 1.0, 1.5)]; [tap(s('w_05') + 2.75 + i * .26, -33, 500) for i in range(9)]; day(s('w_05') - .3, s('w_07') - .3, 0)
night(s('w_07') - .3, s('w_08') - .3, .3); day(s('w_08') - .3, s('w_09') - .3, 0); shop(s('w_09') - .3, s('w_10') - .3); night(s('w_10') - .3, s('t_01') - .7)
# The truth
buzz(s('t_01') - .3, 2); day(s('t_01') - .7, s('t_09') - .5, .5); water(s('t_03a') - .2, s('t_04') - .3, -42, 0); night(s('t_09') - .5, s('p_01') - .7, .4)
# The next fever
night(s('p_01') - .7, s('p_02') - .3); auto(s('p_02') - .3, s('p_03') - .2); night(s('p_03') - .3, s('g_01') - .7, .4)
x = s('p_07') + .1
while x < s('g_01') - .8: drip(x); x += 1.5
# For the viewer
day(s('g_01') - .7, s('g_05') - .3, 0); tap(s('g_02') + 1.4, -30, 500); tap(s('g_03') + .4, -30, 500); tap(s('g_03') + .9, -30, 500)
night(s('g_05') - .3, s('g_07') - .3, .3); ticks(s('g_06a') + .1, e('g_06b'), .13); whoosh(s('g_07') + 1.3, .8, -32, 200, 2000); day(s('g_07') - .3, s('g_11') - .3, 0)
shop(s('g_11') - .3, s('g_12a') - .2); ticks(s('g_11') + 1.4, s('g_11') + 2.8, .35); ticks(s('g_12a'), e('g_12b'), .13); night(s('g_13') - .3, s('g_15') - .3, .4); [tap(s('g_14') + 1 + i * .4, -31, 600) for i in range(3)]
day(s('g_15') - .3, s('g_17') - .3); day(s('g_17') - .3, s('g_22') - .3, 0); [tap(s('g_19') + .2 + i * .2, -36, 300) for i in range(14)]
[beep(s('g_21') + 1.6 + i * .42, 700 + 90 * i, -31) for i in range(5)]; night(s('g_22') - .3, s('g_23') - .3, .4); [beep(s('g_23') + 3.1 + i * .42, 700 + 90 * i, -31) for i in range(3)]
# Close
msg(s('e_01') + 2.8); ticks(s('e_02'), e('e_02'), .13); msg(s('e_03') - .1, -30); night(s('e_03') - .3, s('e_04a') - .5, .4); day(s('e_04a') - .5, s('e_05') - .4, 0); ticks(s('e_04b') - .4, e('e_04b') + .2, .13); day(s('e_05') - .4, total)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
