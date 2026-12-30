const TAIL = 1.5;
function warningScene(pal, o={}) {
  const good = !!o.good;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1260,1080,660,pal.floor||'#c98c66')
    + R(105,510,780,175,good?'#e6f8ea':'#ffe1dc',26,`stroke="${good?'#248f5a':'#c93a3a'}" stroke-width="6"`)
    + TXT(495,584,good?'പകരം പറയാം:':'പറയുന്നത്:',30,good?'#1e7047':'#9e2626')
    + TXT(495,646,good?'“ഇത് രാത്രി അച്ഛനെ കാണിക്കാം.”':'“അച്ഛനിങ്ങോട്ട് വരട്ടെ!”',38,'#131b3d')
    + (good?'':L('M150 636L840 636','#c93a3a',9,'opacity=".8"'))
    + G(310,820,.72,divyaStand(pal,{say:o.dSay||0,brow:good?.5:-.7,smile:good?1:0}))
    + G(700,1040,.68,`<g transform="scale(-1 1)">${aadi(pal,{smile:good?1:0,brow:good?.6:-1,mouth:good?8:-8})}</g>`);
}
const SHOTS = [
  ['h_01','warn',(t,c,lip)=>warningScene(P3_A,{dSay:lip('h_01')})],
  ['h_02a','tired',(t,c,lip)=>warningScene(P3_A,{})],
  ['h_02b','fear',(t,c,lip)=>warningScene(P3_B,{})],
  ['t_01','study',(t,c,lip)=>warningScene(P3_A,{good:true})],
  ['t_02','swap',(t,c,lip)=>warningScene(P3_A,{good:true})],
  ['e_01','good_line',(t,c,lip)=>warningScene(P3_A,{good:true,dSay:lip('e_01')})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>warningScene(P3_A,{})),
  A_turn: wrapScene('A_turn', ()=>warningScene(P3_A,{good:true})),
  B_hook: wrapScene('B_hook', ()=>warningScene(P3_B,{})),
  B_turn: wrapScene('B_turn', ()=>warningScene(P3_B,{good:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
