// Thumbnail A: the boy hides behind his mother while his father kneels with open arms, small, against the evening sun.
// Painted finish of pravasi-01's H2 and pravasi-02's A (its filters are reused), but warm light, one big face and the words at the top right.
const H1=thumbs.H(), TD=H1.slice(0,H1.indexOf('</defs>')+7).replaceAll('url(f-','url(../../pravasi-01/art/f-');
const fit=(s,w,m)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width);};
const word=(x,y,s,q,fill,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${fill}" filter="url(#soft)">${s}</text>`;
const evening=()=>R(0,0,1280,720,'url(#eve)')+C(905,430,430,'url(#sun)')+P('M400 500Q640 420 900 470T1290 440V560H400Z','#c65a4c','opacity=".75"')
 +G(1190,200,1,palm(0,0,1.15,'#8a3040'))+G(610,300,1,palm(0,0,.8,'#a8424a'))
 +R(0,520,1280,200,'url(#yard)')+R(690,430,26,100,'#7c2f36')+R(1120,430,26,100,'#7c2f36')+C(703,422,14,'#ffd58a')+C(1133,422,14,'#ffd58a')
 +P('M905 640L620 740H960Z','#5a1a2c','opacity=".35" filter="url(#b18)"')
 +`<g filter="url(#rim2)">${G(905,362,.255,flipX(pradeepKneel(D3,{smile:1,brow:.8,look:[7,3],nod:2})))}</g>`;
// B: the home yard he left. Deep green trees, laterite wall and open gate, the taxi and suitcase he has just arrived with.
const leaf=(x,y,r,c)=>rep(9,i=>E(x+Math.cos(i*2.4)*r*.62,y+Math.sin(i*2.4)*r*.42,r*.55,r*.42,c));
const home=()=>`<defs><linearGradient id="gr" x2="0" y2="1"><stop stop-color="#04302f"/><stop offset=".42" stop-color="#0b5a4c"/><stop offset=".72" stop-color="#3f9a63"/></linearGradient><linearGradient id="path" x2="0" y2="1"><stop stop-color="#e9b878"/><stop offset=".45" stop-color="#a8653f"/><stop offset="1" stop-color="#2c1a1c"/></linearGradient><linearGradient id="topB" x2="0" y2="1"><stop stop-color="#02201f" stop-opacity=".75"/><stop offset="1" stop-color="#02201f" stop-opacity="0"/></linearGradient><filter id="far" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter><filter id="mid" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2"/></filter></defs>`
 +R(0,0,1280,720,'url(#gr)')+C(900,400,400,'url(#sun)','opacity=".85"')
 +`<g filter="url(#far)">${leaf(640,330,130,'#0f6a55')+leaf(1210,330,150,'#0c5f4e')+leaf(1040,360,90,'#2b8a5e')+leaf(780,370,80,'#2b8a5e')+palm(700,150,1,'#0a4f45')+palm(1080,120,1.1,'#083f3a')}</g>`
 +`<g filter="url(#mid)">${palm(1235,170,1.3,'#042b2a')+laterite(540,418,210,112,0)+laterite(1090,418,200,112,0)+R(534,404,222,18,'#ffe9c2',4)+R(1084,404,210,18,'#ffe9c2',4)+R(742,384,40,150,'#fff0d2',4)+R(1062,384,40,150,'#fff0d2',4)+R(734,370,56,18,'#d9775a',4)+R(1054,370,56,18,'#d9775a',4)}</g>`
 +R(0,528,1280,192,'url(#path)')+`<g filter="url(#mid)">${carW(1010,540,.56)}</g>`
 +E(895,626,150,13,'#2c1016','opacity=".45" filter="url(#b18)"')+bag(1050,600,.5)
 +R(0,0,1280,320,'url(#topB)')+`<g filter="url(#rim2)">${G(888,372,.285,flipX(pradeepKneel(D3,{smile:1,brow:.8,look:[7,3],nod:2})))}</g>`;
// C, D, E: fewer objects, light doing the work. dad() is the same kneeling father in every version.
const dad=(x,y,k)=>`<g filter="url(#rim2)">${G(x,y,k,flipX(pradeepKneel(D3,{smile:1,brow:.8,look:[7,3],nod:2})))}</g>`;
const lg=(id,...st)=>`<linearGradient id="${id}" x2="0" y2="1">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const rg=(id,...st)=>`<radialGradient id="${id}">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const bl=(id,n)=>`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${n}"/></filter>`;
// C: a dark room, the father in the lit doorway, his light reaching across the floor.
const door=()=>`<defs>${lg('cW',[0,'#170a08'],[.6,'#3a1a10'],[1,'#1a0b08'])}${lg('cD',[0,'#ffb347'],[.55,'#ffd98a'],[1,'#fff1c4'])}${rg('cG',[0,'#ffb95a',.75],[.5,'#e07a2a',.28],[1,'#e07a2a',0])}${lg('cF',[0,'#ffcf7a',.85],[1,'#ff9a3c',0])}${bl('c8',7)}${bl('c3',2.5)}</defs>`
 +R(0,0,1280,720,'url(#cW)')+C(895,440,520,'url(#cG)')+R(0,582,1280,138,'#120706','opacity=".55"')
 +R(742,292,306,300,'#5a2712',4)+R(760,308,270,284,'url(#cD)')+P('M760 592H1030L1180 740H420Z','url(#cF)','filter="url(#c8)"')
 +P('M850 600H950L760 740H470Z','#2a0f08','opacity=".5" filter="url(#c8)"')+R(752,300,286,292,'none',0,'stroke="#ffd98a" stroke-width="6" opacity=".6" filter="url(#c3)"')+dad(893,398,.262);
// D: monsoon dusk. Mist, blurred palms, wet ground that mirrors him.
const rain=()=>`<defs>${lg('dS',[0,'#062a33'],[.45,'#1f6a72'],[.74,'#c9dccb'],[1,'#8fb0a6'])}${lg('dG',[0,'#7fa39b'],[.4,'#2f5f62'],[1,'#06232b'])}${rg('dL',[0,'#fff4d0',.95],[.4,'#ffe1a0',.45],[1,'#ffe1a0',0])}${lg('dT',[0,'#03181e',.8],[1,'#03181e',0])}${bl('d14',12)}${bl('d6',5)}${bl('d2',1.2)}</defs>`
 +R(0,0,1280,560,'url(#dS)')+C(890,440,330,'url(#dL)')+`<g filter="url(#d14)">${palm(690,220,1.1,'#2b6d70')+palm(1120,190,1.2,'#2b6d70')+E(640,540,240,70,'#3f7c78')+E(1200,540,260,90,'#3f7c78')}</g><g filter="url(#d6)">${palm(1230,140,1.5,'#0b3a42')+palm(600,170,1.3,'#0f444b')}</g>`
 +R(0,540,1280,180,'url(#dG)')+E(880,542,620,20,'#b9d3c4','opacity=".8" filter="url(#d14)"')+E(890,600,260,30,'#fff0c0','opacity=".45" filter="url(#d14)"')
 +`<g opacity=".32" filter="url(#d6)" transform="translate(0 1262) scale(1 -1)">${dad(888,376,.285)}</g>`+dad(888,372,.285)
 +`<g stroke="#eafaf4" stroke-linecap="round" filter="url(#d2)">${rep(110,i=>{const x=(i*197)%1400-60,y=(i*113)%720,l=26+(i*37)%46;return `<path d="M${x} ${y}l${-l*.2} ${l}" stroke-width="${1.4+(i%3)*.7}" opacity="${.16+(i%5)*.06}"/>`})}</g>`+R(0,0,1280,330,'url(#dT)');
// E: the words made visible. He comes out of the phone the boy knows him from.
const phone=()=>`<defs>${rg('eB',[0,'#f0803a'],[.45,'#a8341f'],[1,'#3a0d12'])}${lg('eP',[0,'#8fe3ff'],[.6,'#e6f9ff'],[1,'#fff6da'])}${rg('eG',[0,'#c9f3ff',.8],[1,'#c9f3ff',0])}${lg('eF',[0,'#3a0d12',0],[1,'#2a080c',.95])}${bl('e10',9)}</defs>`
 +R(0,0,1280,720,'#3a0d12')+E(890,430,860,560,'url(#eB)')+C(890,450,360,'url(#eG)','opacity=".6"')
 +R(738,292,310,420,'#1a0508',40,'opacity=".6" filter="url(#e10)"')+R(746,286,290,420,'#0d1020',38)+R(760,300,262,392,'url(#eP)',26)+R(850,308,82,14,'#0d1020',7)
 +R(0,560,1280,160,'url(#eF)')+E(895,628,170,14,'#1a0508','opacity=".55" filter="url(#e10)"')+dad(888,374,.285);
const thumbOn=bg=>TD+`<defs><linearGradient id="eve" x2="0" y2="1"><stop stop-color="#c93a48"/><stop offset=".4" stop-color="#f2694f"/><stop offset=".8" stop-color="#ffd58a"/><stop offset="1" stop-color="#ffe9b4"/></linearGradient>
 <filter id="soft" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="a"/><feFlood flood-color="#5a0f22" flood-opacity=".75"/><feComposite in2="a" operator="in" result="A"/><feOffset in="SourceAlpha" dy="4" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="b"/><feFlood flood-color="#4a0c1c" flood-opacity=".8"/><feComposite in2="b" operator="in" result="B"/><feMerge><feMergeNode in="A"/><feMergeNode in="B"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="b40" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34"/></filter><radialGradient id="sun"><stop stop-color="#fffbe6"/><stop offset=".2" stop-color="#fff0b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffdc8a" stop-opacity=".45"/><stop offset="1" stop-color="#ffc46a" stop-opacity="0"/></radialGradient>
 <linearGradient id="yard" x2="0" y2="1"><stop stop-color="#e58a56"/><stop offset="1" stop-color="#7c2f36"/></linearGradient><linearGradient id="skt" x2="1" y2="0"><stop stop-color="#0c4f4c"/><stop offset=".6" stop-color="#1d9184"/><stop offset="1" stop-color="#0f5e5a"/></linearGradient></defs>`
 +bg
 +`<g filter="url(#mod)">${G(395,372,1.82,aadiBust(D3,{look:[9,-3],brow:-1.7,mouth:-9,lid:0,nod:-3,noNear:1,far:[[118,300],[104,420]]}))}</g>`
 +E(300,430,70,240,'#3a0f24','opacity=".42" filter="url(#b40)"')+E(520,430,46,90,'#ffd9a0','opacity=".34" filter="url(#b40)"')
 +`<g filter="url(#mod)">${P('M-40 -20H196Q236 330 306 740H-40Z','url(#skt)')+P('M-40 -20H70Q92 340 96 740H-40Z','#f0a93a')+L('M70 -20Q92 340 96 740','#b9741f',6)}</g>`
 +`<g filter="url(#mod)">${L('M236 690L262 664',D3.skin,74)+rep(4,i=>L(`M${222+i*6} ${566+i*38}L${300+i*4} ${578+i*37}`,D3.skin,39))}</g>`
 +R(0,0,1280,720,'#000',0,'filter="url(#gn)" opacity=".05"')
 +word(915,136,'“എന്റെ അച്ഛൻ',fit('“എന്റെ അച്ഛൻ',680,140),'#fffaf0')+word(915,270,'ഫോണിലാ”',fit('ഫോണിലാ”',560,140),'#fff06a')
 +word(850,700,'പ്രവാസി ദാമ്പത്യം',fit('പ്രവാസി ദാമ്പത്യം',540,86),'#fffaf0');
window.thumb3={A:()=>thumbOn(evening()),B:()=>thumbOn(home()),C:()=>thumbOn(door()),D:()=>thumbOn(rain()),E:()=>thumbOn(phone())};
