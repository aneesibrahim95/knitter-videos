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
  ['s_01', 'smoke_0', (t,c,lip)=>kitchenSteam(P5_A,t,{top:'എണ്ണ ചൂടായി പുക ഉയർന്നു!'})],
  ['s_02', 'no_jar_1', (t,c,lip)=>kitchenSteam(P5_A,t,{top:'കടുകിന്റെ ഡബ്ബ കാണാനില്ല!'})],
  ['s_03', 'warehouse_2', (t,c,lip)=>kitchenSteam(P5_A,t,{top:'ഗോഡൗൺ പോലെ അടുക്കിവെച്ചു'})],
  ['s_04', 'lisy_18_3', (t,c,lip)=>kitchenSteam(P5_A,t,{lSay:lip('s_04'),top:'18 വർഷം ഞാനീ വീട് നടത്തിയതാ!'})],
  ['s_05', 'his_place_4', (t,c,lip)=>kitchenSteam(P5_B,t,{top:'അയാൾക്ക് വീട്ടിലൊരു സ്ഥാനം വേണം'})],
  ['s_06', 'her_place_5', (t,c,lip)=>kitchenSteam(P5_B,t,{top:'അവൾക്ക് സ്ഥാനം പോവുമോ എന്ന് പേടി'})],
  ['s_07', 'end_q_6', (t,c,lip)=>kitchenSteam(P5_A,t,{top:'ആരുടെ സ്ഥാനമാണ് മാറിയത്?'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>kitchenSteam(P5_A,1.2,{})),
  A_turn: wrapScene('A_turn', ()=>kitchenSteam(P5_B,1.2,{top:'സ്ഥാനം പോവുമോ എന്ന് പേടി'})),
  B_hook: wrapScene('B_hook', ()=>kitchenSteam(P5_B,1.2,{})),
  B_turn: wrapScene('B_turn', ()=>kitchenSteam(P5_A,1.2,{top:'സ്ഥാനം പോവുമോ എന്ന് പേടി'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
