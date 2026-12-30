const TAIL = 1.5;
function medAskScene(pal, o={}) {
  return defs(pal) + R(0,0,1080,1920,'url(#wall)')
    + R(0,1260,1080,660,'#9d6b4d')
    + R(195,295,600,260,'#fff9eb',28,'stroke="#2a4d8f" stroke-width="5"')
    + TXT(495,412,o.big||'₹300',116,o.stat?'#1e7047':'#9e2626')
    + TXT(495,495,o.sub||'ചുമയ്ക്കുള്ള മരുന്ന്',36,'#131b3d')
    + G(285,840,.78,nazeera(pal,{say:o.nSay||0,brow:-.75,look:[7,2]}))
    + G(720,840,.78,`<g transform="scale(-1 1)">${umma(pal,{say:o.uSay||0,brow:-.2,look:[7,2]})}</g>`)
    + (o.line ? bubbleBox(495,610,o.line,'#ffcb47','#131b3d',34) : '');
}
const SHOTS = [
  ['s_01', 'ask_300_0', (t,c,lip)=>medAskScene(P4_A,{nSay:lip('s_01'),line:'മോളുടെ ചുമയ്ക്ക് മരുന്ന് വാങ്ങണം'})],
  ['s_02', 'ask_300_1', (t,c,lip)=>medAskScene(P4_A,{nSay:lip('s_02'),line:'മോളുടെ ചുമയ്ക്ക് മരുന്ന് വാങ്ങണം'})],
  ['s_03', 'umma_500_2', (t,c,lip)=>medAskScene(P4_A,{uSay:lip('s_03'),big:'₹500?',sub:'കഴിഞ്ഞ ആഴ്ചയല്ലേ?',line:'ഓരോ തവണയും കണക്ക് പറയണം'})],
  ['s_04', 'umma_500_3', (t,c,lip)=>medAskScene(P4_A,{uSay:lip('s_04'),big:'₹500?',sub:'കഴിഞ്ഞ ആഴ്ചയല്ലേ?',line:'ഓരോ തവണയും കണക്ക് പറയണം'})],
  ['s_05', 'kms_3x_4', (t,c,lip)=>medAskScene(P4_A,{stat:1,big:'3.1×',sub:'ചികിത്സാ തീരുമാനങ്ങളിൽ പങ്ക്',line:'മാസാമാസം കിട്ടുന്ന വീടുകളിൽ (KMS)'})],
  ['s_06', 'kms_3x_5', (t,c,lip)=>medAskScene(P4_A,{stat:1,big:'3.1×',sub:'ചികിത്സാ തീരുമാനങ്ങളിൽ പങ്ക്',line:'മാസാമാസം കിട്ടുന്ന വീടുകളിൽ (KMS)'})],
  ['s_07', 'direct_acct_6', (t,c,lip)=>medAskScene(P4_A,{stat:1,big:'സ്വന്തം',sub:'അക്കൗണ്ടിൽ മാസാമാസം ചെറിയ തുക'})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>medAskScene(P4_A,{line:'₹300 ചോദിക്കണോ?'})),
  A_turn: wrapScene('A_turn', ()=>medAskScene(P4_A,{stat:1,big:'3.1×',sub:'ചികിത്സാ തീരുമാനങ്ങളിൽ പങ്ക്'})),
  B_hook: wrapScene('B_hook', ()=>medAskScene(P4_B,{line:'₹300 ചോദിക്കണോ?'})),
  B_turn: wrapScene('B_turn', ()=>medAskScene(P4_B,{stat:1,big:'3.1×',sub:'ചികിത്സാ തീരുമാനങ്ങളിൽ പങ്ക്'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
