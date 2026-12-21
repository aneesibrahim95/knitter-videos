"""Prepare exact sentence-boundary timings + lightweight MP3 audio slices for the 3 flagship native 9:16 Shorts.
Uses existing approved Amal Suresh audio ONLY (0 ElevenLabs credits). Zero video encoding!
"""
import json, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
EP_DATA = json.loads((ROOT / "_agents/antigravity/shorts_2026_12_21/work/episodes_cues.json").read_text(encoding="utf-8"))
BASE = Path(__file__).resolve().parent
DATA_DIR = BASE / "data"
AUDIO_OUT = ROOT / "videos/native-shorts-v1/audio"
DATA_DIR.mkdir(parents=True, exist_ok=True)
AUDIO_OUT.mkdir(parents=True, exist_ok=True)

SHORTS = [
    {
        "id": "g06_pravasi_loneliness",
        "ep": "general-06",
        "title": "പ്രവാസി ഒളിപ്പിക്കുന്ന ഒറ്റപ്പെടൽ",
        "subtitle": "Kerala & Gulf · 9:16 Native",
        "ranges": [[88, 97]],
        "tailHold": 2.4,
    },
    {
        "id": "m01_worry_time",
        "ep": "mind-01",
        "title": "രാത്രി ചിന്ത നിർത്താൻ വറി ടൈം",
        "subtitle": "Mind Toolkit · 9:16 Native",
        "ranges": [[53, 54], [63, 65], [69, 76]],
        "tailHold": 2.4,
    },
    {
        "id": "s04_pause_without_ghosting",
        "ep": "series-04",
        "title": "വഴക്കിനിടയിൽ മിണ്ടാതെ പോകരുത്",
        "subtitle": "Relationships · 9:16 Native",
        "ranges": [[80, 88], [91, 91], [106, 107]],
        "tailHold": 2.4,
    },
]

summary = []
for s in SHORTS:
    ep = s["ep"]
    info = EP_DATA[ep]
    cues = info["cues"]
    src_mp4 = ROOT / info["video"]
    t_cur = 0.0
    lines = []
    filters = []
    inputs = ["-i", str(src_mp4)]
    seg_idx = 0

    for a, b in s["ranges"]:
        c0, c1 = cues[a-1], cues[b-1]
        prev_end = cues[a-2]["end"] if a > 1 else 0.0
        next_start = cues[b]["start"] if b < len(cues) else info["duration"]
        pre = min(0.12, max(0.02, (c0["start"] - prev_end) * 0.45)) if a > 1 else min(0.12, c0["start"])
        post = min(0.30, max(0.06, (next_start - c1["end"]) * 0.55)) if b < len(cues) else min(0.45, info["duration"] - c1["end"])
        ss = max(0.0, c0["start"] - pre)
        se = min(info["duration"], c1["end"] + post)
        sd = se - ss
        # Also add tiny natural breath between jumped ranges
        gap = 0.35 if seg_idx > 0 else 0.0
        filters.append(
            f"[0:a]atrim=start={ss:.3f}:end={se:.3f},asetpts=PTS-STARTPTS,"
            f"afade=t=in:st=0:d=0.025,afade=t=out:st={max(0.01, sd-0.06):.3f}:d=0.06,"
            f"aresample=48000,aformat=channel_layouts=stereo"
            f"{f',adelay={int(gap*1000)}|{int(gap*1000)}' if gap > 0 else ''}[a{seg_idx}]"
        )
        t_cur += gap
        for ci in range(a-1, b):
            c = cues[ci]
            lines.append({
                "cue": ci + 1,
                "start": round(t_cur + (c["start"] - ss), 3),
                "end": round(t_cur + (c["end"] - ss), 3),
                "text": c["text"],
            })
        t_cur += sd
        seg_idx += 1

    tail = s["tailHold"]
    concat_in = "".join(f"[a{i}]" for i in range(seg_idx))
    fc = ";".join(filters) + f";{concat_in}concat=n={seg_idx}:v=0:a=1,apad=pad_dur={tail:.3f},loudnorm=I=-14.5:TP=-1.5:LRA=9[outa]"
    out_mp3 = AUDIO_OUT / f"{s['id']}.mp3"
    subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *inputs,
         "-filter_complex", fc, "-map", "[outa]", "-vn", "-c:a", "libmp3lame", "-b:a", "128k", "-ar", "48000", "-ac", "2", str(out_mp3)],
        check=True
    )
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out_mp3)], text=True).strip())
    data = {
        "id": s["id"],
        "ep": ep,
        "title": s["title"],
        "subtitle": s["subtitle"],
        "audioFile": f"audio/{s['id']}.mp3",
        "speechEnd": round(t_cur, 3),
        "duration": round(dur, 3),
        "lines": lines,
    }
    (DATA_DIR / f"{s['id']}.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    summary.append((s["id"], dur, len(lines), out_mp3.stat().st_size / 1024))
    print(f"[AUDIO] {s['id']}: {dur:.2f}s, {len(lines)} lines, {out_mp3.stat().st_size/1024:.0f} KB")
