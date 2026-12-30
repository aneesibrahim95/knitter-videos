const TAIL = 1.5;
function rumourScene(pal, t, o={}) {
  const step = o.step ?? 1;
  return defs(pal) + R(0,0,1080,1920,'url(#sky)')
    + rep(14,i=>L(`M${(i*92)%1080} ${((t*420+i*150)%1920)}l-28 96`,'#c9e8ff',3,'opacity=".32"'))
    + R(0,1260,1080,660,'#2e3c52')
    // Cute flat-vector yellow-black Kerala auto rickshaw
    + G(500,1140,1.25,P('M-160 0V-130Q-140 -195 40 -195Q140 -195 160 -120V0Z','#22283a')+P('M-150 -10H150V-85H-150Z','#ffcb3b')+R(-110,-165,120,70,'#a6dcf5',10)+C(-95,8,34,'#121622')+C(100,8,34,'#121622'))
    // Chain nodes spreading Day 1 -> Day 4 Sharjah
    + R(95,305,790,340,'#131b3d',28,'opacity=".9"')
    + rep(4,i=>{const x=195+i*195,on=i<step;return C(x,445,42,on?'#ffcb47':'#3a4a7a')+TXT(x,458,`D${i+1}`,28,on?'#131b3d':'#cdd6ee');})
    + TXT(495,568,o.label||'1 മഴ, 1 ഓട്ടോ → 4 ദിവസത്തിൽ ഷാർജ',32,'#ffe9a8');
}
const SHOTS = [
  ['s_01', 'rain_auto_0', (t,c,lip)=>rumourScene(P7_A,t,{step:1,label:'അമ്മ വിളിച്ച ഒരു ഓട്ടോ'})],
  ['s_02', 'rain_auto_1', (t,c,lip)=>rumourScene(P7_A,t,{step:1,label:'അമ്മ വിളിച്ച ഒരു ഓട്ടോ'})],
  ['s_03', 'day1_2', (t,c,lip)=>rumourScene(P7_A,t,{step:2,label:'ദിവസം 1: ഒരാൾ കണ്ടു'})],
  ['s_04', 'day2_3', (t,c,lip)=>rumourScene(P7_A,t,{step:3,label:'ദിവസം 2: എന്നുമുള്ള യാത്രയായി!'})],
  ['s_05', 'sharjah_call_4', (t,c,lip)=>rumourScene(P7_A,t,{step:4,label:'ദിവസം 4: ഷാർജയിലേക്ക് കോൾ!'})],
  ['s_06', 'illusory_5', (t,c,lip)=>rumourScene(P7_A,t,{step:4,label:'2-3 തവണ കേട്ടാൽ സത്യമെന്ന് തോന്നും'})],
  ['s_07', 'end_line_6', (t,c,lip)=>rumourScene(P7_B,t,{step:4,label:'രണ്ടാമത് കേൾക്കുന്ന നുണയും സത്യം പോലെയാണ്'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>rumourScene(P7_A,1.2,{step:2})),
  A_turn: wrapScene('A_turn', ()=>rumourScene(P7_A,1.2,{step:4,label:'ദിവസം 4: ഷാർജയിലേക്ക് കോൾ!'})),
  B_hook: wrapScene('B_hook', ()=>rumourScene(P7_B,1.2,{step:2})),
  B_turn: wrapScene('B_turn', ()=>rumourScene(P7_B,1.2,{step:4,label:'ദിവസം 4: ഷാർജയിലേക്ക് കോൾ!'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
