const TAIL = 1.5;
function threeMoney(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(155,270,680,180,'#ffcb47',28) + TXT(495,382,'₹25,000',104,'#0d3b38')
    + R(115,525,760,200,'#175c58',24) + G(225,625,.42,nazeera(pal,{brow:-.6})) + TXT(540,615,'നസീറ',36,'#ffd98a') + TXT(540,670,'= സ്വന്തം വില',34,'#ffffff')
    + R(115,760,760,200,'#175c58',24) + G(225,860,.42,umma(pal,{brow:-.3})) + TXT(540,850,'ഉമ്മ',36,'#ffd98a') + TXT(540,905,'= മോന്റെ വിശ്വാസം',34,'#ffffff')
    + R(115,995,760,200,'#175c58',24) + G(225,1095,.42,shafeek(pal,{brow:-.3})) + TXT(540,1085,'ഷഫീക്ക്',36,'#ffd98a') + TXT(540,1140,'= തീർത്ത കടമ',34,'#ffffff')
    + (o.note ? R(115,1235,760,84,'#131b3d',20)+TXT(495,1290,o.note,30,'#ffe9a8') : '');
}
const SHOTS = [
  ['s_01', 'one_sum_0', (t,c,lip)=>threeMoney(P4_A,{})],
  ['s_02', 'three_mean_1', (t,c,lip)=>threeMoney(P4_A,{note:'3 അർത്ഥങ്ങൾ'})],
  ['s_03', 'nazeera_m_2', (t,c,lip)=>threeMoney(P4_A,{note:'സ്വന്തം വില'})],
  ['s_04', 'umma_m_3', (t,c,lip)=>threeMoney(P4_A,{note:'മോന്റെ വിശ്വാസം'})],
  ['s_05', 'shafeek_m_4', (t,c,lip)=>threeMoney(P4_A,{note:'തീർത്ത കടമ'})],
  ['s_06', 'ihds_1_5', (t,c,lip)=>threeMoney(P4_B,{note:'ഭാര്യയ്ക്ക് കൂടുതൽ തീരുമാനം'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>threeMoney(P4_A,{})),
  A_turn: wrapScene('A_turn', ()=>threeMoney(P4_A,{note:'IHDS: കൂട്ടുകുടുംബത്തിൽ മാറ്റം കുറവ്'})),
  B_hook: wrapScene('B_hook', ()=>threeMoney(P4_B,{})),
  B_turn: wrapScene('B_turn', ()=>threeMoney(P4_B,{note:'IHDS: കൂട്ടുകുടുംബത്തിൽ മാറ്റം കുറവ്'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
