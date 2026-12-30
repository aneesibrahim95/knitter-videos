"""Write bespoke native 9:16 Knitter art/scenes.js, art/thumb.js, and sfx.py for Round 2 (#11-#20)."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]

def save(slug, scenes, thumb, sfx):
    ep = ROOT / 'episodes' / slug
    (ep / 'art' / 'scenes.js').write_text(scenes.strip() + '\n', encoding='utf-8')
    (ep / 'art' / 'thumb.js').write_text(thumb.strip() + '\n', encoding='utf-8')
    (ep / 'sfx.py').write_text(sfx.strip() + '\n', encoding='utf-8')
    print('built art:', slug)

# 11. kerala-special #2 — spotlight-tshirt
save('short-kerala-special_spotlight-tshirt', """
const TAIL = 1.5;
function bookTeaBench(pal, o={}) {
  const noticed = o.noticed ?? 23;
  return defs(pal) + R(0,0,1080,1920,'url(#sky)') + C(840,300,82,'#fff5cf')
    + P('M0 890Q280 780 560 850T1080 820V1320H0Z','#85cba4') + palm(110,400,1.1,'#0b5a55')
    + R(0,1120,1080,800,'#8d5336') + R(0,1104,1080,22,'#6b3b24')
    + G(495,785,1.02,shajir(pal,{say:o.say||0,smile:1,brow:.3,look:[5,4]}))
    + G(495,1120,1,R(-130,-90,260,160,'#e95f44',14)+R(-118,-78,112,136,'#fff8e6',6)+R(6,-78,112,136,'#fff8e6',6)+TXT(-62,-10,'പുസ്തകം',22,'#131b3d'))
    + (o.grid ? R(145,270,700,320,'#131b3d',28) + TXT(495,350,o.label||'ശ്രദ്ധിച്ചത് ആരൊക്കെ?',34,'#ffe89c')
      + rep(20,i=>C(205+(i%10)*64,435+Math.floor(i/10)*72,i<Math.round(noticed/5)?22:16,i<Math.round(noticed/5)?'#ffcb47':'#3a4a7a'))
      + TXT(495,565,o.sub||`${noticed}% മാത്രം`,36,'#ffcb47')
      : bubbleBox(495,310,'“ബുജി!”','#fff6e0','#d95338',58));
}
const SHOTS = [
  ['h_01','buji',(t,c,lip)=>bookTeaBench(SH_A,{say:lip('h_01')})],
  ['h_02','tshirt_test',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:50,label:'ഇട്ടവർ ഊഹിച്ചത്',sub:'~50% ശ്രദ്ധിക്കും'})],
  ['h_03','half_guess',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:50,label:'പകുതി പേർ?',sub:'~50%'})],
  ['t_01','only_23',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:23,label:'ശരിക്കും ശ്രദ്ധിച്ചത്',sub:'23% (4-ൽ 1-ൽ താഴെ)'})],
  ['t_02','relief',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:23,label:'ആരും അത്ര നോക്കില്ല',sub:'23% മാത്രം'})],
  ['e_01','end_q',(t,c,lip)=>bookTeaBench(SH_A,{say:lip('e_01')})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>bookTeaBench(SH_A,{})),
  A_turn: wrapScene('A_turn', ()=>bookTeaBench(SH_A,{grid:1,noticed:23,label:'ശരിക്കും ശ്രദ്ധിച്ചത്',sub:'23% മാത്രം'})),
  B_hook: wrapScene('B_hook', ()=>bookTeaBench(SH_B,{})),
  B_turn: wrapScene('B_turn', ()=>bookTeaBench(SH_B,{grid:1,noticed:23,label:'ശരിക്കും ശ്രദ്ധിച്ചത്',sub:'23% മാത്രം'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', defs(SH_A) + R(0,0,1080,1920,'url(#sky)') + R(0,1260,1080,660,'#8d5336')
    + TXT(540,460,'23%',196,'#d95338') + TXT(540,560,'മാത്രം ശ്രദ്ധിച്ചു!',72,'#131b3d')
    + G(540,940,1.2,shajir(SH_A,{smile:1,brow:.4}))),
  B: () => nsIds('covB', bookTeaBench(SH_B,{grid:1,noticed:23,label:'50% കരുതി',sub:'23% മാത്രം!'}))
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 150, 620, -45)
s.whoosh(s.start('t_01'), 0.4, 300, 1800)
s.save()
""")

# 12. pravasi-01 #2 — group-photo-sting
save('short-pravasi-01_group-photo-sting', """
const TAIL = 1.5;
function photoScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(125,270,740,730,'#131b3d',38,'stroke="#ffd267" stroke-width="6"')
    + R(155,310,680,550,'#bfe9ff',20)
    + `<clipPath id="wp"><rect x="155" y="310" width="680" height="550" rx="20"/></clipPath>`
    + `<g clip-path="url(#wp)">${R(155,310,680,550,'#85d0f2')}${R(155,700,680,160,'#d99e72')}${G(310,695,1.0,scooter(pal))}${G(465,455,.68,reena(pal,{smile:1,brow:.6}))}</g>`
    + TXT(495,930,'ഫാമിലി ഗ്രൂപ്പ് • ഞായർ 10:42',32,'#ffe9a8')
    + G(255,1235,.66,saji(pal,{say:o.sSay||0,brow:-.9,mouth:-7,look:[6,2]}))
    + G(740,1235,.66,`<g transform="scale(-1 1)">${reena(pal,{say:o.rSay||0,brow:-.8,mouth:-6,look:[6,2]})}</g>`)
    + (o.line ? bubbleBox(495,1045,o.line,o.bg||'#fff6df','#131b3d',36) : '');
}
const SHOTS = [
  ['h_01','photo_pop',(t,c,lip)=>photoScene(P1_A,{line:'ഫാമിലി ഗ്രൂപ്പിലെ ഫോട്ടോ!'})],
  ['d_01','saji_hurt',(t,c,lip)=>photoScene(P1_A,{sSay:lip('d_01'),line:'എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?',bg:'#dbe7ff'})],
  ['d_02','reena_ans',(t,c,lip)=>photoScene(P1_A,{rSay:lip('d_02'),line:'അച്ചായൻ ഒന്നും ചോദിച്ചില്ലല്ലോ?',bg:'#ffebd2'})],
  ['d_03','saji_def',(t,c,lip)=>photoScene(P1_A,{sSay:lip('d_03'),line:'ദിവസവും ചോദിക്കാറില്ലേ, വേറെന്താന്ന്?',bg:'#dbe7ff'})],
  ['e_01','punchline',(t,c,lip)=>photoScene(P1_A,{rSay:lip('e_01'),line:'ഫോൺ വെക്കാന്നേരത്തല്ലേ?',bg:'#ffcb47'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>photoScene(P1_A,{line:'എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?'})),
  A_turn: wrapScene('A_turn', ()=>photoScene(P1_A,{line:'ഫോൺ വെക്കാന്നേരത്തല്ലേ?',bg:'#ffcb47'})),
  B_hook: wrapScene('B_hook', ()=>photoScene(P1_B,{line:'എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?'})),
  B_turn: wrapScene('B_turn', ()=>photoScene(P1_B,{line:'ഫോൺ വെക്കാന്നേരത്തല്ലേ?',bg:'#ffcb47'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', photoScene(P1_A,{line:'അച്ചായൻ ചോദിച്ചില്ലല്ലോ',bg:'#ffcb47'})),
  B: () => nsIds('covB', photoScene(P1_B,{line:'വേറെന്താ = അവസാനം?',bg:'#fff6df'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 90, 340, -47)
s.tap(s.start('h_01'), 920, -33)
s.save()
""")

# 13. pravasi-02 #2 — eight-people-lonely
save('short-pravasi-02_eight-people-lonely', """
const TAIL = 1.5;
function houseEight(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1260,1080,660,'#1a203b')
    // 7 muted silhouettes filling the room around 1 spotlighted wife
    + rep(7,i=>{const x=140+(i%4)*260, y=420+Math.floor(i/4)*220; return C(x,y,42,'#464e78')+P(`M${x-54} ${y+118}Q${x} ${y+22} ${x+54} ${y+118}Z`,'#343b5e');})
    + C(495,940,260,'url(#glow)','opacity=".45"')
    + G(495,820,1.12,anju(pal,{say:o.aSay||0,brow:-1,cry:o.cry??.7,mouth:-7,nod:8}))
    + (o.tag ? bubbleBox(495,255,o.tag,o.bg||'#ffcb47','#131b3d',44) : '');
}
const SHOTS = [
  ['h_01','rel_says',(t,c,lip)=>defs(P2_B)+R(0,0,1080,1920,'url(#wall)')+G(495,780,1.15,relative(P2_B,{smile:1,say:lip('h_01')}))+bubbleBox(495,270,'“നിനക്കെന്താ ഒരു കുറവ്?”','#fff6df','#131b3d',44)],
  ['t_01a','eight_house',(t,c,lip)=>houseEight(P2_A,{tag:'8 പേരുള്ള വീട്'})],
  ['t_01b','lonely_feel',(t,c,lip)=>houseEight(P2_A,{tag:'എന്നിട്ടും വല്ലാത്ത ഒറ്റപ്പെടൽ',cry:.9})],
  ['t_02','nine_of_15',(t,c,lip)=>houseEight(P2_A,{tag:'15-ൽ 9 പഠനങ്ങളിലും ഉയർന്ന റിസ്ക്'})],
  ['e_01','not_ungrateful',(t,c,lip)=>houseEight(P2_A,{tag:'നന്ദിയില്ലാത്തതുകൊണ്ടല്ല',cry:.3})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>houseEight(P2_A,{tag:'8 പേരുണ്ട്, എന്നിട്ടും…'})),
  A_turn: wrapScene('A_turn', ()=>houseEight(P2_A,{tag:'15-ൽ 9 പഠനങ്ങളിലും'})),
  B_hook: wrapScene('B_hook', ()=>houseEight(P2_B,{tag:'8 പേരുണ്ട്, എന്നിട്ടും…'})),
  B_turn: wrapScene('B_turn', ()=>houseEight(P2_B,{tag:'15-ൽ 9 പഠനങ്ങളിലും'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', houseEight(P2_A,{tag:'8 പേരുണ്ട്, എന്നിട്ടും…'})),
  B: () => nsIds('covB', defs(P2_B)+R(0,0,1080,1920,'url(#wall)')+G(540,860,1.25,relative(P2_B,{smile:1}))+TXT(540,390,'“നിനക്കെന്താ കുറവ്?”',76,'#131b3d')),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 70, 260, -47)
s.whoosh(s.start('t_01a'), 0.4, 240, 1200)
s.save()
""")

# 14. pravasi-03 #2 — dad-as-threat
save('short-pravasi-03_dad-as-threat', """
const TAIL = 1.5;
function warningScene(pal, o={}) {
  const good = !!o.good;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1260,1080,660,pal.floor||'#c98c66')
    + R(105,510,780,175,good?'#e6f8ea':'#ffe1dc',26,`stroke="${good?'#248f5a':'#c93a3a'}" stroke-width="6"`)
    + TXT(495,584,good?'പകരം പറയാം:':'പറയുന്നത്:',30,good?'#1e7047':'#9e2626')
    + TXT(495,646,good?'“ഇത് രാത്രി അച്ഛനെ കാണിക്കാം.”':'“അച്ഛനിങ്ങോട്ട് വരട്ടെ!”',38,'#131b3d')
    + (good?'':L('M150 636L840 636','#c93a3a',9,'opacity=".8"'))
    + G(310,820,.72,divyaStand(pal,{say:o.dSay||0,brow:good?.5:-.7,smile:good?1:0}))
    + G(700,1040,.68,`<g transform="scale(-1 1)">${aadi(pal,{smile:good?1:0,brow:good?.6:-1,mouth:good?8:-8})}</g>`);
}
const SHOTS = [
  ['h_01','warn',(t,c,lip)=>warningScene(P3_A,{dSay:lip('h_01')})],
  ['h_02a','tired',(t,c,lip)=>warningScene(P3_A,{})],
  ['h_02b','fear',(t,c,lip)=>warningScene(P3_B,{})],
  ['t_01','study',(t,c,lip)=>warningScene(P3_A,{good:true})],
  ['t_02','swap',(t,c,lip)=>warningScene(P3_A,{good:true})],
  ['e_01','good_line',(t,c,lip)=>warningScene(P3_A,{good:true,dSay:lip('e_01')})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>warningScene(P3_A,{})),
  A_turn: wrapScene('A_turn', ()=>warningScene(P3_A,{good:true})),
  B_hook: wrapScene('B_hook', ()=>warningScene(P3_B,{})),
  B_turn: wrapScene('B_turn', ()=>warningScene(P3_B,{good:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', warningScene(P3_A,{}) + TXT(540,395,'ഈ വാക്ക് പറയല്ലേ',88,'#9e2626')),
  B: () => nsIds('covB', warningScene(P3_B,{good:true}) + TXT(540,395,'പകരം ഇത് പറയൂ',88,'#ffe9a8')),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 110, 440, -46)
s.tap(s.start('t_01'), 740, -33)
s.save()
""")

# 15. pravasi-04 #2 — three-hundred-medicine
save('short-pravasi-04_three-hundred-medicine', """
const TAIL = 1.5;
function medAskScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1260,1080,660,'#9d6b4d')
    + R(195,295,600,260,'#fff9eb',28,'stroke="#2a4d8f" stroke-width="5"')
    + TXT(495,412,o.big||'₹300',116,o.stat?'#1e7047':'#9e2626')
    + TXT(495,495,o.sub||'ചുമയ്ക്കുള്ള മരുന്ന്',36,'#131b3d')
    + G(285,840,.78,nazeera(pal,{say:o.nSay||0,brow:-.75,look:[7,2]}))
    + G(720,840,.78,`<g transform="scale(-1 1)">${umma(pal,{say:o.uSay||0,brow:-.2,look:[7,2]})}</g>`)
    + (o.line ? bubbleBox(495,610,o.line,'#ffcb47','#131b3d',34) : '');
}
const SHOTS = [
  ['h_01','ask_300',(t,c,lip)=>medAskScene(P4_A,{nSay:lip('h_01'),line:'മോളുടെ ചുമയ്ക്ക് മരുന്ന് വാങ്ങണം'})],
  ['h_02','umma_500',(t,c,lip)=>medAskScene(P4_A,{uSay:lip('h_02'),big:'₹500?',sub:'കഴിഞ്ഞ ആഴ്ചയല്ലേ?',line:'ഓരോ തവണയും കണക്ക് പറയണം'})],
  ['t_01','kms_3x',(t,c,lip)=>medAskScene(P4_A,{stat:1,big:'3.1×',sub:'ചികിത്സാ തീരുമാനങ്ങളിൽ പങ്ക്',line:'മാസാമാസം കിട്ടുന്ന വീടുകളിൽ (KMS)'})],
  ['e_01','direct_acct',(t,c,lip)=>medAskScene(P4_A,{stat:1,big:'സ്വന്തം',sub:'അക്കൗണ്ടിൽ മാസാമാസം ചെറിയ തുക'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>medAskScene(P4_A,{line:'₹300 ചോദിക്കണോ?'})),
  A_turn: wrapScene('A_turn', ()=>medAskScene(P4_A,{stat:1,big:'3.1×',sub:'ചികിത്സാ തീരുമാനങ്ങളിൽ പങ്ക്'})),
  B_hook: wrapScene('B_hook', ()=>medAskScene(P4_B,{line:'₹300 ചോദിക്കണോ?'})),
  B_turn: wrapScene('B_turn', ()=>medAskScene(P4_B,{stat:1,big:'3.1×',sub:'ചികിത്സാ തീരുമാനങ്ങളിൽ പങ്ക്'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', medAskScene(P4_A,{big:'₹300',sub:'ചോദിക്കാൻ മടി?'})),
  B: () => nsIds('covB', medAskScene(P4_B,{stat:1,big:'3.1×',sub:'മാസം പൈസ കിട്ടുന്ന ഭാര്യമാർ'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 90, 320, -47)
s.tap(s.start('t_01'), 820, -33)
s.save()
""")

# 16. pravasi-05 #2 — mustard-jar-fight
save('short-pravasi-05_mustard-jar-fight', """
const TAIL = 1.5;
function kitchenSteam(pal, t, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1150,1080,770,'#7c4a34') + R(0,1136,1080,22,'#5e3424')
    // Three neatly lined warehouse-style jars (no mustard!)
    + rep(3,i=>R(180+i*140,460,84,124,['#e96a4f','#59c7d6','#ffc845'][i],14)+R(178+i*140,442,88,24,'#4d3632',6))
    + TXT(495,380,o.top||'കടുകിന്റെ ഡബ്ബ കാണാനില്ല!',44,'#9e2626')
    + G(500,1070,1.75,panProp(0,0,1,t))
    + G(255,835,.72,lisy(pal,{say:o.lSay||0,brow:-.9,mouth:-7}))
    + G(745,835,.72,`<g transform="scale(-1 1)">${jose(pal,{brow:-.6,look:[7,2]})}</g>`);
}
const SHOTS = [
  ['h_01a','smoke',(t,c,lip)=>kitchenSteam(P5_A,t,{top:'എണ്ണ ചൂടായി പുക ഉയർന്നു!'})],
  ['h_01b','no_jar',(t,c,lip)=>kitchenSteam(P5_A,t,{top:'കടുകിന്റെ ഡബ്ബ കാണാനില്ല!'})],
  ['h_02','warehouse',(t,c,lip)=>kitchenSteam(P5_A,t,{top:'ഗോഡൗൺ പോലെ അടുക്കിവെച്ചു'})],
  ['d_01','lisy_18',(t,c,lip)=>kitchenSteam(P5_A,t,{lSay:lip('d_01'),top:'18 വർഷം ഞാനീ വീട് നടത്തിയതാ!'})],
  ['t_01a','his_place',(t,c,lip)=>kitchenSteam(P5_B,t,{top:'അയാൾക്ക് വീട്ടിലൊരു സ്ഥാനം വേണം'})],
  ['t_01b','her_place',(t,c,lip)=>kitchenSteam(P5_B,t,{top:'അവൾക്ക് സ്ഥാനം പോവുമോ എന്ന് പേടി'})],
  ['e_01','end_q',(t,c,lip)=>kitchenSteam(P5_A,t,{top:'ആരുടെ സ്ഥാനമാണ് മാറിയത്?'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>kitchenSteam(P5_A,1.2,{})),
  A_turn: wrapScene('A_turn', ()=>kitchenSteam(P5_B,1.2,{top:'സ്ഥാനം പോവുമോ എന്ന് പേടി'})),
  B_hook: wrapScene('B_hook', ()=>kitchenSteam(P5_B,1.2,{})),
  B_turn: wrapScene('B_turn', ()=>kitchenSteam(P5_A,1.2,{top:'സ്ഥാനം പോവുമോ എന്ന് പേടി'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', defs(P5_A)+R(0,0,1080,1920,'#f2c58d')+G(540,1060,2.6,panProp(0,0,1,1.2))+TXT(540,420,'കടുക് എവിടെ?',108,'#131b3d')),
  B: () => nsIds('covB', kitchenSteam(P5_B,1.2,{top:'കടുക് എവിടെ?'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 650, 2900, -40)   # gentle pan sizzle
s.tap(s.start('d_01'), 580, -33)
s.save()
""")

# 17. pravasi-06 #2 — last-seen-trap
save('short-pravasi-06_last-seen-trap', """
const TAIL = 1.5;
function lastSeenScene(pal, o={}) {
  const hidden = !!o.hidden;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(155,540,680,330,'#131d3d',40,'stroke="#5a82c9" stroke-width="6"')
    + TXT(390,665,'Last Seen',46,'#eef6ff')
    + R(575,610,188,92,hidden?'#424d73':'#27b875',46)
    + C(hidden?620:716,656,36,'#ffffff')
    + TXT(495,785,hidden?'മറച്ചുവെച്ചു → സംശയം ഇരട്ടിച്ചു':'10 മിനിറ്റ് കൂടുമ്പോൾ പരിശോധന',32,hidden?'#ff9f94':'#7bf0b8')
    + G(300,1030,.72,sreeja(pal,{brow:-.9,look:[6,2]}))
    + G(740,1030,.72,`<g transform="scale(-1 1)">${manoj(pal,{tee:1,brow:-.7})}</g>`)
    + (o.stat ? R(135,1275,720,96,'#ffcb47',20)+TXT(495,1338,o.stat,32,'#131b3d') : '');
}
const SHOTS = [
  ['h_01','ten_min',(t,c,lip)=>lastSeenScene(P6_A,{})],
  ['h_02','undone',(t,c,lip)=>lastSeenScene(P6_A,{stat:'ശ്രദ്ധ പോയപ്പോൾ തയ്യൽ തെറ്റി'})],
  ['t_01','hid_toggle',(t,c,lip)=>lastSeenScene(P6_A,{hidden:true})],
  ['t_02a','ask_hide',(t,c,lip)=>lastSeenScene(P6_A,{hidden:true,stat:'ചോദിക്കും ↔ ഒളിക്കും'})],
  ['t_02b','study_74',(t,c,lip)=>lastSeenScene(P6_A,{hidden:true,stat:'74 പഠനങ്ങളിലും സന്തോഷം കുറഞ്ഞു'})],
  ['e_01','doubled',(t,c,lip)=>lastSeenScene(P6_B,{hidden:true,stat:'സംശയം ഇരട്ടിക്കുകയാണ് ചെയ്തത്'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>lastSeenScene(P6_A,{})),
  A_turn: wrapScene('A_turn', ()=>lastSeenScene(P6_A,{hidden:true,stat:'74 പഠനങ്ങളിലും'})),
  B_hook: wrapScene('B_hook', ()=>lastSeenScene(P6_B,{})),
  B_turn: wrapScene('B_turn', ()=>lastSeenScene(P6_B,{hidden:true,stat:'74 പഠനങ്ങളിലും'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', defs(P6_A)+R(0,0,1080,1920,'#101830')+R(180,680,720,260,'#1c2a4d',130)+C(320,810,98,'#ff7f73')+TXT(540,460,'Last seen മറച്ചു?',88,'#fff7e8')+TXT(540,1130,'സംശയം കുറഞ്ഞോ? ഇരട്ടിച്ചോ?',46,'#ffcb47')),
  B: () => nsIds('covB', lastSeenScene(P6_B,{hidden:true,stat:'74 പഠനങ്ങൾ'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 65, 220, -49)
s.tap(s.start('t_01'), 520, -32)
s.save()
""")

# 18. pravasi-07 #2 — rainy-auto-rumour
save('short-pravasi-07_rainy-auto-rumour', """
const TAIL = 1.5;
function rumourScene(pal, t, o={}) {
  const step = o.step ?? 1;
  return defs(pal) + R(0,0,1080,1920,'url(#sky)')
    + rep(14,i=>L(`M${(i*92)%1080} ${((t*420+i*150)%1920)}l-28 96`,'#c9e8ff',3,'opacity=".32"'))
    + R(0,1260,1080,660,'#2e3c52')
    // Cute flat-vector yellow-black Kerala auto rickshaw
    + G(500,1140,1.25,P('M-160 0V-130Q-140 -195 40 -195Q140 -195 160 -120V0Z','#22283a')+P('M-150 -10H150V-85H-150Z','#ffcb3b')+R(-110,-165,120,70,'#a6dcf5',10)+C(-95,8,34,'#121622')+C(100,8,34,'#121622'))
    // Chain nodes spreading Day 1 -> Day 4 Sharjah
    + R(95,305,790,340,'#131b3d',28,'opacity=".9"')
    + rep(4,i=>{const x=195+i*195,on=i<step;return C(x,445,42,on?'#ffcb47':'#3a4a7a')+TXT(x,458,`D${i+1}`,28,on?'#131b3d':'#cdd6ee');})
    + TXT(495,568,o.label||'1 മഴ, 1 ഓട്ടോ → 4 ദിവസത്തിൽ ഷാർജ',32,'#ffe9a8');
}
const SHOTS = [
  ['h_01','rain_auto',(t,c,lip)=>rumourScene(P7_A,t,{step:1,label:'അമ്മ വിളിച്ച ഒരു ഓട്ടോ'})],
  ['h_02a','day1',(t,c,lip)=>rumourScene(P7_A,t,{step:2,label:'ദിവസം 1: ഒരാൾ കണ്ടു'})],
  ['h_02b','day2',(t,c,lip)=>rumourScene(P7_A,t,{step:3,label:'ദിവസം 2: എന്നുമുള്ള യാത്രയായി!'})],
  ['h_03','sharjah_call',(t,c,lip)=>rumourScene(P7_A,t,{step:4,label:'ദിവസം 4: ഷാർജയിലേക്ക് കോൾ!'})],
  ['t_01','illusory',(t,c,lip)=>rumourScene(P7_A,t,{step:4,label:'2-3 തവണ കേട്ടാൽ സത്യമെന്ന് തോന്നും'})],
  ['e_01','end_line',(t,c,lip)=>rumourScene(P7_B,t,{step:4,label:'രണ്ടാമത് കേൾക്കുന്ന നുണയും സത്യം പോലെയാണ്'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>rumourScene(P7_A,1.2,{step:2})),
  A_turn: wrapScene('A_turn', ()=>rumourScene(P7_A,1.2,{step:4,label:'ദിവസം 4: ഷാർജയിലേക്ക് കോൾ!'})),
  B_hook: wrapScene('B_hook', ()=>rumourScene(P7_B,1.2,{step:2})),
  B_turn: wrapScene('B_turn', ()=>rumourScene(P7_B,1.2,{step:4,label:'ദിവസം 4: ഷാർജയിലേക്ക് കോൾ!'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', rumourScene(P7_A,1.2,{step:4}) + TXT(540,770,'ഒരു മഴ, നാല് ദിവസം',76,'#fff7e0','stroke="#131b3d" stroke-width="16" paint-order="stroke"')),
  B: () => nsIds('covB', rumourScene(P7_B,1.2,{step:4})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 700, 3600, -39)   # soft monsoon rain
s.tap(s.start('h_03'), 440, -32)
s.save()
""")

# 19. kerala-04 #2 — upper-floor-cost
save('short-kerala-04_upper-floor-cost', """
const TAIL = 1.5;
function terraceScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#sky)')
    + R(155,720,770,420,'#f2ead8') + R(135,690,810,36,'#b85c42')
    + R(155,440,770,250,o.empty?'#dfe4eb':'#fff7e5')
    + rep(3,i=>R(235+i*220,510,120,120,'#46586e',6))
    // Giant hanging price tag on upper floor
    + G(700,490,1,R(-165,-68,330,136,'#c23a3a',18)+TXT(0,16,o.tag||'വില: 4 വർഷം',44,'#fff7e0'))
    + G(285,840,.72,ash(pal,{age:o.age??2,say:o.aSay||0,brow:-.8}));
}
const SHOTS = [
  ['h_01','neighbour_q',(t,c,lip)=>terraceScene(K4_A,{age:1,tag:'₹8 ലക്ഷം?'})],
  ['h_02a','built_floor',(t,c,lip)=>terraceScene(K4_A,{age:1,empty:1,tag:'₹8 ലക്ഷം',aSay:lip('h_02a')})],
  ['h_02b','nobody_lived',(t,c,lip)=>terraceScene(K4_B,{age:2,empty:1,tag:'ആരുമില്ല'})],
  ['t_01','four_years',(t,c,lip)=>terraceScene(K4_B,{age:2,empty:1,tag:'വില: 4 വർഷം'})],
  ['e_01','ammu_erase',(t,c,lip)=>terraceScene(K4_B,{age:2,empty:1,tag:'മായ്ക്കണോ അച്ഛാ?'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>terraceScene(K4_A,{age:1,tag:'₹8 ലക്ഷം?'})),
  A_turn: wrapScene('A_turn', ()=>terraceScene(K4_A,{age:2,empty:1,tag:'വില: 4 വർഷം'})),
  B_hook: wrapScene('B_hook', ()=>terraceScene(K4_B,{age:1,tag:'₹8 ലക്ഷം?'})),
  B_turn: wrapScene('B_turn', ()=>terraceScene(K4_B,{age:2,empty:1,tag:'വില: 4 വർഷം'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', terraceScene(K4_A,{age:2,empty:1,tag:'വില: 4 വർഷം'}) + TXT(540,340,'₹8 ലക്ഷം അല്ല!',92,'#131b3d')),
  B: () => nsIds('covB', terraceScene(K4_B,{age:2,empty:1,tag:'4 വർഷം'})),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 110, 420, -47)
s.tap(s.start('t_01'), 500, -32)
s.save()
""")

# 20. general-22 #2 — who-hurts-longer
save('short-general-22_who-hurts-longer', """
const TAIL = 1.5;
function timelineScene(pal, o={}) {
  const show = o.show ?? 1;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(100,420,800,720,'#171b3d',30,'stroke="#6d64a8" stroke-width="5"')
    + TXT(500,515,'ബ്രേക്കപ്പിന് ശേഷം വേദന',42,'#ffd27a')
    + TXT(250,625,'സ്ത്രീകൾ',34,'#ff8ea8') + R(180,655,Math.round(520*show),48,'#f0647e',24) + TXT(755,692,'6.84',28,'#ff8ea8')
    + TXT(250,795,'പുരുഷന്മാർ',34,'#7ec5ff') + R(180,825,Math.round(490*show),48,'#58a9de',24) + TXT(725,862,'6.58',28,'#7ec5ff')
    + (o.long ? R(165,935,670,130,'#ffcb47',22)+TXT(500,1016,'1 വർഷത്തിലധികം: ആണുങ്ങൾ കൂടുതൽ',32,'#131b3d') : '')
    + G(285,1120,.62,neethu(pal,{brow:-.6,cry:.5}))
    + G(715,1120,.62,`<g transform="scale(-1 1)">${vivek(pal,{brow:-.6,mouth:-4})}</g>`);
}
const SHOTS = [
  ['h_01','who_more',(t,c,lip)=>timelineScene(G22_A,{show:.5})],
  ['h_02','day1_gap',(t,c,lip)=>timelineScene(G22_A,{show:1})],
  ['t_01','over_1yr',(t,c,lip)=>timelineScene(G22_A,{show:1,long:true})],
  ['t_02','pew_gap',(t,c,lip)=>timelineScene(G22_B,{show:1,long:true})],
  ['e_01','ask_twice',(t,c,lip)=>timelineScene(G22_A,{show:1,long:true})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>timelineScene(G22_A,{show:1})),
  A_turn: wrapScene('A_turn', ()=>timelineScene(G22_A,{show:1,long:true})),
  B_hook: wrapScene('B_hook', ()=>timelineScene(G22_B,{show:1})),
  B_turn: wrapScene('B_turn', ()=>timelineScene(G22_B,{show:1,long:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
""", """
const COVERS = {
  A: () => nsIds('covA', timelineScene(G22_A,{show:1,long:true}) + TXT(540,340,'ആർക്കാ കൂടുതൽ വേദന?',72,'#ffd27a')),
  B: () => nsIds('covB', timelineScene(G22_B,{show:1,long:true}) + TXT(540,340,'1 വർഷം കഴിഞ്ഞാലും…',76,'#fff7e8')),
};
""", """
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound
s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 75, 290, -47)
s.whoosh(s.start('t_01'), 0.4, 240, 1500)
s.save()
""")
