import json, subprocess, re
tm = json.load(open('/home/claude/k01/public/timings.json'))
ids = re.findall(r"\['([a-z0-9_]+)', ", open('/home/claude/k01/src/shotlist.tsx').read())
end = tm['end']; starts = [0 if i == 0 else tm[s]['start'] - 0.3 for i, s in enumerate(ids)]
LIB = '/home/claude/aud/sfx/'
def lufs(f):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', o); return float(m[-1]) if m else -30
L = {}
def gain(name, target):
    if name not in L: L[name] = lufs(LIB + name + '.mp3')
    return max(-30, min(12, target - L[name]))
def T(i, f=0): return tm[i]['start'] + f * tm[i]['dur']
OUT = {'h_01','h_02','h_04','k_06','s_01','s_09','m_11','m_12','o_03','e_01','e_07'}
IN = {'s_05','s_07','s_08','m_14','o_02','w_08','w_11','e_04'}
CALL = {'s_03','o_04','o_05','e_03','m_02'}
CAMPUS = {'m_03','m_04','m_06','m_07'}
AMB = {}
for i, s in enumerate(ids):
    lst = []
    if s in OUT: lst.append(('amb_crickets', 0))
    if s in IN: lst.append(('amb_emptyhouse', 0))
    if s in CALL: lst += [('amb_emptyhouse', -4)]
    if s in CAMPUS: lst.append(('amb_campus', -2))
    AMB[i] = lst
HITS = []
def add(t, n, v=0): HITS.append((t, n, v))
add(T('h_03', 0.62), 'sfx_strike', -4)
for s in ['k_01', 's_01', 'm_01', 'o_01', 'w_01', 'e_01']: add(T(s) - 0.5, 'sfx_whoosh', -4)
add(T('k_02', 0.5), 'sfx_reveal', -6); add(T('k_04', 0.55), 'sfx_pop', -6); add(T('k_05', 0.45), 'sfx_pop', -6)
add(T('s_04', 0.1), 'sfx_paper_in', -4); add(T('s_04', 0.15), 'sfx_pencil', -6)
for f in [0.55, 0.65, 0.75, 0.85]: add(T('s_08', f), 'sfx_switch', -2)
add(T('s_06', 0.65), 'sfx_ping', -8)
add(T('m_03', 0.6), 'sfx_rustle', -6); add(T('m_06', 0.72), 'sfx_scale', -6); add(T('m_09', 0.78), 'sfx_stamp', -2)
add(T('m_10', 0.5), 'sfx_pencil', -6); add(T('m_12', 0.0), 'sfx_plane', -8); add(T('m_13', 0.42), 'sfx_stamp', -4)
add(T('o_04', 0.0) - 0.2, 'sfx_ring', -4); add(T('e_03', 0.0) - 0.2, 'sfx_ring', -6)
add(T('o_05', 0.85), 'sfx_strike', -6); add(T('o_07', 0.3), 'sfx_scale', -6)
for s in ['w_02', 'w_05', 'w_08', 'w_11']: add(T(s) - 0.15, 'sfx_pop', -6)
add(T('w_03', 0.15), 'sfx_pencil', -6); add(T('w_10', 0.55), 'sfx_door', -8)
for f in [0.1]: add(T('w_12', f), 'sfx_switch', -4)
add(T('w_14', 0.65), 'sfx_reveal', -6); add(T('e_04', 0.1), 'sfx_switch', -4); add(T('e_06', 0.6), 'sfx_reveal', -6)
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
open('/tmp/fgk.txt', 'w').write(';'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex_script', '/tmp/fgk.txt', '-map', '[out]', '-ar', '48000', '-ac', '2', '/home/claude/aud/mix.wav'], check=True)
print('inputs', k, 'hits', len(HITS))
