"""Assemble narration for the native 9:16 Shorts from APPROVED Amal takes only (0 ElevenLabs credits).

Each entry is one untouched take: trim lead/tail silence, atempo 1.25, join with pauses between takes.
Usage: VOICE_ROOT=<PC videos folder> OUT=<dir> python3 build_audio.py [id ...]
Writes OUT/audio/<id>.m4a and data/<id>.json (line times, caption times, 30 fps voice envelope).
"""
import json, os, subprocess, sys
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = Path(os.environ["VOICE_ROOT"])
OUT = Path(os.environ["OUT"])
SR = 48000
TRIM = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,atempo=1.25")


def decode(path, af="anull"):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-af", af, "-ac", "1", "-ar", str(SR),
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, "f4").copy()


def noise(seconds, lo, hi, seed):
    """Band-limited noise bed, used for soft rain / fan / night air."""
    n = int(seconds * SR)
    f = np.fft.rfftfreq(n, 1 / SR)
    spec = np.fft.rfft(np.random.default_rng(seed).standard_normal(n))
    spec *= np.exp(-((np.log(np.maximum(f, 1)) - np.log((lo * hi) ** .5)) / np.log((hi / lo) ** .5)) ** 2)
    x = np.fft.irfft(spec, n)
    return (x / np.sqrt((x ** 2).mean())).astype("f4")


def db(v):
    return 10 ** (v / 20)


def at_rms(x, level):
    return x * db(level) / np.sqrt((x ** 2).mean())


def caption_times(clip, start, phrases):
    """Give each phrase its share of the VOICED time, so pauses inside a take do not drift the captions."""
    hop = SR // 100
    n = len(clip) // hop
    e = np.sqrt((clip[:n * hop].reshape(n, hop) ** 2).mean(1))
    voiced = np.cumsum(np.maximum(e > e.max() * .045, .02))
    voiced /= voiced[-1]
    size = np.array([len(p.replace("|", " ")) for p in phrases], float)
    edges = np.concatenate([[0], np.cumsum(size) / size.sum()])
    t = [start + float(np.searchsorted(voiced, x)) / 100 for x in edges]
    return [{"start": round(t[i], 3), "end": round(t[i + 1], 3), "lines": p.split("|")} for i, p in enumerate(phrases)]


def main():
    stories = json.loads((HERE / "stories.json").read_text(encoding="utf-8"))
    (OUT / "audio").mkdir(parents=True, exist_ok=True)
    only = set(sys.argv[1:])
    for sid, st in stories.items():
        if only and sid not in only:
            continue
        t, parts, lines, caps = st.get("lead", .1), [], [], []
        for ln in st["lines"]:
            clip = decode(ROOT / st["voice"][ln.get("src", "main")] / f"{ln['id']}.mp3", TRIM)
            dur = len(clip) / SR
            parts.append((t, clip))
            lines.append({"id": ln["id"], "start": round(t, 3), "end": round(t + dur, 3)})
            caps += caption_times(clip, t, ln["cap"])
            t += dur + ln.get("gap", .45)
        total = t - st["lines"][-1].get("gap", .45) + st["tail"]
        voice = np.zeros(int(total * SR) + 1, "f4")
        for s, c in parts:
            i = int(s * SR)
            voice[i:i + len(c)] += c[:len(voice) - i]
        voice = at_rms(voice, -18)
        starts = {l["id"]: l for l in lines}
        mix = voice.copy()
        for b in st["beds"]:
            a = starts[b["from"]]["start"] - .2 if "from" in b else 0
            z = starts[b["to"]]["end"] + .3 if "to" in b else total
            a, z = max(0, a), min(z, total)
            bed = at_rms(noise(z - a, *b["band"], b["seed"]), b["db"])
            k = int(.35 * SR)
            bed[:k] *= np.linspace(0, 1, k); bed[-k:] *= np.linspace(1, 0, k)
            i = int(a * SR)
            m = min(len(bed), len(mix) - i)
            mix[i:i + m] += bed[:m]
        for fx in st.get("fx", []):
            x = decode(ROOT / fx["file"])[:int(fx.get("max", 3) * SR)]
            k = min(len(x), int(.12 * SR)); x[-k:] *= np.linspace(1, 0, k)
            x = at_rms(x, fx["db"])
            i = int((starts[fx["line"]][fx.get("edge", "start")] + fx.get("off", 0)) * SR)
            i = max(0, i); m = min(len(x), len(mix) - i)
            mix[i:i + m] += x[:m]
        hop = SR // 30
        n = len(voice) // hop
        env = np.sqrt((voice[:n * hop].reshape(n, hop) ** 2).mean(1))
        env = np.clip(env / np.percentile(env[env > 0], 92), 0, 1)
        out = OUT / "audio" / f"{sid}.m4a"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af",
                        "loudnorm=I=-14.5:TP=-1.5:LRA=11,alimiter=limit=0.80:level=disabled:attack=5:release=60",
                        "-ar", str(SR), "-ac", "2", "-c:a", "aac", "-b:a", "192k", str(out)],
                       input=mix.tobytes(), check=True)
        data = {"id": sid, "title": st["title"], "duration": round(total, 3), "lines": lines, "caps": caps,
                "env": [round(float(v), 2) for v in env]}
        (HERE / "data" / f"{sid}.json").write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
        print(sid, round(total, 2), [(l["id"], l["start"], l["end"]) for l in lines])


main()
