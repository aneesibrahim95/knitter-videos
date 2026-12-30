const TAIL = 1.5;
function porchScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + C(540,560,460,'url(#glow)','style="mix-blend-mode:screen"')
    + R(0,1260,1080,660,'#2a1d36')
    + G(500,760,1.12,omana(pal,{say:o.oSay||0,brow:-.75,cry:o.cry??.4,mouth:-5,nod:6}))
    + (o.note ? R(105,1275,780,104,'#fff6df',22)+TXT(495,1342,o.note,32,'#1b1d36') : '');
}
const SHOTS = [
  ['s_01', 'she_came_0', (t,c,lip)=>porchScene(P7_A,{note:'അതേ ചേച്ചി വൈകിട്ട് വീട്ടിൽ വന്നു'})],
  ['s_02', 'she_came_1', (t,c,lip)=>porchScene(P7_A,{note:'അതേ ചേച്ചി വൈകിട്ട് വീട്ടിൽ വന്നു'})],
  ['s_03', 'fourteen_yrs_2', (t,c,lip)=>porchScene(P7_A,{oSay:lip('s_03'),note:'14 വർഷം ഭർത്താവ് ഗൾഫിലായിരുന്നു'})],
  ['s_04', 'no_good_saree_3', (t,c,lip)=>porchScene(P7_A,{oSay:lip('s_04'),cry:.8,note:'നല്ലൊരു സാരി പോലും ഉടുത്തിട്ടില്ല'})],
  ['s_05', 'same_question_4', (t,c,lip)=>porchScene(P7_B,{oSay:lip('s_05'),cry:.6,note:'അന്ന് എന്നോട് ചോദിച്ച ചോദ്യം തന്നെയാ'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>porchScene(P7_A,{note:'14 വർഷം, ഒരു സാരി'})),
  A_turn: wrapScene('A_turn', ()=>porchScene(P7_A,{cry:.8,note:'നല്ലൊരു സാരി ഉടുത്തിട്ടില്ല'})),
  B_hook: wrapScene('B_hook', ()=>porchScene(P7_B,{note:'14 വർഷം, ഒരു സാരി'})),
  B_turn: wrapScene('B_turn', ()=>porchScene(P7_B,{cry:.8,note:'നല്ലൊരു സാരി ഉടുത്തിട്ടില്ല'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
