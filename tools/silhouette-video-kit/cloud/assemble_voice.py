"""Join per-sentence clips into one narration track and write sentence timings.

    python3 assemble_voice.py clips_dir narration.tsv shots.json out_dir

shots.json (optional keys per sentence id): {"s05": {"gap": 0.8}, ...}
Default gap before a sentence: 0.3 s; first sentence 0.6 s. Use 0.5 before a reveal, 0.8-1.2 before a new chapter.
Outputs: out_dir/voice.wav (48 kHz mono) and out_dir/timings.json {id: {start, dur}} plus "end".
"""
import json, subprocess, sys, os
clips, tsv, shots_path, out = sys.argv[1:5]
shots = json.load(open(shots_path)) if os.path.exists(shots_path) else {}
ids = [l.split("\t", 1)[0].strip() for l in open(tsv, encoding="utf-8") if "\t" in l]
os.makedirs(out, exist_ok=True)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
t = 0.0; tim = {}; inputs = []; filt = ""; n = 0
for k, sid in enumerate(ids):
    gap = shots.get(sid, {}).get("gap", 0.6 if k == 0 else 0.3)
    w = f"{out}/_{sid}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{clips}/{sid}.mp3", "-af",
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,"
        "aformat=sample_rates=48000:channel_layouts=mono", w], check=True)
    d = dur(w); t += gap; tim[sid] = {"start": round(t, 3), "dur": round(d, 3)}; t += d
    inputs += ["-f", "lavfi", "-t", str(gap), "-i", "anullsrc=r=48000:cl=mono", "-i", w]
    filt += f"[{n}:a][{n+1}:a]"; n += 2
tail = 1.5
inputs += ["-f", "lavfi", "-t", str(tail), "-i", "anullsrc=r=48000:cl=mono"]; filt += f"[{n}:a]"; n += 1
subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", filt + f"concat=n={n}:v=0:a=1[o]",
                "-map", "[o]", f"{out}/voice.wav"], check=True)
tim["end"] = round(t + tail, 3)
json.dump(tim, open(f"{out}/timings.json", "w"), indent=1)
print(f"{len(ids)} sentences, {tim['end']} s")
