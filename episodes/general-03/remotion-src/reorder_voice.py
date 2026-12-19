# Reorder the G03 cold open in voice.wav: hook sentence c_12 first (11 Dec 2026).
# usage (in C:\videos\g03): py reorder_voice.py   -> backs up public/voice.wav to public/voice_v1.wav
import wave, shutil, os
M = {"c_12": [28.292, 0.3, 7.348], "c_01": [0.6, 8.548, 0.981], "c_02": [2.181, 10.129, 2.676], "c_03": [5.457, 13.405, 1.67], "c_04": [7.727, 15.675, 1.523], "c_05": [10.25, 18.198, 0.979], "c_06": [11.829, 19.777, 2.341], "c_07": [15.17, 23.118, 0.561], "c_08": [16.331, 24.279, 0.637], "c_09": [17.568, 25.516, 2.514], "c_10": [20.682, 28.63, 3.092], "c_11": [24.375, 32.323, 3.318], "c_13": [36.241, 36.241, 3.256], "c_14": [40.097, 40.097, 0.775]}
END = 42.672  # k_01 start; everything from here on is unchanged
if not os.path.exists('public/voice_v1.wav'):
    shutil.copy('public/voice.wav', 'public/voice_v1.wav')
r = wave.open('public/voice_v1.wav', 'rb'); p = r.getparams(); fr = p.framerate; bpf = p.sampwidth * p.nchannels
data = r.readframes(p.nframes); r.close()
out = bytearray(data)
e = int(round(END * fr)) * bpf
out[0:e] = bytes(e)
for k, (old, new, dur) in M.items():
    a = int(round(old * fr)) * bpf; n = int(round(dur * fr)) * bpf; b = int(round(new * fr)) * bpf
    assert b + n <= e, k
    out[b:b + n] = data[a:a + n]
w = wave.open('public/voice.wav', 'wb'); w.setparams(p); w.writeframes(bytes(out)); w.close()
print('ok', fr, p.nchannels, p.sampwidth, len(out) // bpf / fr)
