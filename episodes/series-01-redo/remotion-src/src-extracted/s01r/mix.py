import sys; sys.path.insert(0,'/home/claude'); from mixlib import run
N=[('amb_house_night',0)]; TV=[('amb_tv_room',-2)]; G=[('amb_morning_ground',0)]
A={}
for s in ['h_01','h_02','h_04','h_05','k_05','k_06','s_01','s_02','s_03','s_07','s_08','s_10','b_08','q_01','q_06','w_05','w_06','e_03','e_04','e_05','e_08']: A[s]=N
for s in ['s_06','q_05']: A[s]=TV
for s in ['s_09']: A[s]=TV
for s in ['w_03','e_01']: A[s]=G
H=[('h_01',0.7,'sfx_heartbeat',-6),
   ('k_01',-0.5,'sfx_whoosh',-6),('s_01',-0.5,'sfx_whoosh',-6),('d_01',-0.5,'sfx_whoosh',-6),('b_01',-0.5,'sfx_whoosh',-6),('q_01',-0.5,'sfx_whoosh',-6),('w_01',-0.5,'sfx_whoosh',-6),('e_01',-0.5,'sfx_whoosh',-6),
   ('s_04',0.3,'sfx_paper_in',-6),('s_09',0.05,'sfx_videocall',-4),('d_07',0.5,'sfx_strike',-6),
   ('b_02',0.55,'sfx_crack',-8),('b_05',0.5,'sfx_sneeze',-6),('b_12',0.2,'sfx_cooker',-4),('b_13',0.6,'sfx_heartbeat',-6),
   ('w_02',-0.15,'sfx_pop',-6),('w_03',-0.15,'sfx_pop',-6),('w_05',-0.15,'sfx_pop',-6),('w_07',-0.15,'sfx_pop',-6),
   ('e_04',0.05,'sfx_videocall',-6),('e_06',0.5,'sfx_reveal',-6)]
run('s01r','/home/claude/lib1/',A,H,'/home/claude/audio_s01r/mix.wav')
