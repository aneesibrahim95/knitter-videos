import json, subprocess, re
tm = json.load(open('/home/claude/s03/public/timings.json'))
ids = re.findall(r"\['([a-z0-9_]+)', ", open('/home/claude/s03/src/shotlist.tsx').read())
end = tm['end']; starts = [0 if i == 0 else max(0, tm[s]['start'] - 0.35) for i, s in enumerate(ids)]
LIB = '/home/claude/aud3/sfx/'
def lufs(f):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', o); return float(m[-1]) if m else -30
L = {}
def gain(name, target):
    if name not in L: L[name] = lufs(LIB + name + '.mp3')
    return max(-30, min(12, target - L[name]))
def T(i, f=0): return tm[i]['start'] + f * tm[i]['dur']
AMB = {}
for i, s in enumerate(ids):
    lst = []
    if s in ('s_01', 's_03', 's_05', 's_07', 's_10', 'r_06', 'r_04'): lst.append(('amb_flat', 0))
    if s in ('s_13', 'k1_01', 'k1_04', 'k3_04'): lst.append(('amb_office', -4))
    if s in ('s_09',): lst += [('amb_flat', -4), ('sfx_clock', -6)]
    if s in ('s_16', 'r_08'): lst.append(('amb_night', 0))
    if s in ('a_02', 'e_01'): lst.append(('sfx_heartbeat', -4))
    AMB[i] = lst
HITS = []
def add(t, n, v=0): HITS.append((t, n, v))
add(T('h_01') + 0.1, 'sfx_sent', -2); add(T('h_01', 0.42), 'sfx_buzz', 0)
add(T('h_03', 0.5), 'sfx_alarm', -10)
add(T('s_01') - 2.0, 'sfx_whoosh', -4)
add(T('s_04', 0.05), 'sfx_typing', -4); add(T('s_04', 0.85), 'sfx_sent', -4)
add(T('s_05', 0.62), 'sfx_buzz', 0)
for f in (0.15, 0.45, 0.75): add(T('s_07', f), 'sfx_click', -8)
add(T('s_10', 0.02), 'sfx_door_in', -2); add(T('s_12', 0.6), 'sfx_slam', -4)
add(T('s_13') - 0.3, 'sfx_rewind', -2); add(T('s_14', 0.6), 'sfx_buzz', -6)
for s in ['b_01', 'n_01', 'k1_01', 'k2_01', 'k3_01', 'k4_01', 'w_01', 'a_01', 'p_01', 'm_01', 't_01', 'e_01']: add(T(s) - 0.5, 'sfx_whoosh', -6)
for s in ['n_02', 'n_03', 'n_04']: add(T(s), 'sfx_ping', -8)
add(T('n_05', 0.05), 'sfx_alarm', -12)
add(T('k1_04', 0.45), 'sfx_door_in', -6)
# ball game: catches every 1.1 s of shot time from k2_03 to end of k2_04
si = ids.index('k2_02'); s0 = starts[si]; k = 1
while s0 + k * 1.1 < T('k2_04', 1) + 0.5:
    tt = s0 + k * 1.1
    if tt > T('k2_03'): add(tt, 'sfx_ball', -6)
    k += 1
add(T('k3_08', 0.9), 'sfx_alarm', -12)
for i in range(4): add(T('a_01', 0.45) + i * 0.35, 'sfx_pencil', -8)
add(T('a_11', 0.25), 'sfx_slam', -14); add(T('a_11', 0.8), 'sfx_chime', -6)
add(T('r_01') - 0.3, 'sfx_rewind', -2); add(T('r_02', 0.1), 'sfx_buzz', -2)
add(T('r_08', 0.5), 'sfx_chime', -4)
add(T('p_03', 0.1), 'sfx_sent', -4)
add(T('t_03', 0.1), 'sfx_pencil', -6); add(T('t_03', 0.5), 'sfx_pencil', -6)
add(T('e_02', 0.3), 'sfx_chime', -6)
ins = ['-i', '/home/claude/aud3/voice/voice.wav']; fl = []; lab = ['[0:a]']; k = 1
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
open('/tmp/fg3.txt', 'w').write(';'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex_script', '/tmp/fg3.txt', '-map', '[out]', '-ar', '48000', '-ac', '2', '/home/claude/aud3/mix.wav'], check=True)
print('inputs', k, 'hits', len(HITS))
