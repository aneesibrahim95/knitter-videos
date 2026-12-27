"""Turn an adult's recording of one of Aadi's lines into a small child's voice (setting K2, approved 25 Dec 2026).

    pip install numpy librosa pyworld soundfile "setuptools<81"
    python episodes/pravasi-03/kid_voice.py <recording> <out.wav> [median pitch in Hz, default 320]

Uses one microphone channel only. The WORLD vocoder rebuilds the voice, so no copies overlap (an earlier
overlap-based pitch tool gave a flanger). Give the take speed 1 in speeds.json: the pace is already set here.
"""
import subprocess, sys
import librosa, numpy as np, pyworld as pw, soundfile as sf

SR, SIZE, SPEED = 48000, 1.32, 1.12  # SIZE raises the resonances, as a smaller head does
src, out = sys.argv[1:3]
target = float(sys.argv[3]) if len(sys.argv) > 3 else 320
raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', src, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
x = np.frombuffer(raw, '<f4').reshape(-1, 2)[:, 0].astype(np.float64)
_, (a, b) = librosa.effects.trim(x, top_db=38)
x = x[max(0, a - 1500):b + 3000]
f, t = pw.harvest(x, SR, f0_floor=90, f0_ceil=420, frame_period=5)
f = pw.stonemask(x, f, t, SR)
spec, noise = pw.cheaptrick(x, f, t, SR), pw.d4c(x, f, t, SR)
bins = np.arange(spec.shape[1])
stretch = lambda m: np.stack([np.interp(np.minimum(bins / SIZE, bins[-1]), bins, r) for r in m]).copy(order='C')
z = pw.synthesize(f * target / np.median(f[f > 0]), stretch(spec), stretch(noise), SR, 5 / SPEED)
sf.write(out, z / np.abs(z).max() * .8, SR)
print(out, round(len(z) / SR, 2), 's, pitch x', round(target / np.median(f[f > 0]), 2))
