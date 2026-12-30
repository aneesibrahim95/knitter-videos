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
  ['s_01', 'fix_car_0', (t,c,lip)=>toyCarScene(P3_A,{wheelOff:32,close:0,note:'പിടിച്ചെടുക്കാതെ നിലത്തിരുന്നു'})],
  ['s_02', 'fix_car_1', (t,c,lip)=>toyCarScene(P3_A,{wheelOff:32,close:0,note:'പിടിച്ചെടുക്കാതെ നിലത്തിരുന്നു'})],
  ['s_03', 'door_peek_2', (t,c,lip)=>toyCarScene(P3_A,{wheelOff:32,close:0.15,note:'വാതിലിന്റെ പുറകിൽ നിന്ന് നോക്കി'})],
  ['s_04', 'screwdriver_3', (t,c,lip)=>toyCarScene(P3_A,{wheelOff:26,close:0.4,note:'“ആ സ്ക്രൂഡ്രൈവർ കൊടുക്കാമോ?”'})],
  ['s_05', 'where_wheel_4', (t,c,lip)=>toyCarScene(P3_A,{wheelOff:16,close:0.65,pSay:lip('s_05'),note:'“ഈ ചക്രം എവിടെയാ വെക്കേണ്ടത്?”'})],
  ['s_06', 'avide_5', (t,c,lip)=>toyCarScene(P3_A,{wheelOff:6,close:0.8,aSay:lip('s_06'),note:'“അവിടെ.”'})],
  ['s_07', 'beside_dad_6', (t,c,lip)=>toyCarScene(P3_A,{wheelOff:0,close:1.0,note:'വണ്ടി ഓടിയപ്പോൾ തൊട്ടടുത്തിരുന്നു'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>toyCarScene(P3_A,{wheelOff:30,close:.15,note:'പിടിച്ചെടുക്കണ്ട!'})),
  A_turn: wrapScene('A_turn', ()=>toyCarScene(P3_A,{wheelOff:0,close:1,note:'തൊട്ടടുത്തിരുന്നു'})),
  B_hook: wrapScene('B_hook', ()=>toyCarScene(P3_B,{wheelOff:30,close:.15,note:'പിടിച്ചെടുക്കണ്ട!'})),
  B_turn: wrapScene('B_turn', ()=>toyCarScene(P3_B,{wheelOff:0,close:1,note:'തൊട്ടടുത്തിരുന്നു'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
