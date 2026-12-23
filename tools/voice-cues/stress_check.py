"""Which word did the voice stress? Compares pitch, loudness and length of each word in a clip.

    from stress_check import rank;  rank('h_07.mp3', [('സജിയും', .24, .69), ...])

Word times come from the ElevenLabs result ("words"). A word stands out when its pitch peak rises above the falling line of the
sentence, it is louder than its neighbours, and it is long for its spelling. The score is a relative guide, not a verdict:
a native ear decides. Needs ffmpeg and numpy.
"""
import subprocess, unicodedata
import numpy as np
SR = 16000

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 's16le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def track(x, hop=160, win=640):
    """Pitch (Hz, nan when unvoiced) and level (dB) every 10 ms."""
    f0, db = [], []
    for i in range(0, len(x) - win, hop):
        s = x[i:i + win]; s = s - s.mean()
        db.append(20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-6))
        n = 2 * win; a = np.fft.irfft(np.abs(np.fft.rfft(s * np.hanning(win), n)) ** 2)[:win]
        lo, hi = SR // 320, SR // 65
        k = lo + int(np.argmax(a[lo:hi]))
        f0.append(SR / k if db[-1] > -38 and a[k] > .42 * a[0] else np.nan)
    f0 = np.array(f0)
    med = np.nanmedian(f0)
    f0[(f0 > med * 1.9) | (f0 < med * .52)] = np.nan      # octave slips
    return f0, np.array(db)

def syllables(w):
    """Rough Malayalam count: every letter that is not killed by a virama carries a vowel."""
    c = [ch for ch in w if 'ഀ' <= ch <= 'ൿ']
    letters = sum(unicodedata.category(ch) == 'Lo' and not 'ൺ' <= ch <= 'ൿ' for ch in c)
    return max(1, letters - c.count('്') + (w.rstrip('.,?!').endswith('്')))

def rank(path, words):
    f0, db = track(load(path))
    rows = []
    for w, a, b in words:
        i, j = int(a * 100), max(int(b * 100), int(a * 100) + 3)
        p, l = f0[i:j], db[i:j]
        p = p[~np.isnan(p)]
        rows.append([w.strip('.,?!'), (a + b) / 2, 12 * np.log2(np.percentile(p, 90) / 100) if len(p) > 3 else np.nan,
                     np.percentile(l, 90), (b - a) / syllables(w)])
    t = np.array([r[1] for r in rows]); P, L, D = (np.array([r[k] for r in rows], float) for k in (2, 3, 4))
    ok = ~np.isnan(P)
    fall = np.polyfit(t[ok], P[ok], 1) if ok.sum() > 3 else [0, np.nanmean(P)]
    if fall[0] > 0: fall = [0, np.nanmean(P)]
    z = lambda v: (v - np.nanmean(v)) / (np.nanstd(v) + 1e-6)
    rise = np.where(ok, P - np.polyval(fall, t), np.nan)
    D[-1] = min(D[-1], np.mean(D[:-1])) if len(D) > 1 else D[-1]   # the last word is always drawn out
    score = np.nan_to_num(z(rise)) * .5 + z(L) * .3 + z(D) * .2
    return sorted(((round(float(s), 2), r[0], round(float(q), 1)) for s, r, q in zip(score, rows, rise)), reverse=True)
