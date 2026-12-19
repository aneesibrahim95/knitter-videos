import json, subprocess, re
tm = json.load(open('/home/claude/g05v/public/timings.json'))
ids = re.findall(r"\['([a-z0-9_]+)', ", open('/home/claude/g05v/src/shotlist.tsx').read())
end = tm['end']; starts = [0 if i == 0 else tm[s]['start'] - 0.3 for i, s in enumerate(ids)]
LIB = '/home/claude/aud5/sfx/'
def lufs(f):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', o); return float(m[-1]) if m else -30
L = {}
def gain(name, target):
    if name not in L: L[name] = lufs(LIB + name + '.mp3')
    return max(-30, min(12, target - L[name]))
def T(i, f=0): return tm[i]['start'] + f * tm[i]['dur']
# ambience: night room shots get the night bed; cold rooms get clock; heartbeat under flooding
AMB = {}
for i, s in enumerate(ids):
    lst = []
    if s in ('h_01','h_02','h_06','s_01','s_03','s_04','s_05','s_06','s_07','k1_06','k2_02','k2_04','k3_02','a_01','a_03','a_05','a_07','a_10','a_13','e_01'): lst.append(('amb_night', 0))
    if s in ('s_08','k4_02','k4_06'): lst += [('amb_night', -4), ('sfx_clock', -6)]
    if s == 'k4_04': lst.append(('sfx_heartbeat', 0))
    AMB[i] = lst
HITS = []
def add(t, n, v=0): HITS.append((t, n, v))
for k, f in [('h_01', 0.0), ('h_01', 0.18), ('h_01', 0.36), ('h_01', 0.54)]: add(T(k) + 0.15 + [0, 0.55, 1.1, 1.65][int(f / 0.18)], 'sfx_thud', -6)
for s in ['n_01', 'k1_01', 'k2_01', 'k3_01', 'k4_01', 'r_01', 'm_01']: add(T(s) - 0.5, 'sfx_whoosh', -4)
add(T('s_03', 0.4), 'sfx_pills', -2); add(T('s_04') - 0.2, 'sfx_scooter', -4)
for f in (0.25, 0.62, 0.82): add(T('s_05', f), 'sfx_whoosh', -6); add(T('s_05', f) + 0.35, 'sfx_thud', -4)
for f in (0.3, 0.62): add(T('s_06', f), 'sfx_whoosh', -6); add(T('s_06', f) + 0.35, 'sfx_thud', -4)
add(T('s_07', 0.5), 'sfx_whoosh', -6)
add(T('s_08', 0.45), 'sfx_door_shut', 0)
add(T('k4_02', 0.05), 'sfx_door_shut', -2)
for i in range(12): add(T('k4_06', 0.02 + i * 0.06), 'sfx_brick', -8)
add(T('a_01') - 0.2, 'sfx_rewind', -2); add(T('a_02') - 0.2, 'sfx_scooter', -6)
add(T('a_05', 0.55), 'sfx_chime', -6); add(T('a_13', 0.45), 'sfx_chime', -4); add(T('m_07', 0.4), 'sfx_chime', -6)
ins = ['-i', '/home/claude/aud5/voice/voice.wav']; fl = []; lab = ['[0:a]']; k = 1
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
open('/tmp/fg5.txt', 'w').write(';'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex_script', '/tmp/fg5.txt', '-map', '[out]', '-ar', '48000', '-ac', '2', '/home/claude/aud5/mix.wav'], check=True)
print('inputs', k, 'hits', len(HITS))
