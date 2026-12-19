import json, subprocess, sys, os
sys.path.insert(0,'/home/claude/k01'); from gaps import GAPS
clips='/home/claude/aud/voice/clips'; out='/home/claude/aud/voice'; tsv='/mnt/project-files/scripts/kerala-01_locked-houses/narration.tsv'
rows=[l.rstrip("\n").split("\t",1) for l in open(tsv,encoding="utf-8") if "\t" in l]
os.makedirs(out+"/_w",exist_ok=True)
def dur(f): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
def sil(sec):
    p=f"{out}/_w/sil_{int(round(sec*1000))}.wav"
    if not os.path.exists(p):
        subprocess.run(["ffmpeg","-v","error","-y","-f","lavfi","-t",f"{sec:.3f}","-i","anullsrc=r=48000:cl=mono","-c:a","pcm_s16le",p],check=True)
    return p
t=0.0; tim={}; parts=[]; sheet=[]
for sid,text in rows:
    gap=GAPS.get(sid,0.6); w=f"{out}/_w/{sid}.wav"
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{clips}/{sid}.mp3","-af",
      "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,atempo=1.25,aformat=sample_rates=48000:channel_layouts=mono:sample_fmts=s16","-c:a","pcm_s16le",w],check=True)
    d=dur(w); parts+=[sil(gap),w]; t+=gap
    tim[sid]={"start":round(t,3),"dur":round(d,3)}; sheet.append(f"{int(t//60):02d}:{t%60:04.1f}  {sid}  {text}"); t+=d
HOLD=15.0; parts.append(sil(HOLD)); tim["end"]=round(t+HOLD,3)
lst=f"{out}/_w/list.txt"; open(lst,"w").write("".join(f"file '{p}'\n" for p in parts))
subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",lst,"-c","copy",f"{out}/_w/raw.wav"],check=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{out}/_w/raw.wav","-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","48000","-ac","1",f"{out}/voice.wav"],check=True)
json.dump(tim,open(f"{out}/timings.json","w"),indent=1); json.dump(tim,open('/home/claude/k01/public/timings.json','w'),indent=1)
open(f"{out}/listen_sheet.txt","w",encoding="utf-8").write("\n".join(sheet)+"\n")
print(f"{len(rows)} sentences, speech+pauses {t:.1f}s, total {tim['end']}s")
