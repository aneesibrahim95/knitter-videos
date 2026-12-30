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
  ['h_01a','one_sum',(t,c,lip)=>threeMoney(P4_A,{})],
  ['h_01b','three_mean',(t,c,lip)=>threeMoney(P4_A,{note:'3 അർത്ഥങ്ങൾ'})],
  ['t_01a','nazeera_m',(t,c,lip)=>threeMoney(P4_A,{note:'സ്വന്തം വില'})],
  ['t_01b','umma_m',(t,c,lip)=>threeMoney(P4_A,{note:'മോന്റെ വിശ്വാസം'})],
  ['t_01c','shafeek_m',(t,c,lip)=>threeMoney(P4_A,{note:'തീർത്ത കടമ'})],
  ['t_02a','ihds_1',(t,c,lip)=>threeMoney(P4_B,{note:'ഭാര്യയ്ക്ക് കൂടുതൽ തീരുമാനം'})],
  ['t_02b','ihds_2',(t,c,lip)=>threeMoney(P4_B,{note:'മുതിർന്ന സ്ത്രീ ഉണ്ടെങ്കിൽ കുറവ് (IHDS)'})],
  ['e_01a','not_enough',(t,c,lip)=>threeMoney(P4_A,{note:'പൈസ അയച്ചാൽ മാത്രം പോരാ'})],
  ['e_01b','talk_three',(t,c,lip)=>threeMoney(P4_A,{note:'മൂന്നുപേരും സംസാരിക്കണം'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>threeMoney(P4_A,{})),
  A_turn: wrapScene('A_turn', ()=>threeMoney(P4_A,{note:'IHDS: കൂട്ടുകുടുംബത്തിൽ മാറ്റം കുറവ്'})),
  B_hook: wrapScene('B_hook', ()=>threeMoney(P4_B,{})),
  B_turn: wrapScene('B_turn', ()=>threeMoney(P4_B,{note:'IHDS: കൂട്ടുകുടുംബത്തിൽ മാറ്റം കുറവ്'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
