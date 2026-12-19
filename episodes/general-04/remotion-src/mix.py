import json, subprocess, re, sys
L = json.loads("{" + open('/tmp/lufs.txt').read().strip().rstrip(',') + "}")
tm = json.load(open('/home/claude/g04/public/timings.json'))
ids = re.findall(r"\['(\w_\d\d)', ", open('/home/claude/g04/src/shotlist.tsx').read())
end = tm['end']
starts = [0 if i == 0 else tm[s]['start'] - 0.35 for i, s in enumerate(ids)]
LIB = '/home/claude/sfxlib/all/'
def gain(name, target):
    return max(-30, min(12, target - L[name]))
# ambience per shot (same order as SHOTS), (name, rel volume dB)
N, K, D, R = 'amb_house_night', 'amb_kitchen', 'amb_dusk', 'amb_room'
AMB = [
 [(N, 0)], [(N, 0), ('amb_backwater', -4)], [], [(N, 0)],                    # S01 S02 S03 S04
 [('amb_morning', -2)], [(R, -3)], [(K, 0)], [(D, 0)], [(N, 0)], [(N, -2)],   # S05..S10
 [], [], [(N, 0)], [(R, -4)], [('amb_lake_day', -6)], [],                     # CH1 S11 S12 S13 S14 S15
 [], [(D, 0)], [('amb_morning', -3)], [], [], [(N, -2)],                       # CH2 S16 S17 S18 S19 S20
 [], [(N, 0)], [(N, 0)], [],                                                   # CH3 S21 S22 S23
 [], [], [(R, -3)], [(N, 0)], [(R, -4)], [(R, -3)],                            # CH4 S24..S28
 [], [(N, 0)], [(K, 0)], [],                                                   # CH5 S29 S30 S31
 [], [], [(N, -2)], [(D, 0)],                                                  # CH6 S32 S33 S34
]
assert len(AMB) == len(ids), (len(AMB), len(ids))
def T(i, f=0): return tm[i]['start'] + f * tm[i]['dur']
HITS = []
def add(t, n, v=0): HITS.append((t, n, v))
for s in ['k_01', 'r_01', 'w_01', 'f_01', 'e_01', 't_01']: add(T(s) - 0.6, 'sfx_whoosh', -4)
add(T('h_02', 0.1), 'sfx_steps', -4); add(T('h_03', 0.1), 'sfx_steps', -4); add(T('h_04', 0.4), 'sfx_door', 0)
add(T('h_07', 0.4), 'sfx_reveal', -2)
add(T('s_04', 0.1), 'sfx_ladle', -2); add(T('s_04', 0.7), 'sfx_cooker', -8); add(T('s_05', 0.5), 'sfx_plates', -6)
add(T('s_06'), 'sfx_scooter', -4); add(T('s_06', 0.4), 'sfx_steps', -4); add(T('s_07', 0.1), 'sfx_paper_in', -2)
add(T('s_09') - 0.3, 'sfx_steps', -4); add(T('s_11', 0.35), 'sfx_door', -2); add(T('s_11', 0.75), 'sfx_door', -4)
add(T('k_02', 0.4), 'sfx_pencil', -2); add(T('k_04', 0.2), 'sfx_pencil', -3); add(T('k_05'), 'sfx_steps', -4); add(T('k_05', 0.5), 'sfx_paper_in', -3)
add(T('k_07', 0.3), 'sfx_whoosh', -6); add(T('k_11', 0.4), 'sfx_creak', -6); add(T('k_12', 0.5), 'sfx_reveal', -3)
add(T('r_03', 0.1), 'sfx_steps', -6); add(T('r_04', 0.2), 'sfx_steps', -5); add(T('r_05'), 'sfx_ladle', -6)
add(T('r_07', 0.6), 'sfx_pop', -4); add(T('r_08', 0.3), 'sfx_pop', -6); add(T('r_09', 0.2), 'sfx_counter', -4)
add(T('r_10', 0.4), 'sfx_pop', -4); add(T('r_11', 0.4), 'sfx_crack', -2); add(T('r_13', 0.45), 'sfx_pencil', -2)
add(T('w_02'), 'sfx_steps', -4); add(T('w_04', 0.1), 'sfx_steps', -4); add(T('w_05', 0.6), 'sfx_door', -3)
add(T('w_06', 0.3), 'sfx_steps', -4); add(T('w_06', 0.75), 'sfx_door', 0); add(T('w_07', 0.6), 'sfx_phone_tap', -4)
add(T('f_02', 0.55), 'sfx_reveal', -4); add(T('f_04'), 'sfx_plates', -8); add(T('f_06', 0.4), 'sfx_stamp', -6)
add(T('f_07', 0.5), 'sfx_paper_in', -2); add(T('f_12', 0.6), 'sfx_crack', -4); add(T('f_15', 0.2), 'sfx_reveal', -5)
add(T('e_02', 0.3), 'sfx_steps', -5); add(T('e_04', 0.2), 'sfx_ladle', -4); add(T('e_04', 0.6), 'sfx_laugh', -6)
add(T('e_06', 0.55), 'sfx_reveal', -4); add(T('t_06', 0.3), 'sfx_pencil', -4)
ins = ['-i', '/home/claude/aud/voice/voice.wav']; fl = []; lab = ['[0:a]']; k = 1
for i, lst in enumerate(AMB):
    s = starts[i]; e = starts[i + 1] + 0.4 if i + 1 < len(ids) else end
    d = e - s
    for name, rel in lst:
        g = gain(name, -32 + rel)
        ins += ['-stream_loop', '-1', '-i', LIB + name + '.mp3']
        fd = min(0.8, d / 2)
        fl.append(f"[{k}:a]atrim=0:{d:.3f},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono,volume={g:.1f}dB,afade=t=in:d={fd:.2f},afade=t=out:st={d-fd:.3f}:d={fd:.2f},adelay={int(s*1000)}[b{k}]")
        lab.append(f'[b{k}]'); k += 1
for t, name, rel in HITS:
    g = gain(name, -24 + rel)
    ins += ['-i', LIB + name + '.mp3']
    fl.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=mono,volume={g:.1f}dB,adelay={int(max(0,t)*1000)}[h{k}]")
    lab.append(f'[h{k}]'); k += 1
fl.append(''.join(lab) + f"amix=inputs={len(lab)}:normalize=0:duration=first,atrim=0:{end:.3f},alimiter=limit=0.89[out]")
open('/tmp/fg.txt', 'w').write(';'.join(fl))
cmd = ['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex_script', '/tmp/fg.txt', '-map', '[out]', '-ar', '48000', '-ac', '2', '/home/claude/aud/mix.wav']
subprocess.run(cmd, check=True)
print('inputs', k, 'hits', len(HITS))
