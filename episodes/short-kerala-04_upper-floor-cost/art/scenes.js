const TAIL = 1.5;
function terraceScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#sky)')
    + R(155,720,770,420,'#f2ead8') + R(135,690,810,36,'#b85c42')
    + R(155,440,770,250,o.empty?'#dfe4eb':'#fff7e5')
    + rep(3,i=>R(235+i*220,510,120,120,'#46586e',6))
    // Giant hanging price tag on upper floor
    + G(700,490,1,R(-165,-68,330,136,'#c23a3a',18)+TXT(0,16,o.tag||'വില: 4 വർഷം',44,'#fff7e0'))
    + G(285,840,.72,ash(pal,{age:o.age??2,say:o.aSay||0,brow:-.8}));
}
const SHOTS = [
  ['s_01', 'neighbour_q_0', (t,c,lip)=>terraceScene(K4_A,{age:1,tag:'₹8 ലക്ഷം?'})],
  ['s_02', 'neighbour_q_1', (t,c,lip)=>terraceScene(K4_A,{age:1,tag:'₹8 ലക്ഷം?'})],
  ['s_03', 'built_floor_2', (t,c,lip)=>terraceScene(K4_A,{age:1,empty:1,tag:'₹8 ലക്ഷം',aSay:lip('s_03')})],
  ['s_04', 'nobody_lived_3', (t,c,lip)=>terraceScene(K4_B,{age:2,empty:1,tag:'ആരുമില്ല'})],
  ['s_05', 'nobody_lived_4', (t,c,lip)=>terraceScene(K4_B,{age:2,empty:1,tag:'ആരുമില്ല'})],
  ['s_06', 'four_years_5', (t,c,lip)=>terraceScene(K4_B,{age:2,empty:1,tag:'വില: 4 വർഷം'})],
  ['s_07', 'ammu_erase_6', (t,c,lip)=>terraceScene(K4_B,{age:2,empty:1,tag:'മായ്ക്കണോ അച്ഛാ?'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>terraceScene(K4_A,{age:1,tag:'₹8 ലക്ഷം?'})),
  A_turn: wrapScene('A_turn', ()=>terraceScene(K4_A,{age:2,empty:1,tag:'വില: 4 വർഷം'})),
  B_hook: wrapScene('B_hook', ()=>terraceScene(K4_B,{age:1,tag:'₹8 ലക്ഷം?'})),
  B_turn: wrapScene('B_turn', ()=>terraceScene(K4_B,{age:2,empty:1,tag:'വില: 4 വർഷം'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
