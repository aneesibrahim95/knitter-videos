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
  ['s_01', 'rel_says_0', (t,c,lip)=>defs(P2_B)+R(0,0,1080,1920,'url(#wall)')+G(495,780,1.15,relative(P2_B,{smile:1,say:lip('s_01')}))+bubbleBox(495,270,'“നിനക്കെന്താ ഒരു കുറവ്?”','#fff6df','#131b3d',44)],
  ['s_02', 'rel_says_1', (t,c,lip)=>defs(P2_B)+R(0,0,1080,1920,'url(#wall)')+G(495,780,1.15,relative(P2_B,{smile:1,say:lip('s_02')}))+bubbleBox(495,270,'“നിനക്കെന്താ ഒരു കുറവ്?”','#fff6df','#131b3d',44)],
  ['s_03', 'eight_house_2', (t,c,lip)=>houseEight(P2_A,{tag:'8 പേരുള്ള വീട്'})],
  ['s_04', 'eight_house_3', (t,c,lip)=>houseEight(P2_A,{tag:'8 പേരുള്ള വീട്'})],
  ['s_05', 'lonely_feel_4', (t,c,lip)=>houseEight(P2_A,{tag:'എന്നിട്ടും വല്ലാത്ത ഒറ്റപ്പെടൽ',cry:.9})],
  ['s_06', 'nine_of_15_5', (t,c,lip)=>houseEight(P2_A,{tag:'15-ൽ 9 പഠനങ്ങളിലും ഉയർന്ന റിസ്ക്'})],
  ['s_07', 'nine_of_15_6', (t,c,lip)=>houseEight(P2_A,{tag:'15-ൽ 9 പഠനങ്ങളിലും ഉയർന്ന റിസ്ക്'})],
  ['s_08', 'not_ungrateful_7', (t,c,lip)=>houseEight(P2_A,{tag:'നന്ദിയില്ലാത്തതുകൊണ്ടല്ല',cry:.3})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>houseEight(P2_A,{tag:'8 പേരുണ്ട്, എന്നിട്ടും…'})),
  A_turn: wrapScene('A_turn', ()=>houseEight(P2_A,{tag:'15-ൽ 9 പഠനങ്ങളിലും'})),
  B_hook: wrapScene('B_hook', ()=>houseEight(P2_B,{tag:'8 പേരുണ്ട്, എന്നിട്ടും…'})),
  B_turn: wrapScene('B_turn', ()=>houseEight(P2_B,{tag:'15-ൽ 9 പഠനങ്ങളിലും'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
