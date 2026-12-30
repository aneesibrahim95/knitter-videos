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
