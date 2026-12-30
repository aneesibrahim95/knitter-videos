const TAIL = 1.5;
function twoReplies(pal, o={}) {
  const good = !!o.good;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(105,300,780,210,good?'#245e49':'#5c2832',26)
    + TXT(495,382,good?'പകരം ചോദിക്കാം:':'ഇങ്ങനെ പറയരുത്:',28,good?'#a8ffd0':'#ffb8b8')
    + TXT(495,452,good?'“കേട്ടാൽ മതിയോ?”':'“എന്ത് ചെയ്യാനാ?”',46,'#fff7e8')
    + G(285,840,.72,vinod(pal,{say:o.vSay||0,brow:good?.5:-.7,smile:good?1:0}))
    + G(715,840,.72,`<g transform="scale(-1 1)">${anju(pal,{brow:good?.3:-1,cry:good?0:.7})}</g>`);
}
const SHOTS = [
  ['h_01a','what_do',(t,c,lip)=>twoReplies(P2_A,{vSay:lip('h_01a')})],
  ['h_01b','quit_job',(t,c,lip)=>twoReplies(P2_A,{vSay:lip('h_01b')})],
  ['h_02a','pain_said',(t,c,lip)=>twoReplies(P2_B,{})],
  ['h_02b','went_silent',(t,c,lip)=>twoReplies(P2_B,{})],
  ['t_01','listen_study',(t,c,lip)=>twoReplies(P2_A,{good:true})],
  ['e_01','save_line',(t,c,lip)=>twoReplies(P2_A,{good:true,vSay:lip('e_01')})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>twoReplies(P2_A,{})),
  A_turn: wrapScene('A_turn', ()=>twoReplies(P2_A,{good:true})),
  B_hook: wrapScene('B_hook', ()=>twoReplies(P2_B,{})),
  B_turn: wrapScene('B_turn', ()=>twoReplies(P2_B,{good:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
