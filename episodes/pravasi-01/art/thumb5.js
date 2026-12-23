// Round 5. H = the same couple, closer, painted by moonlight. No band, no outlines, two text colours; the series name is set like a film title.
const mod=s=>`<g filter="url(#mod)">${s}</g>`;
const hand=(x,y,r,f)=>`<g transform="translate(${x} ${y}) rotate(${r})">${mod(P('M-12 46Q-20 26 -17 8Q-24 2 -19 -5Q-25 -12 -18 -18Q-21 -27 -12 -31Q-4 -42 10 -36Q22 -26 21 -2Q20 26 12 46Z',f))+[0,1,2].map(i=>L(`M${-17+i} ${-18+i*13}Q-4 ${-22+i*13} 9 ${-15+i*12}`,'#1c0c10',2.200,'opacity=".5"')).join('')}</g>`;
const cell=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${R(-10,-50,17,98,'#05070f',6)+R(-10,-46,3.500,90,'#e8f6ff',2)}</g>`;
const upper=f=>mod(P('M-20 -226C-14 -262 28 -268 46 -242C66 -214 94 -200 114 -186C126 -170 114 -148 92 -150C58 -156 18 -172 0 -192C-14 -204 -22 -214 -20 -226Z',f));
const fore=f=>mod(P('M114 -188C122 -170 110 -150 92 -152C74 -178 54 -224 42 -262L64 -276C78 -246 102 -214 114 -188Z',f));
function wife2(){const top='url(#tw)',sk='url(#skw)',lg='url(#pw)';
 return P('M120 40C130 -60 170 -150 214 -196C240 -214 264 -196 262 -166C262 -90 290 -20 300 40Z','url(#pwf)')
 +mod(P('M52 -190C90 -140 130 -140 176 -188L206 -214C224 -222 240 -208 234 -194C200 -150 160 -104 120 -100C84 -100 50 -140 40 -170Z','url(#skf)'))
 +P('M-58 40C-86 -60 -72 -150 -54 -196C-42 -238 -6 -262 30 -262C64 -250 78 -214 74 -176C70 -130 62 -90 70 40Z',top)
 +mod(P('M-66 60C-84 -30 -40 -78 24 -98C96 -124 146 -186 194 -220C220 -236 246 -214 240 -184C232 -140 236 -40 244 60Z',lg))
 +L('M62 60C82 -40 150 -120 236 -196','#ffb347',3,'opacity=".45"')
 +mod(P('M2 -250C16 -268 18 -286 16 -310L58 -300C52 -276 56 -262 64 -250C46 -228 20 -230 2 -250Z',sk))+P('M-6 -254C14 -226 48 -226 68 -248L74 -236C50 -206 10 -206 -16 -240Z','#ffd9a0','opacity=".55"')
 +`<g transform="translate(40 -334) rotate(30) scale(.78)">${wifeHead()}</g>`
 +[0,1,2,3,4,5,6,7].map(i=>`<g transform="translate(${-20-i*6.500+(i>4?(i-4)*5:0)} ${-300+i*25}) rotate(${i%2?26:-26})">${E(0,0,19-i*1.300,17,'#0c0a1a')+L('M-9 -7Q2 -3 10 -9','#4a4a86',1.800,'opacity=".55"')}</g>`).join('')
 +cell(38,-314,14)+upper(top)+fore(sk)+L('M82 -190Q94 -204 112 -200','#ffcf7a',3.500)+hand(48,-288,8,sk);}
function hus2(){const sh='url(#tm)',sk='url(#skm)',lg='url(#pm)';
 return P('M130 40C140 -60 186 -160 230 -206C258 -224 280 -204 276 -172C274 -90 300 -20 310 40Z','url(#pmf)')
 +mod(P('M56 -200C96 -150 136 -148 186 -196L220 -226C240 -236 256 -220 248 -204C210 -156 168 -108 126 -104C88 -104 54 -150 42 -180Z','url(#skf)'))
 +P('M-64 40C-94 -60 -80 -160 -60 -210C-46 -254 -8 -280 36 -280C78 -264 92 -224 88 -184C84 -130 70 -90 78 40Z',sh)
 +mod(P('M-70 60C-92 -30 -44 -82 24 -102C100 -128 156 -190 208 -226C238 -242 264 -218 256 -186C246 -140 250 -40 258 60Z',lg))
 +mod(P('M0 -268C12 -286 12 -304 10 -330L62 -318C56 -292 60 -278 70 -264C48 -240 22 -244 0 -268Z',sk))+mod(P('M-14 -274Q0 -300 12 -296Q28 -262 62 -274L72 -254Q26 -236 -14 -274Z','#3fa79e'))
 +`<g transform="translate(38 -366) rotate(2) scale(.8)">${husHead()}</g>`
 +cell(32,-354,4)+`<g transform="translate(-12 -2) scale(1.04 .98)">${upper(sh)}</g>`+`<g transform="translate(-14 -10) scale(1.04)">${fore(sk)}</g>`+hand(40,-318,4,sk);}
Object.assign(thumbs,{H:()=>`<defs><style>@font-face{font-family:AK;src:url(f-anek-800.woff2)}@font-face{font-family:SF;src:url(f-serif-900.woff2)}</style>
 <linearGradient id="sk" x2="0" y2="1"><stop stop-color="#050a1c"/><stop offset=".55" stop-color="#12265a"/><stop offset=".8" stop-color="#3a3f78"/><stop offset="1" stop-color="#7a4f6a"/></linearGradient>
 <radialGradient id="mg"><stop offset=".3" stop-color="#ffdf9c" stop-opacity=".62"/><stop offset=".55" stop-color="#e79a5a" stop-opacity=".22"/><stop offset="1" stop-color="#e79a5a" stop-opacity="0"/></radialGradient><radialGradient id="mo" cx=".5" cy=".45" r=".56"><stop stop-color="#fff8e4"/><stop offset=".7" stop-color="#ffe3a6"/><stop offset="1" stop-color="#f3b864"/></radialGradient>
 <radialGradient id="pl"><stop stop-color="#d9f1ff" stop-opacity=".8"/><stop offset="1" stop-color="#8fcfff" stop-opacity="0"/></radialGradient>
 ${lin('tw','#a54c20','#2a0f16')+lin('pw','#8a3d1e','#12070f')+lin('pwf','#42202a','#0a0610')+lin('tm','#12706c','#061d2b')+lin('pm','#1c2550','#060815')+lin('pmf','#121a3c','#05070f')+lin('skw','#a5623f','#4a2220')+lin('skm','#8a4f36','#3b1c1c')+lin('skf','#6e3c2a','#2a1216')}
 <linearGradient id="gold" x2="0" y2="1"><stop offset=".15" stop-color="#fff0c4"/><stop offset=".55" stop-color="#ffcb6b"/><stop offset="1" stop-color="#e8963a"/></linearGradient>
 <linearGradient id="fl" x2="0" y2="1"><stop offset=".56" stop-color="#04060f" stop-opacity="0"/><stop offset=".78" stop-color="#04060f" stop-opacity=".9"/><stop offset="1" stop-color="#04060f"/></linearGradient>
 <radialGradient id="vg" cx=".5" cy=".42" r=".78"><stop offset=".6" stop-color="#03050d" stop-opacity="0"/><stop offset="1" stop-color="#03050d" stop-opacity=".6"/></radialGradient>
 <filter id="dim" x="-20%" y="-20%" width="140%" height="140%"><feMerge><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="mod" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feFlood flood-color="#04040c" flood-opacity=".6"/><feComposite in2="b" operator="in" result="s"/><feOffset in="SourceAlpha" dx="7" dy="8" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation="5" result="eb"/><feFlood flood-color="#ffc98a" flood-opacity=".3"/><feComposite in2="eb" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="l"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/><feMergeNode in="l"/></feMerge></filter>
 <filter id="rim2" x="-20%" y="-20%" width="140%" height="140%"><feComponentTransfer in="SourceAlpha" result="h"><feFuncA type="linear" slope="6" intercept="-5"/></feComponentTransfer>
  <feOffset in="h" dx="13" dy="9" result="o1"/><feComposite in="h" in2="o1" operator="out"/><feGaussianBlur stdDeviation="7" result="w"/><feFlood flood-color="#ff9d4a" flood-opacity=".75"/><feComposite in2="w" operator="in"/><feComposite in2="h" operator="in" result="W"/>
  <feOffset in="h" dx="3" dy="2.500" result="o2"/><feComposite in="h" in2="o2" operator="out"/><feGaussianBlur stdDeviation="1" result="n"/><feFlood flood-color="#fff0c8"/><feComposite in2="n" operator="in"/><feComposite in2="h" operator="in" result="N"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="W"/><feMergeNode in="N"/></feMerge></filter>
 <filter id="b3"><feGaussianBlur stdDeviation="4"/></filter><filter id="b18" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="16"/></filter>
 <filter id="mt"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .72  0 0 0 0 .45  0 0 0 0 .2  1.6 0 0 0 -.72"/><feComposite in2="SourceAlpha" operator="in"/></filter>
 <filter id="gn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .5 0 0 0 -.2"/></filter>
 <filter id="ts" x="-10%" y="-30%" width="120%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feFlood flood-color="#02030a" flood-opacity=".95"/><feComposite in2="b" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
 +R(0,0,1280,720,'url(#sk)')+rep(70,i=>C(rnd()*1280,rnd()*380,.7+(i%3)*.5,'#fff',`opacity="${.25+(i%4)*.13}"`))
 +C(640,300,620,'url(#mg)')+C(640,300,262,'url(#mo)')+C(640,300,262,'#000','filter="url(#mt)" opacity=".5"')
 +`<g filter="url(#b18)">${E(420,392,330,16,'#1b2a5e','opacity=".55"')+E(900,204,300,13,'#24356e','opacity=".5"')+E(1010,440,320,20,'#3a3466','opacity=".6"')}</g>`
 +`<g filter="url(#b3)" opacity=".85">${G(96,640,1,P('M-7 0L-3 -330H3L7 0Z','#0c1536')+C(0,-140,40,'#0c1536')+C(0,-226,22,'#0c1536')+P('M80 0L84 -250H89L94 0Z','#0c1536')+C(87,-118,28,'#0c1536'))+rep(9,i=>R(-10+i*38,640-[90,150,110,70,96,130,84,60,40][i],34,200,'#0c1536'))+palm(1200,330,1.05,'#0c1536')+palm(1085,420,.74,'#0c1536')}</g>`
 +rep(16,i=>C([40,66,140,176,214,250,20,118,1000,1062,1120,1180,1236,1262,1030,1150][i],[560,600,540,590,570,610,520,610,600,570,612,584,600,560,628,630][i],[7,5,8,5,6,7,5,6,6,8,5,7,6,8,5,6][i],'#ffc36b',`opacity="${.35+(i%3)*.15}" filter="url(#b3)"`))
 +`${G(548,742,1.45,flip(`<g filter="url(#rim2)">${hus2()}</g>`))}<g filter="url(#rim2)">${G(738,742,1.45,wife2())}</g>`
 +C(486,250,150,'url(#pl)','style="mix-blend-mode:screen" opacity=".5"')+C(806,300,150,'url(#pl)','style="mix-blend-mode:screen" opacity=".5"')
 +R(0,0,1280,720,'url(#vg)')+R(0,0,1280,720,'url(#fl)')+R(0,0,1280,720,'#000',0,'filter="url(#gn)" opacity=".07"')
 +(()=>{const c=document.createElement('canvas').getContext('2d');const f=window.TF||'AK',z=(s,w,m)=>{c.font=`100px ${f}`;return Math.min(m,100*w/c.measureText(s).width)},t='പ്രവാസി ദാമ്പത്യം',a='“പിന്നെന്താ?”',b='“ഒന്നുമില്ല”';
  const X=(x,y,s,q,fill,an)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="${f}, K" font-size="${q}" fill="${fill}" filter="url(#ts)">${s}</text>`;
  return X(528,684,t,z(t,980,150),'url(#gold)','middle')+X(30,140,a,z(a,356,104),'#fff1d2','start')+X(1250,140,b,z(b,356,104),'#fff1d2','end')})()});
