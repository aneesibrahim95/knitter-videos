import json, subprocess, re
def run(proj, lib, AMBMAP, HITLIST, out):
    tm = json.load(open(f'/home/claude/{proj}/public/timings.json'))
    ids = re.findall(r"\['([a-z0-9_]+)', ", open(f'/home/claude/{proj}/src/shotlist.tsx').read())
    end = tm['end']; starts = [0 if i == 0 else tm[s]['start'] - 0.3 for i, s in enumerate(ids)]
    L = {}
    def lufs(f):
        o = subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
        m = re.findall(r'I:\s+(-?[\d.]+) LUFS', o); return float(m[-1]) if m else -30
    def gain(n, t):
        if n not in L: L[n] = lufs(lib + n + '.mp3')
        return max(-30, min(12, t - L[n]))
    def T(i, f=0): return tm[i]['start'] + f * tm[i]['dur']
    ins = ['-i', f'/home/claude/audio_{proj}/voice/voice.wav']; fl = []; lab = ['[0:a]']; k = 1
    for i, s in enumerate(ids):
        st = starts[i]; e = starts[i+1] + 0.4 if i+1 < len(ids) else end; d = e - st
        for name, rel in AMBMAP.get(s, []):
            g = gain(name, -32 + rel); ins += ['-stream_loop','-1','-i',lib+name+'.mp3']; fd = min(0.8, d/2)
            fl.append(f"[{k}:a]atrim=0:{d:.3f},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono,volume={g:.1f}dB,afade=t=in:d={fd:.2f},afade=t=out:st={d-fd:.3f}:d={fd:.2f},adelay={int(st*1000)}[b{k}]")
            lab.append(f'[b{k}]'); k += 1
    nh = 0
    for sid, f, name, rel in HITLIST:
        t = T(sid, f) if f >= 0 else T(sid) + f
        g = gain(name, -24 + rel); ins += ['-i', lib+name+'.mp3']
        fl.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=mono,volume={g:.1f}dB,adelay={int(max(0,t)*1000)}[h{k}]")
        lab.append(f'[h{k}]'); k += 1; nh += 1
    fl.append(''.join(lab) + f"amix=inputs={len(lab)}:normalize=0:duration=first,atrim=0:{end:.3f},alimiter=limit=0.89[out]")
    fg = f'/tmp/fg_{proj}.txt'; open(fg,'w').write(';'.join(fl))
    subprocess.run(['ffmpeg','-v','error','-y']+ins+['-filter_complex_script',fg,'-map','[out]','-ar','48000','-ac','2',out],check=True)
    print(proj, 'inputs', k, 'hits', nh, 'shots', len(ids))
