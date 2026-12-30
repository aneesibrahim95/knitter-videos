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
  ['s_01', 'cam_flip_0', (t,c,lip)=>bunkRoom(P6_A,{mSay:lip('s_01'),note:'6 പേർ താമസിക്കുന്ന മുറി'})],
  ['s_02', 'cam_flip_1', (t,c,lip)=>bunkRoom(P6_A,{mSay:lip('s_02'),note:'6 പേർ താമസിക്കുന്ന മുറി'})],
  ['s_03', 'twelve_hr_2', (t,c,lip)=>bunkRoom(P6_A,{mSay:lip('s_03'),note:'12 മണിക്കൂർ ബൈക്ക് ഡ്യൂട്ടി'})],
  ['s_04', 'comedy_3', (t,c,lip)=>bunkRoom(P6_A,{mSay:lip('s_04'),note:'വെറും കോമഡി വീഡിയോ'})],
  ['s_05', 'comedy_4', (t,c,lip)=>bunkRoom(P6_A,{mSay:lip('s_05'),note:'വെറും കോമഡി വീഡിയോ'})],
  ['s_06', 'repetti_5', (t,c,lip)=>bunkRoom(P6_B,{note:'തിരക്കുള്ള ദിവസങ്ങളിൽ ഒതുങ്ങിയിരിക്കും'})],
  ['s_07', 'tired_not_cold_6', (t,c,lip)=>bunkRoom(P6_B,{note:'സ്നേഹം കുറഞ്ഞിട്ടല്ല, തളർന്നിട്ടാണ്'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>bunkRoom(P6_A,{note:'12 മണിക്കൂർ ഡ്യൂട്ടി'})),
  A_turn: wrapScene('A_turn', ()=>bunkRoom(P6_A,{note:'സ്നേഹം കുറഞ്ഞിട്ടല്ല, തളർന്നിട്ടാണ്'})),
  B_hook: wrapScene('B_hook', ()=>bunkRoom(P6_B,{note:'12 മണിക്കൂർ ഡ്യൂട്ടി'})),
  B_turn: wrapScene('B_turn', ()=>bunkRoom(P6_B,{note:'സ്നേഹം കുറഞ്ഞിട്ടല്ല, തളർന്നിട്ടാണ്'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
