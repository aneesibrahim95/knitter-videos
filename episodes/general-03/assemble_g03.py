"""General 03 voice assembly: 1.25x speech, natural pauses (not divided), 15 s end hold.
py assemble_g03.py <clips_dir> <narration.tsv> <shots.json> <out_dir>"""
import json, subprocess, sys, os
clips, tsv, shots_path, out = sys.argv[1:5]
shots = json.load(open(shots_path, encoding="utf-8"))
dg = shots.get("default_gap", 0.6)
rows = [l.rstrip("\n").split("\t", 1) for l in open(tsv, encoding="utf-8") if "\t" in l]
os.makedirs(out + "/_w", exist_ok=True)
def dur(f): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
def sil(sec):
    p = f"{out}/_w/sil_{int(round(sec*1000))}.wav"
    if not os.path.exists(p):
        subprocess.run(["ffmpeg","-v","error","-y","-f","lavfi","-t",f"{sec:.3f}","-i","anullsrc=r=48000:cl=mono","-c:a","pcm_s16le",p],check=True)
    return p
t = 0.0; tim = {}; parts = []; sheet = []
for k, (sid, text) in enumerate(rows):
    sid = sid.strip()
    gap = shots.get(sid, {}).get("gap", 0.6 if k == 0 else dg)
    w = f"{out}/_w/{sid}.wav"
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{clips}/{sid}.mp3","-af",
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,"
        "atempo=1.25,aformat=sample_rates=48000:channel_layouts=mono:sample_fmts=s16","-c:a","pcm_s16le",w],check=True)
    d = dur(w); parts += [sil(gap), w]; t += gap
    tim[sid] = {"start": round(t,3), "dur": round(d,3)}
    sheet.append(f"{int(t//60):02d}:{t%60:04.1f}  {sid}  {text}"); t += d
HOLD = 15.0
parts.append(sil(HOLD)); tim["end"] = round(t + HOLD, 3)
lst = f"{out}/_w/list.txt"
open(lst,"w",encoding="utf-8").write("".join(f"file '{os.path.abspath(p)}'\n".replace("\\","/") for p in parts))
raw = f"{out}/_w/raw.wav"
subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",lst,"-c","copy",raw],check=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",raw,"-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","48000","-ac","1",f"{out}/voice.wav"],check=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{out}/voice.wav","-c:a","aac","-b:a","192k",f"{out}/voice.m4a"],check=True)
json.dump(tim, open(f"{out}/timings.json","w"), indent=1)
open(f"{out}/listen_sheet.txt","w",encoding="utf-8").write("\n".join(sheet)+"\n")
print(f"{len(rows)} sentences, speech+pauses {t:.1f} s, total with hold {tim['end']} s")
