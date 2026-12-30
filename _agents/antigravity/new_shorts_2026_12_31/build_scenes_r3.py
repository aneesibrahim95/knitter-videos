"""Write bespoke native 9:16 Knitter art/scenes.js, art/thumb.js, and sfx.py for Round 3 (#21-#30)."""
from build_scenes_r2 import save

# 21. kerala-special #3 — wedding-question
save('short-kerala-special_wedding-question', """
const TAIL = 1.5;
function weddingScene(pal, o={}) {
  const good = !!o.good;
  return defs(pal) + R(0,0,1080,1920,'url(#sky)')
    + R(0,220,1080,86,'#c9453a') + rep(9,i=>P(`M${i*120} 306l60 58l60 -58Z`,i%2?'#ffcb47':'#fff7e0'))
    + R(0,1260,1080,660,'#c98c66')
    + R(105,460,780,185,good?'#e6f8ea':'#ffe1dc',26,`stroke="${good?'#248f5a':'#c93a3a'}" stroke-width="6"`)
    + TXT(495,536,good?'പകരം ചോദിക്കാം:':'ചോദിക്കല്ലേ:',30,good?'#1e7047':'#9e2626')
    + TXT(495,602,good?'“ജോലി ഇഷ്ടപ്പെടുന്നുണ്ടോ?”':'“എത്ര ശമ്പളമുണ്ട്?”',40,'#131b3d')
    + (good?'':L('M170 590L820 590','#c93a3a',9))
    + G(310,820,.76,shajir(pal,{say:o.sSay||0,smile:good?1:0,brow:good?.5:-.3}))
    + G(720,835,.72,`<g transform="scale(-1 1)">${shopUncle(pal,{smile:1})}</g>`);
}
const SHOTS = [
  ['h_01','gossip_confess',(t,c,lip)=>weddingScene(SH_A,{sSay:lip('h_01')})],
  ['h_02','we_are_them',(t,c,lip)=>weddingScene(SH_B,{})],
  ['t_01','old_q',(t,c,lip)=>weddingScene(SH_A,{})],
  ['e_01a','new_q1',(t,c,lip)=>weddingScene(SH_A,{good:true})],
  ['e_01b','new_q2',(t,c,lip)=>weddingScene(SH_A,{good:true})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>weddingScene(SH_A,{})),
  A_turn: wrapScene('A_turn', ()=>weddingScene(SH_A,{good:true})),
  B_hook: wrapScene('B_hook', ()=>weddingScene(SH_B,{})),
  B_turn: wrapScene('B_turn', ()=>weddingScene(SH_B,{good:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', weddingScene(SH_A,{}) + TXT(540,400,'ശമ്പളം ചോദിക്കല്ലേ',82,'#9e2626')),
  B: () => nsIds('covB', weddingScene(SH_B,{good:true}) + TXT(540,400,'പകരം ഇത് ചോദിക്കൂ',76,'#131b3d')),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 150, 620, -45)
s.tap(s.start('e_01a'), 840, -33)
s.save()
""")

# 22. pravasi-01 #3 — change-the-question
save('short-pravasi-01_change-the-question', """
const TAIL = 1.5;
function bottleCall(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1260,1080,660,pal.table||'#b8744c')
    // Clear water bottle propping up the glowing phone
    + R(575,980,96,280,'#c6eeff',28,'opacity=".9"')+R(600,942,46,42,'#ff7f5c',8)
    + R(290,820,295,440,'#131b3d',34,'stroke="#ffd267" stroke-width="6"')
    + `<clipPath id="bp"><rect x="308" y="844" width="259" height="392" rx="22"/></clipPath>`
    + `<g clip-path="url(#bp)">${R(308,844,259,392,'#284a7d')}${G(438,1035,.58,reena(pal,{smile:1,brow:.6}))}</g>`
    + G(740,760,.62,`<g transform="scale(-1 1)">${saji(pal,{say:o.sSay||0,smile:1,brow:.6})}</g>`)
    + (o.card ? bubbleBox(495,540,o.card,'#ffcb47','#131b3d',36) : '');
}
const SHOTS = [
  ['h_01','why_nothing',(t,c,lip)=>bottleCall(P1_A,{card:'വേറെന്താ? → ഒന്നുമില്ല'})],
  ['h_02','whole_day',(t,c,lip)=>bottleCall(P1_A,{card:'ദിവസം മുഴുവൻ തിരയണം'})],
  ['t_01','follow_up',(t,c,lip)=>bottleCall(P1_A,{card:'“എന്നിട്ടെന്തായി?”'})],
  ['e_01','smile_q',(t,c,lip)=>bottleCall(P1_B,{sSay:lip('e_01'),card:'ഇന്ന് ചിരിപ്പിച്ച കാര്യം?'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>bottleCall(P1_A,{card:'ചോദ്യം മാറ്റിക്കേ!'})),
  A_turn: wrapScene('A_turn', ()=>bottleCall(P1_A,{card:'“എന്നിട്ടെന്തായി?”'})),
  B_hook: wrapScene('B_hook', ()=>bottleCall(P1_B,{card:'ചോദ്യം മാറ്റിക്കേ!'})),
  B_turn: wrapScene('B_turn', ()=>bottleCall(P1_B,{card:'“എന്നിട്ടെന്തായി?”'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', bottleCall(P1_A,{card:'ചോദ്യം മാറ്റിക്കേ!'}) + TXT(540,395,'ചോദ്യം മാറ്റിക്കേ!',96,'#ffe9a8','stroke="#131b3d" stroke-width="18" paint-order="stroke"')),
  B: () => nsIds('covB', bottleCall(P1_B,{card:'ഇന്ന് ചിരിപ്പിച്ച കാര്യം?'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 75, 290, -47)
s.tap(s.start('e_01'), 780, -33)
s.save()
""")

# 23. pravasi-02 #3 — just-listen
save('short-pravasi-02_just-listen', """
const TAIL = 1.5;
function twoReplies(pal, o={}) {
  const good = !!o.good;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(105,300,780,210,good?'#245e49':'#5c2832',26)
    + TXT(495,382,good?'പകരം ചോദിക്കാം:':'ഇങ്ങനെ പറയരുത്:',28,good?'#a8ffd0':'#ffb8b8')
    + TXT(495,452,good?'“കേട്ടാൽ മതിയോ?”':'“എന്ത് ചെയ്യാനാ?”',46,'#fff7e8')
    + G(285,840,.72,vinod(pal,{say:o.vSay||0,brow:good?.5:-.7,smile:good?1:0}))
    + G(715,840,.72,`<g transform="scale(-1 1)">${anju(pal,{brow:good?.3:-1,cry:good?0:.7})}</g>`);
}
const SHOTS = [
  ['h_01a','what_do',(t,c,lip)=>twoReplies(P2_A,{vSay:lip('h_01a')})],
  ['h_01b','quit_job',(t,c,lip)=>twoReplies(P2_A,{vSay:lip('h_01b')})],
  ['h_02a','pain_said',(t,c,lip)=>twoReplies(P2_B,{})],
  ['h_02b','went_silent',(t,c,lip)=>twoReplies(P2_B,{})],
  ['t_01','listen_study',(t,c,lip)=>twoReplies(P2_A,{good:true})],
  ['e_01','save_line',(t,c,lip)=>twoReplies(P2_A,{good:true,vSay:lip('e_01')})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>twoReplies(P2_A,{})),
  A_turn: wrapScene('A_turn', ()=>twoReplies(P2_A,{good:true})),
  B_hook: wrapScene('B_hook', ()=>twoReplies(P2_B,{})),
  B_turn: wrapScene('B_turn', ()=>twoReplies(P2_B,{good:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', twoReplies(P2_A,{good:true}) + TXT(540,1410,'കേട്ടാൽ മതിയോ?',92,'#ffcb47','stroke="#131b3d" stroke-width="18" paint-order="stroke"')),
  B: () => nsIds('covB', twoReplies(P2_B,{})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 70, 260, -47)
s.whoosh(s.start('t_01'), 0.4, 240, 1400)
s.save()
""")

# 24. pravasi-03 #3 — broken-toy-car
save('short-pravasi-03_broken-toy-car', """
const TAIL = 1.5;
function toyCarScene(pal, o={}) {
  const close = o.close ?? 0;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1180,1080,740,pal.floor||'#c27f59')
    // Broken toy car on tile floor
    + G(500,1260,1.45,R(-86,-44,172,58,'#e4533f',16)+R(-52,-88,92,48,'#bfe9ff',12)+C(-52,18,22,'#131b3d')+C(54+o.wheelOff*(1-close),18,22,'#131b3d'))
    // Pradeep sitting calm on floor, never grabbing
    + G(310,930,.64,pradeepSit(pal,{say:o.pSay||0,smile:1,brow:.4,look:[6,5]}))
    // Aadi stepping closer from doorway
    + G(740-close*165,980,.56,`<g transform="scale(-1 1)">${aadi(pal,{say:o.aSay||0,smile:close>.5?1:0,brow:close>.5?.5:-.4})}</g>`)
    + (o.note ? R(115,310,760,96,'#fff6df',22)+TXT(495,374,o.note,34,'#131b3d') : '');
}
const SHOTS = [
  ['h_01','fix_car',(t,c,lip)=>toyCarScene(P3_A,{wheelOff:32,close:0,note:'പിടിച്ചെടുക്കാതെ നിലത്തിരുന്നു'})],
  ['h_02','door_peek',(t,c,lip)=>toyCarScene(P3_A,{wheelOff:32,close:0.15,note:'വാതിലിന്റെ പുറകിൽ നിന്ന് നോക്കി'})],
  ['d_01','screwdriver',(t,c,lip)=>toyCarScene(P3_A,{wheelOff:26,close:0.4,note:'“ആ സ്ക്രൂഡ്രൈവർ കൊടുക്കാമോ?”'})],
  ['d_02','where_wheel',(t,c,lip)=>toyCarScene(P3_A,{wheelOff:16,close:0.65,pSay:lip('d_02'),note:'“ഈ ചക്രം എവിടെയാ വെക്കേണ്ടത്?”'})],
  ['d_03','avide',(t,c,lip)=>toyCarScene(P3_A,{wheelOff:6,close:0.8,aSay:lip('d_03'),note:'“അവിടെ.”'})],
  ['e_01','beside_dad',(t,c,lip)=>toyCarScene(P3_A,{wheelOff:0,close:1.0,note:'വണ്ടി ഓടിയപ്പോൾ തൊട്ടടുത്തിരുന്നു'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>toyCarScene(P3_A,{wheelOff:30,close:.15,note:'പിടിച്ചെടുക്കണ്ട!'})),
  A_turn: wrapScene('A_turn', ()=>toyCarScene(P3_A,{wheelOff:0,close:1,note:'തൊട്ടടുത്തിരുന്നു'})),
  B_hook: wrapScene('B_hook', ()=>toyCarScene(P3_B,{wheelOff:30,close:.15,note:'പിടിച്ചെടുക്കണ്ട!'})),
  B_turn: wrapScene('B_turn', ()=>toyCarScene(P3_B,{wheelOff:0,close:1,note:'തൊട്ടടുത്തിരുന്നു'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', defs(P3_A)+R(0,0,1080,1920,'#f2c9a0')+G(540,1080,2.7,R(-86,-44,172,58,'#e4533f',16)+R(-52,-88,92,48,'#bfe9ff',12)+C(-52,18,22,'#131b3d')+C(88,18,22,'#131b3d'))+TXT(540,420,'പിടിച്ചെടുക്കണ്ട!',96,'#131b3d')),
  B: () => nsIds('covB', toyCarScene(P3_B,{wheelOff:0,close:1,note:'തൊട്ടടുത്തിരുന്നു'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 110, 420, -47)
s.tap(s.start('d_03'), 880, -34)
s.save()
""")

# 25. pravasi-04 #3 — three-meanings-money
save('short-pravasi-04_three-meanings-money', """
const TAIL = 1.5;
function threeMoney(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(155,270,680,180,'#ffcb47',28) + TXT(495,382,'₹25,000',104,'#0d3b38')
    + R(115,525,760,200,'#175c58',24) + G(225,625,.42,nazeera(pal,{brow:-.6})) + TXT(540,615,'നസീറ',36,'#ffd98a') + TXT(540,670,'= സ്വന്തം വില',34,'#ffffff')
    + R(115,760,760,200,'#175c58',24) + G(225,860,.42,umma(pal,{brow:-.3})) + TXT(540,850,'ഉമ്മ',36,'#ffd98a') + TXT(540,905,'= മോന്റെ വിശ്വാസം',34,'#ffffff')
    + R(115,995,760,200,'#175c58',24) + G(225,1095,.42,shafeek(pal,{brow:-.3})) + TXT(540,1085,'ഷഫീക്ക്',36,'#ffd98a') + TXT(540,1140,'= തീർത്ത കടമ',34,'#ffffff')
    + (o.note ? R(115,1235,760,84,'#131b3d',20)+TXT(495,1290,o.note,30,'#ffe9a8') : '');
}
const SHOTS = [
  ['h_01a','one_sum',(t,c,lip)=>threeMoney(P4_A,{})],
  ['h_01b','three_mean',(t,c,lip)=>threeMoney(P4_A,{note:'3 അർത്ഥങ്ങൾ'})],
  ['t_01a','nazeera_m',(t,c,lip)=>threeMoney(P4_A,{note:'സ്വന്തം വില'})],
  ['t_01b','umma_m',(t,c,lip)=>threeMoney(P4_A,{note:'മോന്റെ വിശ്വാസം'})],
  ['t_01c','shafeek_m',(t,c,lip)=>threeMoney(P4_A,{note:'തീർത്ത കടമ'})],
  ['t_02a','ihds_1',(t,c,lip)=>threeMoney(P4_B,{note:'ഭാര്യയ്ക്ക് കൂടുതൽ തീരുമാനം'})],
  ['t_02b','ihds_2',(t,c,lip)=>threeMoney(P4_B,{note:'മുതിർന്ന സ്ത്രീ ഉണ്ടെങ്കിൽ കുറവ് (IHDS)'})],
  ['e_01a','not_enough',(t,c,lip)=>threeMoney(P4_A,{note:'പൈസ അയച്ചാൽ മാത്രം പോരാ'})],
  ['e_01b','talk_three',(t,c,lip)=>threeMoney(P4_A,{note:'മൂന്നുപേരും സംസാരിക്കണം'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>threeMoney(P4_A,{})),
  A_turn: wrapScene('A_turn', ()=>threeMoney(P4_A,{note:'IHDS: കൂട്ടുകുടുംബത്തിൽ മാറ്റം കുറവ്'})),
  B_hook: wrapScene('B_hook', ()=>threeMoney(P4_B,{})),
  B_turn: wrapScene('B_turn', ()=>threeMoney(P4_B,{note:'IHDS: കൂട്ടുകുടുംബത്തിൽ മാറ്റം കുറവ്'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', threeMoney(P4_A,{note:'ഒരു പൈസ, മൂന്ന് അർത്ഥം'})),
  B: () => nsIds('covB', threeMoney(P4_B,{note:'ഒരു പൈസ, മൂന്ന് അർത്ഥം'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 80, 320, -47)
s.tap(s.start('t_01a'), 760, -33)
s.save()
""")

# 26. pravasi-05 #3 — layoff-confession
save('short-pravasi-05_layoff-confession', """
const TAIL = 1.5;
function verandaScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + C(540,420,480,'url(#glow)','style="mix-blend-mode:screen"')
    + R(0,1260,1080,660,'#1b142d')
    + G(285,840,.76,jose(pal,{say:o.jSay||0,brow:-.85,mouth:-6}))
    + G(720,840,.76,`<g transform="scale(-1 1)">${lisy(pal,{say:o.lSay||0,smile:o.warm?1:0,brow:o.warm?.5:-.4})}</g>`)
    + (o.box ? bubbleBox(495,340,o.box,o.bg||'#fff6df','#131b3d',34) : '')
    + (o.stat ? R(115,1290,760,130,'#ffcb47',22)+TXT(495,1346,'18 ലക്ഷം തിരിച്ചെത്തിയ പ്രവാസികൾ',32,'#131b3d')+TXT(495,1394,'ജോലി പോയത് ഏറ്റവും വലിയ കാരണം (KMS 2023)',26,'#131b3d') : '');
}
const SHOTS = [
  ['h_01a','not_quit',(t,c,lip)=>verandaScene(P5_A,{jSay:lip('h_01a'),box:'“ഞാൻ മതിയാക്കി പോന്നതല്ല ലിസീ.”'})],
  ['h_01b','laid_off',(t,c,lip)=>verandaScene(P5_A,{jSay:lip('h_01b'),box:'“കമ്പനി പറഞ്ഞുവിട്ടതാ.”'})],
  ['t_01','kms_18l',(t,c,lip)=>verandaScene(P5_A,{stat:1})],
  ['h_02','fear_unwanted',(t,c,lip)=>verandaScene(P5_A,{jSay:lip('h_02'),box:'“ആർക്കും വേണ്ടെന്ന് തോന്നി.”'})],
  ['e_01a','lissy_wait',(t,c,lip)=>verandaScene(P5_B,{lSay:lip('e_01a'),warm:1,box:'“18 വർഷം ഞാൻ കാത്തിരുന്നത് ജോസേട്ടനെയാ.”',bg:'#ffcb47'})],
  ['e_01b','not_sms',(t,c,lip)=>verandaScene(P5_B,{lSay:lip('e_01b'),warm:1,box:'“ബാങ്കിന്റെ മെസ്സേജല്ല.”',bg:'#ffcb47'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>verandaScene(P5_A,{box:'ജോലി പോയതാ…'})),
  A_turn: wrapScene('A_turn', ()=>verandaScene(P5_A,{stat:1})),
  B_hook: wrapScene('B_hook', ()=>verandaScene(P5_B,{box:'ജോലി പോയതാ…'})),
  B_turn: wrapScene('B_turn', ()=>verandaScene(P5_B,{warm:1,box:'“കാത്തിരുന്നത് ജോസേട്ടനെയാ.”',bg:'#ffcb47'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', verandaScene(P5_A,{box:'ജോലി പോയതാ…'}) + TXT(540,1450,'“കാത്തിരുന്നത് ബാങ്കിന്റെ മെസ്സേജല്ല.”',46,'#ffcb47')),
  B: () => nsIds('covB', verandaScene(P5_B,{warm:1,box:'18 വർഷം കാത്തിരുന്നത്…',bg:'#ffcb47'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 75, 290, -47)
s.whoosh(s.start('t_01'), 0.4, 220, 1300)
s.save()
""")

# 27. pravasi-06 #3 — six-bed-room
save('short-pravasi-06_six-bed-room', """
const TAIL = 1.5;
function bunkRoom(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    // Three stacked metal bunk beds (6-man Dubai room)
    + rep(3,i=>R(80,320+i*250,420,16,'#8fa8d8',4)+R(92,282+i*250,396,40,'#e9dcc4',10)+R(92,262+i*250,86,26,'#c9d3ee',8))
    + R(80,290,14,760,'#5c76b0',4) + R(486,290,14,760,'#5c76b0',4)
    // Teal delivery helmet beside Manoj
    + G(760,1180,.95,helmet6(0,0,1,0))
    + G(680,745,.86,`<g transform="scale(-1 1)">${manoj(pal,{tee:1,say:o.mSay||0,lid:.36,brow:-.7})}</g>`)
    + (o.note ? R(115,1275,760,96,'#131b3d',22)+TXT(495,1338,o.note,32,'#ffe9a8') : '');
}
const SHOTS = [
  ['h_01','cam_flip',(t,c,lip)=>bunkRoom(P6_A,{mSay:lip('h_01'),note:'6 പേർ താമസിക്കുന്ന മുറി'})],
  ['h_02a','twelve_hr',(t,c,lip)=>bunkRoom(P6_A,{mSay:lip('h_02a'),note:'12 മണിക്കൂർ ബൈക്ക് ഡ്യൂട്ടി'})],
  ['h_02b','comedy',(t,c,lip)=>bunkRoom(P6_A,{mSay:lip('h_02b'),note:'വെറും കോമഡി വീഡിയോ'})],
  ['t_01','repetti',(t,c,lip)=>bunkRoom(P6_B,{note:'തിരക്കുള്ള ദിവസങ്ങളിൽ ഒതുങ്ങിയിരിക്കും'})],
  ['e_01','tired_not_cold',(t,c,lip)=>bunkRoom(P6_B,{note:'സ്നേഹം കുറഞ്ഞിട്ടല്ല, തളർന്നിട്ടാണ്'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>bunkRoom(P6_A,{note:'12 മണിക്കൂർ ഡ്യൂട്ടി'})),
  A_turn: wrapScene('A_turn', ()=>bunkRoom(P6_A,{note:'സ്നേഹം കുറഞ്ഞിട്ടല്ല, തളർന്നിട്ടാണ്'})),
  B_hook: wrapScene('B_hook', ()=>bunkRoom(P6_B,{note:'12 മണിക്കൂർ ഡ്യൂട്ടി'})),
  B_turn: wrapScene('B_turn', ()=>bunkRoom(P6_B,{note:'സ്നേഹം കുറഞ്ഞിട്ടല്ല, തളർന്നിട്ടാണ്'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', bunkRoom(P6_A,{note:'6 പേർ • 12 മണിക്കൂർ'}) + TXT(540,395,'12 മണിക്കൂർ ഡ്യൂട്ടി',84,'#ffe9a8','stroke="#101830" stroke-width="18" paint-order="stroke"')),
  B: () => nsIds('covB', bunkRoom(P6_B,{note:'1:00 AM ദുബായ്'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 80, 320, -47)
s.tap(s.start('t_01'), 580, -34)
s.save()
""")

# 28. pravasi-07 #3 — omanachechi-confession
save('short-pravasi-07_omanachechi-confession', """
const TAIL = 1.5;
function porchScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + C(540,560,460,'url(#glow)','style="mix-blend-mode:screen"')
    + R(0,1260,1080,660,'#2a1d36')
    + G(500,760,1.12,omana(pal,{say:o.oSay||0,brow:-.75,cry:o.cry??.4,mouth:-5,nod:6}))
    + (o.note ? R(105,1275,780,104,'#fff6df',22)+TXT(495,1342,o.note,32,'#1b1d36') : '');
}
const SHOTS = [
  ['h_01','she_came',(t,c,lip)=>porchScene(P7_A,{note:'അതേ ചേച്ചി വൈകിട്ട് വീട്ടിൽ വന്നു'})],
  ['d_01','fourteen_yrs',(t,c,lip)=>porchScene(P7_A,{oSay:lip('d_01'),note:'14 വർഷം ഭർത്താവ് ഗൾഫിലായിരുന്നു'})],
  ['d_02','no_good_saree',(t,c,lip)=>porchScene(P7_A,{oSay:lip('d_02'),cry:.8,note:'നല്ലൊരു സാരി പോലും ഉടുത്തിട്ടില്ല'})],
  ['e_01','same_question',(t,c,lip)=>porchScene(P7_B,{oSay:lip('e_01'),cry:.6,note:'അന്ന് എന്നോട് ചോദിച്ച ചോദ്യം തന്നെയാ'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>porchScene(P7_A,{note:'14 വർഷം, ഒരു സാരി'})),
  A_turn: wrapScene('A_turn', ()=>porchScene(P7_A,{cry:.8,note:'നല്ലൊരു സാരി ഉടുത്തിട്ടില്ല'})),
  B_hook: wrapScene('B_hook', ()=>porchScene(P7_B,{note:'14 വർഷം, ഒരു സാരി'})),
  B_turn: wrapScene('B_turn', ()=>porchScene(P7_B,{cry:.8,note:'നല്ലൊരു സാരി ഉടുത്തിട്ടില്ല'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', porchScene(P7_A,{cry:.7}) + TXT(540,415,'14 വർഷം, ഒരു സാരി',82,'#ffe9a8','stroke="#1b1430" stroke-width="18" paint-order="stroke"')),
  B: () => nsIds('covB', porchScene(P7_B,{}) + TXT(540,415,'അന്ന് എന്നോട് ചോദിച്ച ചോദ്യം',60,'#1b1d36')),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 70, 260, -48)
s.tap(s.start('h_01'), 500, -35)
s.save()
""")

# 29. kerala-04 #3 — one-nail-23-calendars
save('short-kerala-04_one-nail-23-calendars', """
const TAIL = 1.5;
function nailWallScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + C(495,310,20,'#b8c4ce') + R(489,310,12,62,'#7a8a98')
    + rep(12,i=>R(230+i*7,372+i*9,490,560,i===11?(o.bottom?'#fff3d0':'#fffaf0'):'#d6dde8',12,'stroke="#8a96a8" stroke-width="2"'))
    + R(307,472,490,114,o.bottom?'#7c3f2b':'#c23a3a',10)
    + TXT(552,548,o.top||'23 കലണ്ടറുകൾ',50,'#fff7e0')
    + TXT(552,720,o.mid||'1998 → 2021',68,'#131b3d')
    + TXT(552,820,o.sub||'ഒരു വർഷം കൂടി…',38,'#9e2626')
    + G(230,1160,.62,ash(pal,{age:2,say:o.aSay||0,brow:-.6}))
    + G(760,1160,.62,`<g transform="scale(-1 1)">${vishnu(pal,{smile:1,brow:.4})}</g>`);
}
const SHOTS = [
  ['h_01','pull_23',(t,c,lip)=>nailWallScene(K4_A,{aSay:lip('h_01')})],
  ['h_02a','faded_note',(t,c,lip)=>nailWallScene(K4_A,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'കഴിഞ്ഞാൽ തിരിച്ചു പോവും'})],
  ['h_02b','five_yrs',(t,c,lip)=>nailWallScene(K4_A,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'പക്ഷേ പോയത് 23!'})],
  ['t_01','two_envelopes',(t,c,lip)=>nailWallScene(K4_B,{top:'2 കവർ നിയമം',mid:'കൂടുതൽ മിച്ചം',sub:'Soman & Cheema 2011'})],
  ['e_01','write_now',(t,c,lip)=>nailWallScene(K4_B,{top:'ഇന്നുതന്നെ എഴുതൂ',mid:'എത്ര? എന്ന്?',sub:'മടങ്ങുന്ന മാസം വ്യക്തമാക്കാം'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>nailWallScene(K4_A,{})),
  A_turn: wrapScene('A_turn', ()=>nailWallScene(K4_A,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'പക്ഷേ പോയത് 23!'})),
  B_hook: wrapScene('B_hook', ()=>nailWallScene(K4_B,{})),
  B_turn: wrapScene('B_turn', ()=>nailWallScene(K4_B,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'പക്ഷേ പോയത് 23!'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', nailWallScene(K4_A,{bottom:1,top:'1998-ലെ ആ ആണി',mid:'5 വർഷം',sub:'പോയത് 23 വർഷം!'})),
  B: () => nsIds('covB', nailWallScene(K4_B,{})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 85, 340, -47)
s.whoosh(s.start('h_01'), 0.45, 320, 1600)
s.save()
""")

# 30. general-22 #3 — ask-twice-chai
save('short-general-22_ask-twice-chai', """
const TAIL = 1.5;
function chaiBench(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + C(540,420,460,'url(#glow)','style="mix-blend-mode:screen"')
    + R(0,1210,1080,710,'#5e3828') + R(0,1194,1080,22,'#42261b')
    // Two glowing glass tea tumblers on the wooden thattukada bench
    + rep(2,i=>G(380+i*240,1165,1.15,P('M-28 -64H28L22 22H-22Z','#eef6f8','opacity=".85"')+P('M-23 -20H23L19 19H-19Z','#b86c36')))
    + G(285,810,.76,vivek(pal,{say:o.vSay||0,brow:-.7}))
    + G(720,810,.76,`<g transform="scale(-1 1)">${joby(pal,{say:o.jSay||0,brow:-.5})}</g>`)
    + (o.box ? bubbleBox(495,305,o.box,o.bg||'#fff6df','#131b3d',34) : '');
}
const SHOTS = [
  ['h_01a','ten_min',(t,c,lip)=>chaiBench(G22_A,{vSay:lip('h_01a'),box:'“10 മിനിറ്റുണ്ടോ?”'})],
  ['h_01b','not_well',(t,c,lip)=>chaiBench(G22_A,{vSay:lip('h_01b'),box:'“എനിക്ക് അത്ര സുഖമില്ല.”'})],
  ['d_01a','dad_died',(t,c,lip)=>chaiBench(G22_A,{jSay:lip('d_01a'),box:'“അച്ഛൻ മരിച്ചപ്പോഴും ഞാൻ ആരോടും പറഞ്ഞില്ല.”'})],
  ['d_01b','strong',(t,c,lip)=>chaiBench(G22_A,{jSay:lip('d_01b'),box:'“എല്ലാവരും കരുതി ഞാൻ സ്ട്രോങ്ങാണെന്ന്.”'})],
  ['t_01','apa_reach',(t,c,lip)=>chaiBench(G22_B,{box:'വിചാരിക്കുന്നതിലും കൂടുതൽ സന്തോഷം',bg:'#ffcb47'})],
  ['e_01a','ask_again',(t,c,lip)=>chaiBench(G22_A,{box:'“ശരിക്കും നിനക്ക് എങ്ങനെയുണ്ട്?”',bg:'#ffcb47'})],
  ['e_01b','no_rush',(t,c,lip)=>chaiBench(G22_A,{box:'“പറയാൻ തോന്നുമ്പോൾ പറഞ്ഞാൽ മതി.”',bg:'#ffcb47'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>chaiBench(G22_A,{box:'“10 മിനിറ്റുണ്ടോ?”'})),
  A_turn: wrapScene('A_turn', ()=>chaiBench(G22_A,{box:'“ശരിക്കും എങ്ങനെയുണ്ട്?”',bg:'#ffcb47'})),
  B_hook: wrapScene('B_hook', ()=>chaiBench(G22_B,{box:'“10 മിനിറ്റുണ്ടോ?”'})),
  B_turn: wrapScene('B_turn', ()=>chaiBench(G22_B,{box:'“ശരിക്കും എങ്ങനെയുണ്ട്?”',bg:'#ffcb47'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', chaiBench(G22_A,{}) + TXT(540,420,'രണ്ടാമതും ചോദിക്കൂ',86,'#ffcb47','stroke="#151233" stroke-width="18" paint-order="stroke"')),
  B: () => nsIds('covB', chaiBench(G22_B,{box:'“ശരിക്കും എങ്ങനെയുണ്ട്?”',bg:'#ffcb47'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 85, 340, -47)
s.tap(s.start('h_01a'), 920, -34)   # glass tea tumbler set on bench
s.save()
""")
