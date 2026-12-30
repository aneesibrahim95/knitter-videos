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
