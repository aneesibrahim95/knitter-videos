"""Quiet, scene-matched sound effects for film-love-01 (NO music, voice-first mix).

    python episodes/film-love-01/sfx.py <voice dir with voice.wav and timings.json>

Writes sfx.wav and mix.wav. Every sound is anchored to narration IDs in timings.json.
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(sys.argv[1])
SR = 48000
q = json.loads((D / 'timings.json').read_text())
total = q['z_03'][1] + 6.3  # matches HOLD_FL in art/scenes.js
out = np.zeros(int(total * SR) + SR, np.float32)
rng = np.random.default_rng(96)
db = lambda x: 10 ** (x / 20)
s = lambda k: q[k][0]
e = lambda k: q[k][1]

def band(x, lo, hi):
    n = 1 << (len(x) - 1).bit_length()
    f = np.fft.rfftfreq(n, 1 / SR) + 1e-6
    gain = 1 / np.sqrt((1 + (lo / f) ** 4) * (1 + (f / hi) ** 4))
    return np.fft.irfft(np.fft.rfft(x, n) * gain, n)[:len(x)]

def level(x, rms_db):
    return x * db(rms_db) / (np.sqrt(np.mean(x ** 2)) + 1e-9)

def t_(d):
    return np.arange(max(1, int(d * SR))) / SR

def edge(x, a=.35, b=.35):
    n = len(x)
    a, b = min(int(a * SR), n // 2), min(int(b * SR), n // 2)
    x = x.copy()
    if a > 0: x[:a] *= np.linspace(0, 1, a)
    if b > 0: x[n - b:] *= np.linspace(1, 0, b)
    return x

def put(at, x):
    i = max(0, int(at * SR))
    if i >= len(out): return
    x = x[:len(out) - i]
    out[i:i + len(x)] += x.astype(np.float32)

def peak(x, p):
    return x * db(p) / (np.abs(x).max() + 1e-9)

# --- Ambience beds (subtle, ~-40 to -48 dBFS RMS so voice stays ~-15 LUFS crisp) ---
def rain_car(a, b, lv=-41):
    if b <= a: return
    t = t_(b - a)
    hiss = level(band(rng.standard_normal(len(t)), 450, 3200), lv)
    cabin = level(band(rng.standard_normal(len(t)), 55, 190), lv - 2)
    put(a, edge(hiss + cabin, .5, .5))

def cafe(a, b, lv=-45):
    if b <= a: return
    t = t_(b - a)
    murmur = level(band(rng.standard_normal(len(t)), 140, 1200), lv)
    put(a, edge(murmur, .5, .5))

def quiet_night(a, b, lv=-48):
    if b <= a: return
    t = t_(b - a)
    room = level(band(rng.standard_normal(len(t)), 60, 380), lv)
    put(a, edge(room, .6, .6))

def day_room(a, b, lv=-47):
    if b <= a: return
    t = t_(b - a)
    air = level(band(rng.standard_normal(len(t)), 120, 1000), lv)
    put(a, edge(air, .5, .5))

# --- Motivated one-shots ---
def phone_ring(at, n=1, p=-29):
    for i in range(n):
        t = t_(.42)
        tone = (np.sin(2 * np.pi * 440 * t) + 0.6 * np.sin(2 * np.pi * 480 * t)) * 0.5
        put(at + i * .75, peak(edge(tone, .03, .05), p))

def tap(at, p=-32, f=880):
    t = t_(.06)
    put(at, peak(np.sin(2 * np.pi * f * t) * np.exp(-t * 75), p))

# --- Scene timeline tied strictly to narration IDs ---
rain_car(0, s('h_04') - .2)
phone_ring(0.15, 1, -30)
quiet_night(s('h_04') - .2, s('h_06') - .2)
rain_car(s('h_06') - .2, s('a_01') - .3)

day_room(s('a_01') - .3, s('a_04') - .3, -46)
cafe(s('a_04') - .3, s('a_05') - .2, -45)
rain_car(s('a_05') - .2, s('b_01') - .3)

cafe(s('b_01') - .3, s('b_05a') - .2, -45)
day_room(s('b_05a') - .2, s('b_06') - .2, -47)
cafe(s('b_06') - .2, s('c_01') - .3, -45)

rain_car(s('c_01') - .3, s('c_07') - .2)
phone_ring(s('c_03') - .35, 1, -29)
quiet_night(s('c_07') - .2, s('c_09a') - .2)
day_room(s('c_09a') - .2, s('d_01') - .3, -48)

cafe(s('d_01') - .3, s('e_04') - .3, -44)
quiet_night(s('e_04') - .3, s('e_06') - .2)
day_room(s('e_06') - .2, s('f_01') - .3, -47)

quiet_night(s('f_01') - .3, s('p_01') - .4, -44)

cafe(s('p_01') - .4, s('p_04') - .2, -44)
quiet_night(s('p_04') - .2, s('p_09a') - .2)
cafe(s('p_09a') - .2, s('p_12a') - .3, -44)
quiet_night(s('p_12a') - .3, s('q_01') - .3, -46)

quiet_night(s('q_01') - .3, s('q_04a') - .2, -47)
day_room(s('q_04a') - .2, s('q_05') - .2, -47)
cafe(s('q_05') - .2, s('g_01a') - .3, -46)

day_room(s('g_01a') - .3, s('g_13a') - .2, -46)
quiet_night(s('g_13a') - .2, s('z_01') - .3, -47)
for i in range(3): tap(s('g_13a') + .8 + i * .35, -31, 1020)

rain_car(s('z_01') - .3, s('z_02') - .3, -43)
quiet_night(s('z_02') - .3, total, -47)

out = out[:int(total * SR)]
with wave.open(str(D / 'sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())

subprocess.run([
    'ffmpeg', '-v', 'error', '-y', '-i', D / 'voice.wav', '-i', D / 'sfx.wav',
    '-filter_complex', '[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,alimiter=limit=0.80:level=disabled:attack=5:release=60[o]',
    '-map', '[o]', D / 'mix.wav'
], check=True)

v = out[np.abs(out) > 0]
print('sfx peak dBFS', round(20 * np.log10(np.abs(out).max() + 1e-9), 1), 'rms', round(20 * np.log10(np.sqrt(np.mean(v ** 2)) + 1e-9), 1))
