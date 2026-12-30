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
  ['s_01', 'ten_min_0', (t,c,lip)=>lastSeenScene(P6_A,{})],
  ['s_02', 'undone_1', (t,c,lip)=>lastSeenScene(P6_A,{stat:'ശ്രദ്ധ പോയപ്പോൾ തയ്യൽ തെറ്റി'})],
  ['s_03', 'hid_toggle_2', (t,c,lip)=>lastSeenScene(P6_A,{hidden:true})],
  ['s_04', 'ask_hide_3', (t,c,lip)=>lastSeenScene(P6_A,{hidden:true,stat:'ചോദിക്കും ↔ ഒളിക്കും'})],
  ['s_05', 'study_74_4', (t,c,lip)=>lastSeenScene(P6_A,{hidden:true,stat:'74 പഠനങ്ങളിലും സന്തോഷം കുറഞ്ഞു'})],
  ['s_06', 'doubled_5', (t,c,lip)=>lastSeenScene(P6_B,{hidden:true,stat:'സംശയം ഇരട്ടിക്കുകയാണ് ചെയ്തത്'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>lastSeenScene(P6_A,{})),
  A_turn: wrapScene('A_turn', ()=>lastSeenScene(P6_A,{hidden:true,stat:'74 പഠനങ്ങളിലും'})),
  B_hook: wrapScene('B_hook', ()=>lastSeenScene(P6_B,{})),
  B_turn: wrapScene('B_turn', ()=>lastSeenScene(P6_B,{hidden:true,stat:'74 പഠനങ്ങളിലും'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
