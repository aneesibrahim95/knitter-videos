import json, subprocess, re
tm = json.load(open('/home/claude/g06/public/timings.json'))
ids = re.findall(r"\['([a-z0-9_]+)', ", open('/home/claude/g06/src/shotlist.tsx').read())
end = tm['end']; starts = [0 if i == 0 else tm[s]['start'] - 0.3 for i, s in enumerate(ids)]
LIB = '/home/claude/aud6/sfx/'
def lufs(f):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', o); return float(m[-1]) if m else -30
L = {}
def gain(name, target):
    if name not in L: L[name] = lufs(LIB + name + '.mp3')
    return max(-30, min(12, target - L[name]))
def T(i, f=0): return tm[i]['start'] + f * tm[i]['dur']
SPLIT = {'h_02','h_05','s_04','s_05','s_06','s_07','s_09','d_10','l_14','o_06','w_01','w_02','e_07'}
DXB = {'d_03','d_11','o_04'}; KER = {'k_06','d_06','d_08','o_02'}; HOME = {'h_01','s_01','d_12','l_02','l_03','l_06','w_04','e_01','e_04'}; AIR = {'s_03'}
AMB = {}
for i, s in enumerate(ids):
    lst = []
    if s in SPLIT: lst += [('amb_acroom', -3), ('amb_night', -3)]
    if s in DXB: lst.append(('amb_acroom', 0))
    if s in KER or s in HOME: lst.append(('amb_night', 0))
    if s in AIR: lst.append(('amb_airport', 0))
    if s == 'l_14': lst.append(('amb_airport', -2))
    AMB[i] = lst
HITS = []
def add(t, n, v=0): HITS.append((t, n, v))
add(T('h_01', 0.75), 'sfx_glasscrack', -2)
for s in ['k_01', 'd_01', 'l_01', 'o_01']: add(T(s) - 0.5, 'sfx_whoosh', -4)
add(T('s_03', 0.5), 'sfx_suitcase', -4); add(T('s_03', 0.85), 'sfx_plane', -4)
add(T('s_05', 0.55), 'sfx_videocall', -4); add(T('l_15', 0.0), 'sfx_videocall', -6)
add(T('d_05', 0.62), 'sfx_stamp', 0)
add(T('l_09', 0.6), 'sfx_glasscrack', -4)
add(T('l_14', 0.4), 'sfx_suitcase', -6); add(T('l_14', 0.6), 'sfx_plane', -6)
add(T('o_06', 0.35), 'sfx_callend', -2)
add(T('o_02', 0.5), 'sfx_strike', -6); add(T('o_05', 0.85), 'sfx_strike', -6); add(T('w_11', 0.9), 'sfx_strike', -6)
for s in ['w_02', 'w_04', 'w_07', 'w_10']: add(T(s) - 0.15, 'sfx_pop', -6)
add(T('e_06', 0.55), 'sfx_reveal', -6)
ins = ['-i', '/home/claude/aud6/voice/voice.wav']; fl = []; lab = ['[0:a]']; k = 1
for i in range(len(ids)):
    s = starts[i]; e = starts[i + 1] + 0.4 if i + 1 < len(ids) else end; d = e - s
    for name, rel in AMB[i]:
        g = gain(name, -32 + rel); ins += ['-stream_loop', '-1', '-i', LIB + name + '.mp3']; fd = min(0.8, d / 2)
        fl.append(f"[{k}:a]atrim=0:{d:.3f},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono,volume={g:.1f}dB,afade=t=in:d={fd:.2f},afade=t=out:st={d-fd:.3f}:d={fd:.2f},adelay={int(s*1000)}[b{k}]")
        lab.append(f'[b{k}]'); k += 1
for t, name, rel in HITS:
    g = gain(name, -24 + rel); ins += ['-i', LIB + name + '.mp3']
    fl.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=mono,volume={g:.1f}dB,adelay={int(max(0,t)*1000)}[h{k}]")
    lab.append(f'[h{k}]'); k += 1
fl.append(''.join(lab) + f"amix=inputs={len(lab)}:normalize=0:duration=first,atrim=0:{end:.3f},alimiter=limit=0.89[out]")
open('/tmp/fg6.txt', 'w').write(';'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex_script', '/tmp/fg6.txt', '-map', '[out]', '-ar', '48000', '-ac', '2', '/home/claude/aud6/mix.wav'], check=True)
print('inputs', k, 'hits', len(HITS))
