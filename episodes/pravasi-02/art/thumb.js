// Thumbnail A: she cries on the bathroom floor beside the running tap while his video call rings. Film-poster finish of pravasi-01's H2, new scene.
const H1=thumbs.H(), HDEFS=H1.slice(0,H1.indexOf('</defs>')+7);
// Side view, facing right, ground at y 0: knees drawn up, face buried in her arms.
const crouch=()=>{const sk='url(#skw)';
 return mod(P('M-86 0C-112 -60 -92 -170 -40 -226C-6 -262 54 -268 92 -238C120 -214 122 -170 112 -120C104 -70 96 -30 96 0Z','url(#ka)'))
 +mod(P('M-90 2C-70 -52 0 -60 70 -52C110 -100 150 -170 186 -196C214 -212 240 -194 238 -164C238 -110 244 -50 262 -6L186 0C184 -40 186 -70 180 -92C150 -40 110 4 70 6Z','url(#kb)'))
 +mod(P('M186 -2C190 -22 214 -30 240 -26C268 -22 292 -10 296 4H186Z',sk))
 +`<g transform="translate(146 -226) rotate(34) scale(.86)">${mod(P('M-20 66L30 60L40 20L-36 20Z',sk))+mod(P('M-62 10C-78 -60 -30 -104 26 -96C80 -88 96 -40 82 8C74 44 40 58 6 52C-28 50 -54 40 -62 10Z','url(#hr)'))+P('M54 4C70 -2 84 6 84 20C82 40 66 54 44 54C46 36 48 18 54 4Z','#8a4f33')+L('M-40 -36Q-6 -78 48 -66M-46 -6Q-4 -48 66 -34','#5a62a8',4,'opacity=".6"')+mod(C(-74,22,40,'url(#hr)'))+L('M-100 14Q-76 -8 -48 10M-100 32Q-74 14 -46 28','#5a62a8',3.5,'opacity=".6"')+E(2,24,11,15,'#b56d47')+C(0,42,5,'#ffcf7a')}</g>`
 +mod(P('M52 -214C78 -236 112 -226 120 -196C130 -168 168 -150 214 -152C232 -150 236 -128 220 -120C166 -106 104 -116 74 -150C56 -170 44 -196 52 -214Z','url(#kc)'))
 +mod(P('M206 -154C232 -160 254 -150 256 -136C256 -122 236 -114 212 -120Z',sk))+R(200,-158,9,40,'#ffcf7a',4);};
const callPhone=()=>`<g>${R(-104,-190,208,380,'#05070f',34)+R(-94,-180,188,360,'#1b3a78',26)}<clipPath id="tp"><rect x="-94" y="-180" width="188" height="360" rx="26"/></clipPath><g clip-path="url(#tp)">${R(-94,-180,188,360,'url(#scr)')+C(0,-40,150,'url(#pl)')+G(-6,-34,.76,`<g filter="url(#mod)">${vinod(DA,{smile:1,lid:.16,brow:.3,badge:false,look:[4,3]}).replaceAll('url(#shirt)','#4fa862')}</g>`)+R(-94,96,188,90,'#071330',0,'opacity=".72"')+C(-42,138,25,'#e4533f')+C(42,138,25,'#3aa76d')+R(-54,135,24,7,'#fff',3)+G(42,138,.62,P('M-20 -14Q-14 18 18 24L24 6L12 -2L6 4Q-4 -2 -4 -12L2 -18L-6 -32Z','#fff','transform="translate(0 4)"'))}</g>${R(-94,-180,188,360,'none',26,'stroke="#bfe4ff" stroke-width="3" opacity=".7"')}</g>`;
Object.assign(thumbs,{A:()=>HDEFS+`<defs>${lin('ka','#c43f7c','#3a0e2c')+lin('kb','#8c2358','#2a0a24')+lin('kc','#e4568f','#7a1f4f')+lin('hr','#2b3266','#0a0c1e')+lin('scr','#4f86cf','#17346e')}
 <radialGradient id="bulb"><stop stop-color="#ffe9b8" stop-opacity=".95"/><stop offset=".25" stop-color="#ffc56e" stop-opacity=".5"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
 <linearGradient id="tb" x2="0" y2="1"><stop stop-color="#1f4a7e"/><stop offset=".7" stop-color="#12305f"/><stop offset="1" stop-color="#081736"/></linearGradient>
 <linearGradient id="wt" x2="1" y2="0"><stop stop-color="#8fd0f5"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#7cc0ec"/></linearGradient></defs>`
 +R(0,0,1280,720,'url(#tb)')+rep(12,i=>rep(6,j=>R(i*110+3,j*96+3,104,90,(i*5+j*3)%7==0?'#3b6fae':'#2a5790',5,`opacity="${.5-j*.05}"`)))
 +C(640,-20,620,'url(#bulb)','opacity=".75"')+R(0,574,1280,150,'#071028')
 +E(800,588,330,24,'#000','opacity=".5" filter="url(#b18)"')+E(640,590,190,18,'#7cc6f2','opacity=".35" filter="url(#b18)"')
 +G(300,372,1.02,C(0,0,330,'url(#pl)','opacity=".55" style="mix-blend-mode:screen"')+`<g transform="rotate(-7)">${callPhone()}</g>`)
 +G(612,585,.93,mod(P('M96 -400V-452H112V-404Z','#c9d6e8')+P('M130 -396H40Q14 -396 14 -368V-336H44V-360Q44 -368 52 -368H130Z','#c9d6e8')+C(130,-382,24,'#dfe8f4')+R(76,-464,54,14,'#e4533f',7))
  +P('M17 -336H41L46 -96H12Z','url(#wt)','opacity=".95"')+P('M14 -200L-4 -96H62L44 -200Z','#bfe6ff','opacity=".25" filter="url(#b3)"')
  +mod(P('M-54 -98H112L92 0H-34Z','#c9402f'))+E(29,-98,84,17,'#e9f8ff')+E(29,-98,46,9,'#fff')+rep(9,i=>C(-20+i*13,-112-((i*17)%24),3.5+(i%3),'#e9f8ff')))
 +`<g filter="url(#rim2)">${G(1090,592,1.36,flip(crouch()))}</g>`
 +R(0,0,1280,720,'url(#vg)')+R(0,0,1280,720,'url(#fl)')+R(0,0,1280,720,'#000',0,'filter="url(#gn)" opacity=".06"')
 +(()=>{const c=document.createElement('canvas').getContext('2d');const z=(s,w,m)=>{c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width)},t='പ്രവാസി ദാമ്പത്യം',X=(x,y,s,q,fill,an)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${fill}" filter="url(#ts)">${s}</text>`,a='“കണ്ണെന്താ ചുവന്നത്?”',b='“സോപ്പ് പോയതാ”';
  return X(640,686,t,z(t,930,150),'url(#gold)','middle')+X(28,118,a,z(a,600,88),'#fff1d2','start')+X(1252,118,b,z(b,470,88),'#fff1d2','end')})()});
