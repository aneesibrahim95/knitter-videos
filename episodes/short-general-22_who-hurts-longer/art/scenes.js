const TAIL = 1.5;
function timelineScene(pal, o={}) {
  const show = o.show ?? 1;
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(100,420,800,720,'#171b3d',30,'stroke="#6d64a8" stroke-width="5"')
    + TXT(500,515,'ബ്രേക്കപ്പിന് ശേഷം വേദന',42,'#ffd27a')
    + TXT(250,625,'സ്ത്രീകൾ',34,'#ff8ea8') + R(180,655,Math.round(520*show),48,'#f0647e',24) + TXT(755,692,'6.84',28,'#ff8ea8')
    + TXT(250,795,'പുരുഷന്മാർ',34,'#7ec5ff') + R(180,825,Math.round(490*show),48,'#58a9de',24) + TXT(725,862,'6.58',28,'#7ec5ff')
    + (o.long ? R(165,935,670,130,'#ffcb47',22)+TXT(500,1016,'1 വർഷത്തിലധികം: ആണുങ്ങൾ കൂടുതൽ',32,'#131b3d') : '')
    + G(285,1120,.62,neethu(pal,{brow:-.6,cry:.5}))
    + G(715,1120,.62,`<g transform="scale(-1 1)">${vivek(pal,{brow:-.6,mouth:-4})}</g>`);
}
const SHOTS = [
  ['s_01', 'who_more_0', (t,c,lip)=>timelineScene(G22_A,{show:.5})],
  ['s_02', 'who_more_1', (t,c,lip)=>timelineScene(G22_A,{show:.5})],
  ['s_03', 'day1_gap_2', (t,c,lip)=>timelineScene(G22_A,{show:1})],
  ['s_04', 'day1_gap_3', (t,c,lip)=>timelineScene(G22_A,{show:1})],
  ['s_05', 'over_1yr_4', (t,c,lip)=>timelineScene(G22_A,{show:1,long:true})],
  ['s_06', 'pew_gap_5', (t,c,lip)=>timelineScene(G22_B,{show:1,long:true})],
  ['s_07', 'pew_gap_6', (t,c,lip)=>timelineScene(G22_B,{show:1,long:true})],
  ['s_08', 'ask_twice_7', (t,c,lip)=>timelineScene(G22_A,{show:1,long:true})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>timelineScene(G22_A,{show:1})),
  A_turn: wrapScene('A_turn', ()=>timelineScene(G22_A,{show:1,long:true})),
  B_hook: wrapScene('B_hook', ()=>timelineScene(G22_B,{show:1})),
  B_turn: wrapScene('B_turn', ()=>timelineScene(G22_B,{show:1,long:true})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
