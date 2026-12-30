const TAIL = 1.5;
function bookTeaBench(pal, o={}) {
  const noticed = o.noticed ?? 23;
  return defs(pal) + R(0,0,1080,1920,'url(#sky)') + C(840,300,82,'#fff5cf')
    + P('M0 890Q280 780 560 850T1080 820V1320H0Z','#85cba4') + palm(110,400,1.1,'#0b5a55')
    + R(0,1120,1080,800,'#8d5336') + R(0,1104,1080,22,'#6b3b24')
    + G(495,785,1.02,shajir(pal,{say:o.say||0,smile:1,brow:.3,look:[5,4]}))
    + G(495,1120,1,R(-130,-90,260,160,'#e95f44',14)+R(-118,-78,112,136,'#fff8e6',6)+R(6,-78,112,136,'#fff8e6',6)+TXT(-62,-10,'പുസ്തകം',22,'#131b3d'))
    + (o.grid ? R(145,270,700,320,'#131b3d',28) + TXT(495,350,o.label||'ശ്രദ്ധിച്ചത് ആരൊക്കെ?',34,'#ffe89c')
      + rep(20,i=>C(205+(i%10)*64,435+Math.floor(i/10)*72,i<Math.round(noticed/5)?22:16,i<Math.round(noticed/5)?'#ffcb47':'#3a4a7a'))
      + TXT(495,565,o.sub||`${noticed}% മാത്രം`,36,'#ffcb47')
      : bubbleBox(495,310,'“ബുജി!”','#fff6e0','#d95338',58));
}
const SHOTS = [
  ['h_01','buji',(t,c,lip)=>bookTeaBench(SH_A,{say:lip('h_01')})],
  ['h_02','tshirt_test',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:50,label:'ഇട്ടവർ ഊഹിച്ചത്',sub:'~50% ശ്രദ്ധിക്കും'})],
  ['h_03','half_guess',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:50,label:'പകുതി പേർ?',sub:'~50%'})],
  ['t_01','only_23',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:23,label:'ശരിക്കും ശ്രദ്ധിച്ചത്',sub:'23% (4-ൽ 1-ൽ താഴെ)'})],
  ['t_02','relief',(t,c,lip)=>bookTeaBench(SH_A,{grid:1,noticed:23,label:'ആരും അത്ര നോക്കില്ല',sub:'23% മാത്രം'})],
  ['e_01','end_q',(t,c,lip)=>bookTeaBench(SH_A,{say:lip('e_01')})],
];
const BOARDS = {
  A_hook: wrapScene('A_hook', ()=>bookTeaBench(SH_A,{})),
  A_turn: wrapScene('A_turn', ()=>bookTeaBench(SH_A,{grid:1,noticed:23,label:'ശരിക്കും ശ്രദ്ധിച്ചത്',sub:'23% മാത്രം'})),
  B_hook: wrapScene('B_hook', ()=>bookTeaBench(SH_B,{})),
  B_turn: wrapScene('B_turn', ()=>bookTeaBench(SH_B,{grid:1,noticed:23,label:'ശരിക്കും ശ്രദ്ധിച്ചത്',sub:'23% മാത്രം'})),
};
BOARDS.comparison = makeComparison(['A_hook','A_turn','B_hook','B_turn']);
