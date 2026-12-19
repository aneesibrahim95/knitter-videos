# Fill any missing G03 sound effects with library substitutes (or short silence).
# usage (from C:\videos\g03): py fill_sfx.py
import os, shutil, subprocess
S = 'public/sfx'
sub = {'amb_backwater': ['amb_night', 'amb_dusk'], 'amb_storm': ['amb_rain'], 'amb_lake_day': ['amb_morning'],
       'amb_office': ['amb_room'], 'sfx_gust': ['sfx_whoosh']}
silent = ['sfx_oar', 'sfx_creak', 'sfx_plates', 'sfx_laugh', 'sfx_phone_tap', 'sfx_trickle']
for k in list(sub) + silent:
    dst = f'{S}/{k}.mp3'
    if os.path.exists(dst): print('have', k); continue
    for c in sub.get(k, []):
        for src in (f'{S}/{c}.mp3', f'C:/videos/g01/public/sfx/{c}.mp3', f'C:/videos/g02/public/sfx/{c}.mp3'):
            if os.path.exists(src): shutil.copy(src, dst); print(k, '<-', src); break
        if os.path.exists(dst): break
    if not os.path.exists(dst):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.5', '-c:a', 'libmp3lame', '-b:a', '64k', dst], check=True)
        print(k, '<- silence')
