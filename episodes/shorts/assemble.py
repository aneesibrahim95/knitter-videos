import json,csv,subprocess,sys,os
SRC="/mnt/user-data/uploads/Youtube project/videos/shorts/src"
V="/mnt/project-files/videos"; PF="/mnt/project-files"
NEW=sys.argv[2] if len(sys.argv)>2 else "/home/claude/shorts/voice_new"
W="/home/claude/shorts/work"
spec=json.load(open("/home/claude/shorts/spec.json"))
def p(s): return s.replace("SRC",SRC).replace("V/",V+"/").replace("PF/",PF+"/")
newtext={r[0]:r[1] for r in csv.reader(open(PF+"/videos/shorts/new_lines.tsv"),delimiter="\t") if r}
def run(c): subprocess.run(c,check=True,capture_output=True)
def dur(f): return float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout)
VF="scale=1920:1080,fps=30,format=yuv420p"
def build(sid):
    s=spec[sid]; src=p(s["src"]); off=s["off"]
    tim=json.load(open(p(s["tim"]))); txt={r[0]:r[1] for r in csv.reader(open(p(s["tsv"])),delimiter="\t") if r}
    # group consecutive old lines into ranges
    segs=[]
    for L in s["lines"]:
        if L.startswith("N:"): segs.append({"new":L[2:],"lines":[L[2:]]}); continue
        a=tim[L]["start"]-off; b=a+tim[L]["dur"]
        if segs and "new" not in segs[-1] and 0<=a-segs[-1]["b"]<1.6: segs[-1]["b"]=b; segs[-1]["lines"].append(L)
        else: segs.append({"a":a,"b":b,"lines":[L]})
    d=f"{W}/{sid}"; os.makedirs(d,exist_ok=True); parts=[]; cues=[]; t=0.0; ctaStart=None
    for i,g in enumerate(segs):
        out=f"{d}/p{i:02d}.mp4"
        if "new" in g:
            # freeze frame from the neighbouring old segment
            nb=segs[i+1] if i+1<len(segs) and "a" in segs[i+1] else segs[i-1]
            ft=nb["a"]+0.1 if nb is segs[min(i+1,len(segs)-1)] else nb["b"]-0.1
            run(["ffmpeg","-y","-ss",f"{ft:.3f}","-i",src,"-frames:v","1",f"{d}/f{i}.png"])
            mp3=f"{NEW}/{g['new']}.mp3"
            run(["ffmpeg","-y","-i",mp3,"-af","atempo=1.25,loudnorm=I=-15:TP=-1.5,aresample=48000,apad=pad_dur=0.45","-ac","2","-ar","48000",f"{d}/n{i}.wav"])
            nd=dur(f"{d}/n{i}.wav")+0.05
            if i==len(segs)-1: nd+=1.2
            run(["ffmpeg","-y","-loop","1","-i",f"{d}/f{i}.png","-i",f"{d}/n{i}.wav","-t",f"{nd:.3f}","-vf",VF,"-c:v","libx264","-preset","veryfast","-crf","18","-c:a","aac","-b:a","192k","-ar","48000","-ac","2","-af","apad",out])
            D=dur(out); lines=[(g["new"],newtext[g["new"]],0.0,D-0.45-(1.2 if i==len(segs)-1 else 0))]
            if g["new"].endswith("cta"): ctaStart=t
        else:
            a=max(0,g["a"]-0.12); b=g["b"]+0.35
            run(["ffmpeg","-y","-ss",f"{a:.3f}","-i",src,"-t",f"{b-a:.3f}","-vf",VF,"-af",f"afade=t=in:d=0.04,afade=t=out:st={b-a-0.08:.3f}:d=0.08","-c:v","libx264","-preset","veryfast","-crf","18","-c:a","aac","-b:a","192k","-ar","48000","-ac","2",out])
            D=dur(out); lines=[(L,txt[L],tim[L]["start"]-off-a,tim[L]["start"]-off-a+tim[L]["dur"]) for L in g["lines"]]
        for (lid,tx,s0,e0) in lines: cues.append({"id":lid,"text":tx,"start":round(t+s0,3),"end":round(t+e0,3)})
        parts.append(out); t+=D
    with open(f"{d}/list.txt","w") as f: f.writelines(f"file '{x}'\n" for x in parts)
    run(["ffmpeg","-y","-f","concat","-safe","0","-i",f"{d}/list.txt","-c:v","copy","-af","loudnorm=I=-14:TP=-1.5:LRA=11","-c:a","aac","-b:a","192k","-ar","48000",f"{d}/center.mp4"])
    D=dur(f"{d}/center.mp4")
    json.dump({"id":sid,"title":s["title"],"dur":D,"cta":ctaStart,"cues":cues},open(f"{d}/cues.json","w"),ensure_ascii=False,indent=1)
    print(sid,round(D,1),"s, cta at",ctaStart)
for sid in (sys.argv[1].split(",") if len(sys.argv)>1 and sys.argv[1]!="all" else spec): build(sid)
