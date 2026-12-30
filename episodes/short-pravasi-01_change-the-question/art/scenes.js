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
  ['s_01', 'why_nothing_0', (t,c,lip)=>bottleCall(P1_A,{card:'വേറെന്താ? → ഒന്നുമില്ല'})],
  ['s_02', 'why_nothing_1', (t,c,lip)=>bottleCall(P1_A,{card:'വേറെന്താ? → ഒന്നുമില്ല'})],
  ['s_03', 'whole_day_2', (t,c,lip)=>bottleCall(P1_A,{card:'ദിവസം മുഴുവൻ തിരയണം'})],
  ['s_04', 'whole_day_3', (t,c,lip)=>bottleCall(P1_A,{card:'ദിവസം മുഴുവൻ തിരയണം'})],
  ['s_05', 'follow_up_4', (t,c,lip)=>bottleCall(P1_A,{card:'“എന്നിട്ടെന്തായി?”'})],
  ['s_06', 'follow_up_5', (t,c,lip)=>bottleCall(P1_A,{card:'“എന്നിട്ടെന്തായി?”'})],
  ['s_07', 'smile_q_6', (t,c,lip)=>bottleCall(P1_B,{sSay:lip('s_07'),card:'ഇന്ന് ചിരിപ്പിച്ച കാര്യം?'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>bottleCall(P1_A,{card:'ചോദ്യം മാറ്റിക്കേ!'})),
  A_turn: wrapScene('A_turn', ()=>bottleCall(P1_A,{card:'“എന്നിട്ടെന്തായി?”'})),
  B_hook: wrapScene('B_hook', ()=>bottleCall(P1_B,{card:'ചോദ്യം മാറ്റിക്കേ!'})),
  B_turn: wrapScene('B_turn', ()=>bottleCall(P1_B,{card:'“എന്നിട്ടെന്തായി?”'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
