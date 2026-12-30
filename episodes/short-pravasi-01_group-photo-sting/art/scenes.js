const TAIL = 1.5;
function photoScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(125,270,740,730,'#131b3d',38,'stroke="#ffd267" stroke-width="6"')
    + R(155,310,680,550,'#bfe9ff',20)
    + `<clipPath id="wp"><rect x="155" y="310" width="680" height="550" rx="20"/></clipPath>`
    + `<g clip-path="url(#wp)">${R(155,310,680,550,'#85d0f2')}${R(155,700,680,160,'#d99e72')}${G(310,695,1.0,scooter(pal))}${G(465,455,.68,reena(pal,{smile:1,brow:.6}))}</g>`
    + TXT(495,930,'ഫാമിലി ഗ്രൂപ്പ് • ഞായർ 10:42',32,'#ffe9a8')
    + G(255,1235,.66,saji(pal,{say:o.sSay||0,brow:-.9,mouth:-7,look:[6,2]}))
    + G(740,1235,.66,`<g transform="scale(-1 1)">${reena(pal,{say:o.rSay||0,brow:-.8,mouth:-6,look:[6,2]})}</g>`)
    + (o.line ? bubbleBox(495,1045,o.line,o.bg||'#fff6df','#131b3d',36) : '');
}
const SHOTS = [
  ['h_01','photo_pop',(t,c,lip)=>photoScene(P1_A,{line:'ഫാമിലി ഗ്രൂപ്പിലെ ഫോട്ടോ!'})],
  ['d_01','saji_hurt',(t,c,lip)=>photoScene(P1_A,{sSay:lip('d_01'),line:'എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?',bg:'#dbe7ff'})],
  ['d_02','reena_ans',(t,c,lip)=>photoScene(P1_A,{rSay:lip('d_02'),line:'അച്ചായൻ ഒന്നും ചോദിച്ചില്ലല്ലോ?',bg:'#ffebd2'})],
  ['d_03','saji_def',(t,c,lip)=>photoScene(P1_A,{sSay:lip('d_03'),line:'ദിവസവും ചോദിക്കാറില്ലേ, വേറെന്താന്ന്?',bg:'#dbe7ff'})],
  ['e_01','punchline',(t,c,lip)=>photoScene(P1_A,{rSay:lip('e_01'),line:'ഫോൺ വെക്കാന്നേരത്തല്ലേ?',bg:'#ffcb47'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>photoScene(P1_A,{line:'എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?'})),
  A_turn: wrapScene('A_turn', ()=>photoScene(P1_A,{line:'ഫോൺ വെക്കാന്നേരത്തല്ലേ?',bg:'#ffcb47'})),
  B_hook: wrapScene('B_hook', ()=>photoScene(P1_B,{line:'എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?'})),
  B_turn: wrapScene('B_turn', ()=>photoScene(P1_B,{line:'ഫോൺ വെക്കാന്നേരത്തല്ലേ?',bg:'#ffcb47'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
