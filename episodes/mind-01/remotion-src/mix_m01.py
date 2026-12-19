import json, subprocess, re
tm = json.load(open('/home/claude/m01/public/timings.json'))
ids = re.findall(r"\['([a-z0-9_]+)', ", open('/home/claude/m01/src/shotlist.tsx').read())
end = tm['end']; starts = [0 if i == 0 else tm[s]['start'] - 0.3 for i, s in enumerate(ids)]
LIB = '/home/claude/sfxlib/'
def lufs(f):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', o); return float(m[-1]) if m else -30
L = {}
def gain(name, target):
    if name not in L: L[name] = lufs(LIB + name + '.mp3')
    return max(-30, min(12, target - L[name]))
def T(i, f=0): return tm[i]['start'] + f * tm[i]['dur']
BED = {'h_01','h_02','h_03','h_05','s_05','s_06','s_09','w_06','w_08','w_10','t_12','e_04','e_06','e_09'}
DUSK = {'s_01','t_11','e_01'}; DAY = {'s_04'}; HOUSE = {'s_03'}; PAPER = {'t_06','t_09','p_02','p_03','p_04','p_08','p_09','e_03'}
AMB = {}
for i, s in enumerate(ids):
    lst = []
    if s in BED: lst += [('amb_fan', 0), ('amb_night', -4)]
    if s in DUSK: lst.append(('amb_dusk', 0))
    if s in DAY: lst.append(('amb_morning', 0))
    if s in HOUSE: lst.append(('amb_room', -2))
    if s in PAPER: lst.append(('amb_room', -6))
    AMB[i] = lst
HITS = []
def add(t, n, v=0): HITS.append((t, n, v))
add(0.45, 'sfx_lamp', -2)
for s in ['w_01', 't_01', 'p_01', 'k_01']: add(T(s) - 0.5, 'sfx_whoosh', -4)
add(T('h_03', 0.4), 'sfx_ticks', -4); add(T('w_06', 0.0), 'sfx_ticks', -6)
add(T('h_04', 0.6), 'sfx_reveal', -6)
for f in (0.0, 0.33, 0.66): add(T('s_06', f), 'sfx_paper_in', -6)
add(T('s_09', 0.15), 'sfx_stamp', -2)
add(T('w_04', 0.45), 'sfx_stamp', -4)
add(T('w_10', 0.35), 'sfx_warn', -8)
add(T('w_11', 0.75), 'sfx_strike', -6)
add(T('w_12', 0.6), 'sfx_paper_in', -4)
for s in ['t_07', 't_09', 't_11']: add(T(s) - 0.15, 'sfx_pop', -6)
add(T('t_07', 0.45), 'sfx_pencil', -6); add(T('t_10', 0.45), 'sfx_pencil', -6)
add(T('p_02', 0.1), 'sfx_rustle', -6); add(T('p_03', 0.3), 'sfx_pencil', -6)
add(T('p_05', 0.3), 'sfx_pencil', -6); add(T('p_06', 0.4), 'sfx_pencil', -6); add(T('p_07', 0.45), 'sfx_pencil', -4)
add(T('p_09', 0.15), 'sfx_unfold', -4); add(T('e_03', 0.8), 'sfx_unfold', -4)
add(T('e_04', 0.6), 'sfx_paper_in', -6)
add(T('e_08', 0.3), 'sfx_reveal', -6)
ins = ['-i', '/home/claude/aud/voice/voice.wav']; fl = []; lab = ['[0:a]']; k = 1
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
open('/tmp/fgm.txt', 'w').write(';'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex_script', '/tmp/fgm.txt', '-map', '[out]', '-ar', '48000', '-ac', '2', '/home/claude/aud/mix.wav'], check=True)
print('inputs', k, 'hits', len(HITS))
