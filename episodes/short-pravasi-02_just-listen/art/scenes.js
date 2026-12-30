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
  ['s_01', 'what_do_0', (t,c,lip)=>twoReplies(P2_A,{vSay:lip('s_01')})],
  ['s_02', 'what_do_1', (t,c,lip)=>twoReplies(P2_A,{vSay:lip('s_02')})],
  ['s_03', 'quit_job_2', (t,c,lip)=>twoReplies(P2_A,{vSay:lip('s_03')})],
  ['s_04', 'pain_said_3', (t,c,lip)=>twoReplies(P2_B,{})],
  ['s_05', 'went_silent_4', (t,c,lip)=>twoReplies(P2_B,{})],
  ['s_06', 'listen_study_5', (t,c,lip)=>twoReplies(P2_A,{good:true})],
  ['s_07', 'save_line_6', (t,c,lip)=>twoReplies(P2_A,{good:true,vSay:lip('s_07')})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>twoReplies(P2_A,{})),
  A_turn: wrapScene('A_turn', ()=>twoReplies(P2_A,{good:true})),
  B_hook: wrapScene('B_hook', ()=>twoReplies(P2_B,{})),
  B_turn: wrapScene('B_turn', ()=>twoReplies(P2_B,{good:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
