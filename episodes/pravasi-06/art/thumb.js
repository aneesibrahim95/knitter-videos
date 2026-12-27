// Thumbnail A: an amber lamplit sewing room at midnight. Sreeja's crying face large on the right, his chat "typing" on a big phone at the left.
// Made unlike videos 1 to 5: warm amber room, face on the right, the phone as the one object.
const H1=thumbs.H(), TD=H1.slice(0,H1.indexOf('</defs>')+7).replaceAll('url(f-','url(../../pravasi-01/art/f-');
const fit=(s,w,m)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width);};
const word=(x,y,s,q,fill,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${fill}" filter="url(#soft)">${s}</text>`;
const blurIn=(s,b)=>`<filter id="bk" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${b}"/></filter><g filter="url(#bk)"><g transform="translate(640 360) scale(1.06) translate(-640 -360)">${s}</g></g>`;
const dark=(x,y,s,q,f)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="AK, K" font-size="${q}" fill="${f}" filter="url(#halo)">${s}</text>`;
// The room by lamplight: the day set washed in amber, darker at the edges.
const roomA=()=>blurIn(sew6(D6,{rail:20,win:560})+machine6(690,610,.8),3)+R(0,0,1280,720,'#f08a1d',0,'style="mix-blend-mode:multiply" opacity=".9"')
 +`<radialGradient id="lampA"><stop stop-color="#ffe9a8"/><stop offset=".5" stop-color="#ffcf5a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient>`+C(560,190,560,'url(#lampA)')
 +`<linearGradient id="ftA" x2="0" y2="1"><stop stop-color="#5a1420" stop-opacity="0"/><stop offset="1" stop-color="#3a0b18" stop-opacity=".95"/></linearGradient>`;
const phoneA=()=>G(300,640,1,`<g filter="url(#soft)">${R(-262,-330,524,760,INK3,54)}</g>`+R(-240,-306,480,700,'#f3e6cf',34)+P('M-240 -190V-272Q-240 -306 -206 -306H206Q240 -306 240 -272V-190Z','#0f8583')
 +`<clipPath id="avA"><circle cx="-174" cy="-248" r="46"/></clipPath>`+C(-174,-248,50,'#fff3dc')+`<g clip-path="url(#avA)">${G(-180,-242,.38,manojHead(D6,{smile:1,brow:.5}))}</g>`
 +`<text x="-108" y="-256" font-family="AK, K" font-size="46" fill="#fff">മനോജ്</text><text x="-108" y="-208" font-family="AK, K" font-size="46" fill="#ffe08a">ടൈപ്പിംഗ്...</text>`
 +R(-214,-162,250,70,'#fffdf4',22)+rep(3,i=>C(-150+i*60,-127,13,'#9aa6bd')),-5);
const boardA=()=>TD+`<defs><filter id="soft" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="a"/><feFlood flood-color="#04332e" flood-opacity=".75"/><feComposite in2="a" operator="in" result="A"/><feOffset in="SourceAlpha" dy="4" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="b"/><feFlood flood-color="#03231f" flood-opacity=".8"/><feComposite in2="b" operator="in" result="B"/><feMerge><feMergeNode in="A"/><feMergeNode in="B"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="halo" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="8" result="a"/><feFlood flood-color="#fffdf0" flood-opacity=".95"/><feComposite in2="a" operator="in" result="A"/><feMerge><feMergeNode in="A"/><feMergeNode in="A"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
 +roomA()+C(676,410,74,'#6b2a12',0,'opacity=".25"')+clockB(672,402,1.75,12,0)+phoneA()
 +`<g filter="url(#mod)">${G(1010,318,1.6,flipX(sreeja(D6,{look:[8,6],brow:-1.9,mouth:-9,lid:.24,nod:5,cry:1})))}</g>`
 +R(0,560,1280,160,'url(#ftA)')
 +dark(370,130,'ഉറങ്ങാൻ പോയ ആള്',fit('ഉറങ്ങാൻ പോയ ആള്',680,120),'#16204a')+dark(370,268,'ഓൺലൈനിൽ?',fit('ഓൺലൈനിൽ?',620,150),'#b3121f')
 +word(640,696,'പ്രവാസി ദാമ്പത്യം',fit('പ്രവാസി ദാമ്പത്യം',600,92),'#fffaf0');
window.thumb6x={A:boardA};
