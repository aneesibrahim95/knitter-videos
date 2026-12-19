import sys; sys.path.insert(0,'/home/claude'); from mixlib import run
F=[('amb_flat_night',0)]; O=[('amb_office',-2)]; TR=[('amb_traffic',-2)]
A={}
for s in ['h_01','h_02','s_01','s_02','s_05','s_07','s_09','l_02','l_06','l_07','e_04','e_06','e_08']: A[s]=F
A['s_03']=O; A['s_04']=TR; A['e_01']=O
H=[('h_01',0.55,'sfx_thunder',-8),
   ('k_01',-0.5,'sfx_whoosh',-6),('s_01',-0.5,'sfx_whoosh',-6),('d_01',-0.5,'sfx_whoosh',-6),('l_01',-0.5,'sfx_whoosh',-6),('c_01',-0.5,'sfx_whoosh',-6),('w_01',-0.5,'sfx_whoosh',-6),('e_01',-0.5,'sfx_whoosh',-6),
   ('s_03',0.35,'sfx_ping',-6),('s_05',0.05,'sfx_doorslam',-4),('s_05',0.1,'sfx_thunder',-6),
   ('d_05',0.35,'sfx_smokealarm',-10),('d_06',0.4,'sfx_smokealarm',-10),
   ('l_04',0.4,'sfx_thunder',-8),
   ('w_02',-0.15,'sfx_pop',-6),('w_03',-0.15,'sfx_pop',-6),('w_04',-0.15,'sfx_pop',-6),('w_05',-0.15,'sfx_pop',-6),
   ('e_02',0.2,'sfx_ping',-8),('e_05',0.1,'sfx_teacups',-4),('e_06',0.5,'sfx_reveal',-6)]
run('s02r','/home/claude/lib2/',A,H,'/home/claude/audio_s02r/mix.wav')
