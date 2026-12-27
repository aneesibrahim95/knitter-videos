"""Quiet, motivated sound effects, synthesised here (no paid generation, no music), then mixed under the voice.

    python episodes/pravasi-01/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Times are tied to narration line ids, so a redone line moves its sounds with it.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1]); SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['e_09'][1] + 6.3  # HOLD in art/scenes.js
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

night(0, s('d_01') - .5); call_end(e('h_05') + .5)
day(s('d_01') - .5, s('d_03') - .3); street(s('d_03') - .3, s('d_04') - .3)
street(s('d_04') - .3, s('d_05') - .3); day(s('d_05') - .3, s('d_07') - .3); street(s('d_07') - .3, s('d_08') - .3); whoosh(s('d_07') + .25, 1.7, -22, 60, 700); horn(s('d_07') + .5)
day(s('d_08') - .3, s('d_09') - .3); scooter(s('d_08'), s('d_09') - .3, -36, 30, 48); street(s('d_09') - .3, s('d_09') + 1.75); scooter(s('d_09') - .3, s('d_09') + 1.9, -34, 46, 50); day(s('d_09') + 1.75, s('d_10') - .3)
street(s('d_10') - .3, s('d_12') - .5, -44); scooter(s('d_10') - .3, s('d_12') - .5, -39, 44, 44)
street(s('d_12') - .5, s('d_14') - .4); whoosh(e('d_13') - .6, 1.3, -27)
night(s('d_14') - .4, s('w_01') - .7, .35); plate(s('d_15') + .5); plate(s('d_15') + 3)
buzz(s('c_01') - .4, 4); call_end(e('c_10') + .1)
day(s('w_01') - .7, s('w_08') - .3); [tap(s('w_02') + x) for x in (.4, 1, 1.6, 2.3, 3.1)]; [tap(s('w_03') + x, -30, 240) for x in (.9, 1.7, 2.6)]
scooter(s('w_06'), s('w_06') + 2.2, -40, 46, 34); [tap(s('w_08') + x, -31, 500) for x in (2.6, 3.3, 4.0)]
day(s('w_08') - .3, s('t_01') - .7, 0); night(s('t_01') - .7, s('t_02') - .4, .3); ticks(s('t_01') - .2, s('t_01') + 1.4, .22)
day(s('t_02') - .4, s('t_03') - .3); shutter(s('t_02') + 1.95); day(s('t_03') - .3, s('t_04') - .3, 0); msg(s('t_03') - .1); day(s('t_04') - .3, s('r_01') - .6, 0); buzz(s('t_04'), 1, -31)
day(s('r_01') - .6, s('p_01') - .7, 0); ticks(s('r_02'), s('r_02') + 2.4, .42); page(s('r_04') - .2)
night(s('p_01') - .7, s('g_01') - .7, .4); page(s('p_01') + .6); horn(s('p_04') + 1.6, 420, .25, -34); horn(s('p_04') + 2.1, 380, .3, -34); plate(s('p_12') + .6); plate(s('p_12') + 3)
day(s('g_01') - .7, s('g_09') - .3, 0); page(s('g_02') + 1.7); day(s('g_06') - .3, s('g_07') - .3); [tap(s('g_08') + x, -29, 300) for x in (.1, 1.0, 1.9)]
street(s('g_09') - .3, s('g_10') - .3, -45); day(s('g_10') - .3, s('g_13') - .3, 0); sizzle(s('g_10') - .3, s('g_11') - .3); shutter(s('g_11') - .15); msg(s('g_11') + .25); msg(s('g_11') + 1.75); sizzle(s('g_12') - .3, s('g_13') - .3, -36)
day(s('g_13') - .3, s('g_15') - .3, 0); [msg(s('g_13') + 3.4 + x, -30) for x in (.1, .8, 1.5, 2.3)]; street(s('g_15') - .3, s('g_17') - .3); ticks(s('g_16') - .1, s('g_16') + 1.4, .11); msg(e('g_16') + .1)
day(s('g_17') - .3, s('g_20') - .3, 0); night(s('g_20') - .3, s('g_22') - .5, .3)
day(s('g_22') - .5, s('g_25') - .3, 0); page(s('g_22') + .7); night(s('g_25') - .3, s('e_01') - .7, 1.6, -43)
day(s('e_01') - .7, s('e_04') - .5); whoosh(s('e_01') - .2, 1, -32, 300, 2500); whoosh(s('e_01') + .9, 1, -32, 300, 2500); msg(s('e_02') + .1); ticks(s('e_03'), e('e_03'), .11)
night(s('e_04') - .5, s('e_07a') - .6, .4); day(s('e_07a') - .6, s('e_08') - .4, 0); ticks(s('e_07b') - .4, e('e_07b') + .2, .13)
night(s('e_08') - .4, s('e_09') - .3); day(s('e_09') - .3, total)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav', '-filter_complex',
                '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', D / 'mix.wav'], check=True)
v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max()), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2))), 1))
