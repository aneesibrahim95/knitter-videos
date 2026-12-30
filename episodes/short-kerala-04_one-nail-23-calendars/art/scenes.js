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
  ['s_01', 'pull_23_0', (t,c,lip)=>nailWallScene(K4_A,{aSay:lip('s_01')})],
  ['s_02', 'pull_23_1', (t,c,lip)=>nailWallScene(K4_A,{aSay:lip('s_02')})],
  ['s_03', 'faded_note_2', (t,c,lip)=>nailWallScene(K4_A,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'കഴിഞ്ഞാൽ തിരിച്ചു പോവും'})],
  ['s_04', 'five_yrs_3', (t,c,lip)=>nailWallScene(K4_A,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'പക്ഷേ പോയത് 23!'})],
  ['s_05', 'two_envelopes_4', (t,c,lip)=>nailWallScene(K4_B,{top:'2 കവർ നിയമം',mid:'കൂടുതൽ മിച്ചം',sub:'Soman & Cheema 2011'})],
  ['s_06', 'write_now_5', (t,c,lip)=>nailWallScene(K4_B,{top:'ഇന്നുതന്നെ എഴുതൂ',mid:'എത്ര? എന്ന്?',sub:'മടങ്ങുന്ന മാസം വ്യക്തമാക്കാം'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>nailWallScene(K4_A,{})),
  A_turn: wrapScene('A_turn', ()=>nailWallScene(K4_A,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'പക്ഷേ പോയത് 23!'})),
  B_hook: wrapScene('B_hook', ()=>nailWallScene(K4_B,{})),
  B_turn: wrapScene('B_turn', ()=>nailWallScene(K4_B,{bottom:1,top:'1998 • ആദ്യ പേജ്',mid:'5 വർഷം',sub:'പക്ഷേ പോയത് 23!'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
