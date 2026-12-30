const TAIL = 1.5;
function verandaScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + C(540,420,480,'url(#glow)','style="mix-blend-mode:screen"')
    + R(0,1260,1080,660,'#1b142d')
    + G(285,840,.76,jose(pal,{say:o.jSay||0,brow:-.85,mouth:-6}))
    + G(720,840,.76,`<g transform="scale(-1 1)">${lisy(pal,{say:o.lSay||0,smile:o.warm?1:0,brow:o.warm?.5:-.4})}</g>`)
    + (o.box ? bubbleBox(495,340,o.box,o.bg||'#fff6df','#131b3d',34) : '')
    + (o.stat ? R(115,1290,760,130,'#ffcb47',22)+TXT(495,1346,'18 ലക്ഷം തിരിച്ചെത്തിയ പ്രവാസികൾ',32,'#131b3d')+TXT(495,1394,'ജോലി പോയത് ഏറ്റവും വലിയ കാരണം (KMS 2023)',26,'#131b3d') : '');
}
const SHOTS = [
  ['h_01a','not_quit',(t,c,lip)=>verandaScene(P5_A,{jSay:lip('h_01a'),box:'“ഞാൻ മതിയാക്കി പോന്നതല്ല ലിസീ.”'})],
  ['h_01b','laid_off',(t,c,lip)=>verandaScene(P5_A,{jSay:lip('h_01b'),box:'“കമ്പനി പറഞ്ഞുവിട്ടതാ.”'})],
  ['t_01','kms_18l',(t,c,lip)=>verandaScene(P5_A,{stat:1})],
  ['h_02','fear_unwanted',(t,c,lip)=>verandaScene(P5_A,{jSay:lip('h_02'),box:'“ആർക്കും വേണ്ടെന്ന് തോന്നി.”'})],
  ['e_01a','lissy_wait',(t,c,lip)=>verandaScene(P5_B,{lSay:lip('e_01a'),warm:1,box:'“18 വർഷം ഞാൻ കാത്തിരുന്നത് ജോസേട്ടനെയാ.”',bg:'#ffcb47'})],
  ['e_01b','not_sms',(t,c,lip)=>verandaScene(P5_B,{lSay:lip('e_01b'),warm:1,box:'“ബാങ്കിന്റെ മെസ്സേജല്ല.”',bg:'#ffcb47'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>verandaScene(P5_A,{box:'ജോലി പോയതാ…'})),
  A_turn: wrapScene('A_turn', ()=>verandaScene(P5_A,{stat:1})),
  B_hook: wrapScene('B_hook', ()=>verandaScene(P5_B,{box:'ജോലി പോയതാ…'})),
  B_turn: wrapScene('B_turn', ()=>verandaScene(P5_B,{warm:1,box:'“കാത്തിരുന്നത് ജോസേട്ടനെയാ.”',bg:'#ffcb47'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
