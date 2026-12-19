"""Fetch Malayalam auto-captions (word timings) + audio pauses for reference videos.
Run on the PC (YouTube is blocked from the cloud). Needs yt-dlp and ffmpeg on PATH.
Usage: py fetch_delivery.py <outdir>
Writes <outdir>/<id>.json with title, channel, duration, views, words[{t,w}], silences[{s,e}].
Audio is deleted after analysis. No rendering, light CPU."""
import json, os, re, subprocess, sys, glob

TARGETS = [
    # (label, url or "ytsearch1:..." query)
    ("s4m_dopamine", "https://www.youtube.com/watch?v=x7SpV0tEbE0"),
    ("s4m_y_adam", "https://www.youtube.com/watch?v=i3KijJLutIs"),
    ("s4m_ballistic", "https://www.youtube.com/watch?v=X2-b56R3azM"),
    ("vt_personality", "https://www.youtube.com/@vaisakhanthampi/search?query=personality"),
    ("vt_dreams", "https://www.youtube.com/@vaisakhanthampi/search?query=dreams"),
    ("vt_bias", "https://www.youtube.com/@vaisakhanthampi/search?query=cognitive%20bias"),
    ("malluanalyst_sharenting", "https://www.youtube.com/@themalluanalyst/search?query=sharenting"),
    ("alexplain_top", "https://www.youtube.com/@alexplain/search?query=explained"),
    ("jayesh_signs", "https://www.youtube.com/@PsychologistJayesh/search?query=mental%20illness"),
]

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")

def first_id(url):
    if "watch?v=" in url:
        return url.split("watch?v=")[1][:11]
    r = run(["yt-dlp", "--flat-playlist", "--playlist-items", "1", "--print", "id", url])
    ids = [l.strip() for l in r.stdout.splitlines() if re.fullmatch(r"[\w-]{11}", l.strip())]
    return ids[0] if ids else None

def main(out):
    os.makedirs(out, exist_ok=True)
    log = []
    for label, url in TARGETS:
        try:
            vid = first_id(url)
            if not vid:
                log.append(f"{label}: no id"); continue
            w = f"https://www.youtube.com/watch?v={vid}"
            meta = json.loads(run(["yt-dlp", "-J", "--skip-download", w]).stdout or "{}")
            base = os.path.join(out, label)
            run(["yt-dlp", "--skip-download", "--write-auto-subs", "--write-subs", "--sub-langs", "ml.*,ml",
                 "--sub-format", "json3", "-o", base + ".%(ext)s", w])
            subs = glob.glob(base + "*.json3")
            words = []
            if subs:
                j = json.load(open(subs[0], encoding="utf-8"))
                for ev in j.get("events", []):
                    t0 = ev.get("tStartMs", 0)
                    for s in ev.get("segs", []) or []:
                        txt = s.get("utf8", "")
                        if txt.strip():
                            words.append({"t": t0 + s.get("tOffsetMs", 0), "w": txt.strip()})
            run(["yt-dlp", "-f", "worstaudio", "-x", "--audio-format", "wav", "--postprocessor-args",
                 "ffmpeg:-ac 1 -ar 16000", "-o", base + ".audio.%(ext)s", w])
            aud = glob.glob(base + ".audio.*")
            sil = []
            if aud:
                r = run(["ffmpeg", "-hide_banner", "-i", aud[0], "-af", "silencedetect=noise=-32dB:d=0.18", "-f", "null", "-"])
                s = None
                for line in r.stderr.splitlines():
                    m = re.search(r"silence_start: ([\d.]+)", line)
                    if m: s = float(m.group(1))
                    m = re.search(r"silence_end: ([\d.]+)", line)
                    if m and s is not None:
                        sil.append({"s": s, "e": float(m.group(1))}); s = None
                for a in aud: os.remove(a)
            json.dump({"label": label, "id": vid, "title": meta.get("title"), "channel": meta.get("channel"),
                       "duration": meta.get("duration"), "views": meta.get("view_count"),
                       "caption_kind": "auto/manual json3" if subs else "none",
                       "words": words, "silences": sil},
                      open(base + ".json", "w", encoding="utf-8"), ensure_ascii=False)
            log.append(f"{label}: {vid} words={len(words)} silences={len(sil)} title={meta.get('title')}")
        except Exception as e:
            log.append(f"{label}: ERROR {e}")
    open(os.path.join(out, "_log.txt"), "w", encoding="utf-8").write("\n".join(log))
    print("\n".join(log))

if __name__ == "__main__":
    main(sys.argv[1])
