const TAIL = 1.5;
function weddingScene(pal, o={}) {
  const good = !!o.good;
  return defs(pal) + R(0,0,1080,1920,'url(#sky)')
    + R(0,220,1080,86,'#c9453a') + rep(9,i=>P(`M${i*120} 306l60 58l60 -58Z`,i%2?'#ffcb47':'#fff7e0'))
    + R(0,1260,1080,660,'#c98c66')
    + R(105,460,780,185,good?'#e6f8ea':'#ffe1dc',26,`stroke="${good?'#248f5a':'#c93a3a'}" stroke-width="6"`)
    + TXT(495,536,good?'പകരം ചോദിക്കാം:':'ചോദിക്കല്ലേ:',30,good?'#1e7047':'#9e2626')
    + TXT(495,602,good?'“ജോലി ഇഷ്ടപ്പെടുന്നുണ്ടോ?”':'“എത്ര ശമ്പളമുണ്ട്?”',40,'#131b3d')
    + (good?'':L('M170 590L820 590','#c93a3a',9))
    + G(310,820,.76,shajir(pal,{say:o.sSay||0,smile:good?1:0,brow:good?.5:-.3}))
    + G(720,835,.72,`<g transform="scale(-1 1)">${shopUncle(pal,{smile:1})}</g>`);
}
const SHOTS = [
  ['s_01', 'gossip_confess_0', (t,c,lip)=>weddingScene(SH_A,{sSay:lip('s_01')})],
  ['s_02', 'gossip_confess_1', (t,c,lip)=>weddingScene(SH_A,{sSay:lip('s_02')})],
  ['s_03', 'gossip_confess_2', (t,c,lip)=>weddingScene(SH_A,{sSay:lip('s_03')})],
  ['s_04', 'we_are_them_3', (t,c,lip)=>weddingScene(SH_B,{})],
  ['s_05', 'we_are_them_4', (t,c,lip)=>weddingScene(SH_B,{})],
  ['s_06', 'new_q1_8', (t,c,lip)=>weddingScene(SH_A,{good:true})],
  ['s_07', 'new_q2_9', (t,c,lip)=>weddingScene(SH_A,{good:true})],
  ['s_08', 'new_q2_10', (t,c,lip)=>weddingScene(SH_A,{good:true})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>weddingScene(SH_A,{})),
  A_turn: wrapScene('A_turn', ()=>weddingScene(SH_A,{good:true})),
  B_hook: wrapScene('B_hook', ()=>weddingScene(SH_B,{})),
  B_turn: wrapScene('B_turn', ()=>weddingScene(SH_B,{good:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
