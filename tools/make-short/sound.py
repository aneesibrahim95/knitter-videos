"""Small sound kit for Shorts: synthesised here, so it costs nothing. The voice always stays on top."""
import json, subprocess, wave
from pathlib import Path
import numpy as np

SR = 48000

class Sound:
    def __init__(self, folder, tail=1.5):
        self.dir = Path(folder)
        self.lines = json.loads((self.dir / 'timings.json').read_text())
        self.total = max(b for _, b in self.lines.values()) + tail
        self.out = np.zeros(int(self.total * SR), np.float32)
        self.rng = np.random.default_rng(7)

    def start(self, line): return self.lines[line][0]
    def end(self, line): return self.lines[line][1]

    def put(self, at, x):
        i = max(0, int(at * SR)); x = x[:max(0, len(self.out) - i)]
        self.out[i:i + len(x)] += x.astype(np.float32)

    def noise(self, seconds, low, high):
        n = int(seconds * SR); f = np.fft.rfftfreq(n, 1 / SR) + 1e-6
        gain = 1 / np.sqrt((1 + (low / f) ** 4) * (1 + (f / high) ** 4))
        return np.fft.irfft(np.fft.rfft(self.rng.standard_normal(n)) * gain, n)

    def bed(self, a, b, low, high, db):
        x = self.noise(b - a, low, high); x *= 10 ** (db / 20) / np.sqrt(np.mean(x ** 2))
        k = min(len(x) // 2, int(.35 * SR)); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k)
        self.put(a, x)

    def tap(self, at, pitch=900, db=-30):
        t = np.arange(int(.09 * SR)) / SR
        self.put(at, np.sin(2 * np.pi * pitch * t) * np.exp(-t * 60) * 10 ** (db / 20))

    def whoosh(self, at, seconds=.6, low=200, high=1800, db=-28):
        x = self.noise(seconds, low, high) * np.hanning(int(seconds * SR)) ** 2
        self.put(at, x * 10 ** (db / 20) / np.abs(x).max())

    def save(self):
        with wave.open(str(self.dir / 'sfx.wav'), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
            w.writeframes((np.clip(self.out, -1, 1) * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', self.dir / 'voice.wav', '-i', self.dir / 'sfx.wav', '-filter_complex',
                        f'[0]apad[v];[v][1]amix=2:duration=shortest:normalize=0,loudnorm=I=-14.5:TP=-1.5:LRA=11,aresample={SR},'
                        'alimiter=limit=0.80:level=disabled:attack=5:release=60[o]', '-map', '[o]', self.dir / 'mix.wav'], check=True)
