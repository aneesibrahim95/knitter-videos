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
// Thumbnails B and C: made to look unlike video 1's H2 (no night blue, no gold title along the bottom, no pair of quotes). Her answer is the biggest thing in the frame.
const tapStream=c=>mod(P('M96 -400V-452H112V-404Z','#8fa3b8')+P('M130 -396H40Q14 -396 14 -368V-336H44V-360Q44 -368 52 -368H400V-396Z','#8fa3b8')+C(104,-382,24,'#b9c8d6')+R(76,-464,54,14,'#e4533f',7))
 +P('M17 -336H41L46 -96H12Z','url(#wt)')+mod(P('M-54 -98H112L92 0H-34Z',c.b))+E(29,-98,84,17,'#e9f8ff')+E(29,-98,46,9,'#fff')+rep(9,i=>C(-20+i*13,-112-((i*17)%24),3.5+(i%3),'#ffffff'));
const bigAnswer=c=>()=>HDEFS+`<defs>${lin('ka','#e0488f','#8a1f5a')+lin('kb','#b02e70','#5c1442')+lin('kc','#f56aa3','#a82a69')+lin('hr','#2b3266','#0a0c1e')+lin('daywall',c.w1,c.w2)}
 <linearGradient id="wt" x2="1" y2="0"><stop stop-color="#6fbfe8"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#5fb2e0"/></linearGradient>
 <radialGradient id="day"><stop stop-color="#fff" stop-opacity="${c.glow}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`
 +R(0,0,1280,720,'url(#daywall)')+rep(9,i=>rep(5,j=>R(i*146+4,j*122+4,138,114,'#fff',8,`opacity="${(i*5+j*3)%7==0?c.t+.12:c.t}"`)))
 +C(900,250,620,'url(#day)')+R(0,596,1280,124,c.floor)+E(990,634,330,22,'#000','opacity=".3" filter="url(#b18)"')
 +G(652,640,1.12,tapStream(c))+G(1128,650,1.47,flip(crouch()))
 +(()=>{const x=document.createElement('canvas').getContext('2d'),z=(s,w,m)=>{x.font='100px AK';return Math.min(m,100*w/x.measureText(s).width)},
  T=(px,y,s,q,fill,sw=0)=>`<text x="${px}" y="${y}" font-family="AK, K" font-size="${q}" fill="${fill}" ${sw?`stroke="${c.edge}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"`:''}>${s}</text>`;
  return T(44,104,'“കണ്ണെന്താ ചുവന്നത്?”',z('“കണ്ണെന്താ ചുവന്നത്?”',560,66),c.q,10)+T(36,290,'“സോപ്പ്',z('“സോപ്പ്',540,200),c.a,18)+T(36,470,'പോയതാ”',z('പോയതാ”',560,170),c.a,18)
   +T(44,692,'പ്രവാസി ദാമ്പത്യം',z('പ്രവാസി ദാമ്പത്യം',570,84),c.s)})();
Object.assign(thumbs,{B:bigAnswer({w1:'#d9f3ee',w2:'#8fd3cb',t:.28,glow:.75,floor:'#14595a',edge:'#ffffff',q:'#17343c',a:'#d1203a',s:'#ffffff',b:'#e8a92c'}),
 C:bigAnswer({w1:'#ffcf4a',w2:'#f59a2a',t:.13,glow:.5,floor:'#5a1838',edge:'#fff6dc',q:'#4a1230',a:'#b3122f',s:'#ffffff',b:'#1f7f8c'})});
// Thumbnail D: A with the two spoken lines much bigger, on two lines each; the scene is a little smaller to make room.
Object.assign(thumbs,{D:()=>{const sub=(s,a,b)=>{if(!s.includes(a))throw Error('thumb D: missing '+a);return s.replace(a,b)};
 let s=thumbs.A();s=s.slice(0,s.lastIndexOf('<text x="640"'));
 s=sub(s,G(300,372,1.02,'@').split('@')[0],G(300,424,.86,'@').split('@')[0]);s=sub(s,G(612,585,.93,'@').split('@')[0],G(610,585,.74,'@').split('@')[0]);s=sub(s,G(1090,592,1.36,'@').split('@')[0],G(1072,592,1.16,'@').split('@')[0]);
 const c=document.createElement('canvas').getContext('2d'),z=(t,w,m)=>{c.font='100px AK';return Math.min(m,100*w/c.measureText(t).width)},
  X=(x,y,t,q,f,an)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${f}" filter="url(#ts)">${t}</text>`,t='പ്രവാസി ദാമ്പത്യം';
 return s+X(640,686,t,z(t,860,140),'url(#gold)','middle')+X(28,100,'“കണ്ണെന്താ',102,'#fff1d2','start')+X(66,216,'ചുവന്നത്?”',102,'#fff1d2','start')+X(1252,104,'“സോപ്പ്',108,'#fff1d2','end')+X(1252,216,'പോയതാ”',108,'#fff1d2','end')}});
// Thumbnail E: between A and D, spoken lines about 1.4 times A.
Object.assign(thumbs,{E:()=>{const sub=(s,a,b)=>{if(!s.includes(a))throw Error('thumb E: missing '+a);return s.replace(a,b)};
 let s=thumbs.A();s=s.slice(0,s.lastIndexOf('<text x="640"'));
 s=sub(s,G(300,372,1.02,'@').split('@')[0],G(300,400,.94,'@').split('@')[0]);s=sub(s,G(612,585,.93,'@').split('@')[0],G(612,585,.84,'@').split('@')[0]);s=sub(s,G(1090,592,1.36,'@').split('@')[0],G(1082,592,1.26,'@').split('@')[0]);
 const c=document.createElement('canvas').getContext('2d'),z=(t,w,m)=>{c.font='100px AK';return Math.min(m,100*w/c.measureText(t).width)},
  X=(x,y,t,q,f,an)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${f}" filter="url(#ts)">${t}</text>`,t='പ്രവാസി ദാമ്പത്യം';
 return s+X(640,686,t,z(t,900,146),'url(#gold)','middle')+X(36,88,'“കണ്ണെന്താ',76,'#fff1d2','start')+X(64,174,'ചുവന്നത്?”',76,'#fff1d2','start')+X(1244,88,'“സോപ്പ്',78,'#fff1d2','end')+X(1244,174,'പോയതാ”',78,'#fff1d2','end')}});
// Thumbnail F: E turned over: series name on top, spoken lines below (clear of the duration stamp), floor and scene raised.
Object.assign(thumbs,{F:()=>{const sub=(s,a,b)=>{if(!s.includes(a))throw Error('thumb F: missing '+a);return s.replace(a,b)};
 let s=thumbs.A();s=s.slice(0,s.lastIndexOf('<text x="640"'));
 s=sub(s,G(300,372,1.02,'@').split('@')[0],G(300,346,.92,'@').split('@')[0]);s=sub(s,G(612,585,.93,'@').split('@')[0],G(612,530,.8,'@').split('@')[0]);s=sub(s,G(1090,592,1.36,'@').split('@')[0],G(1082,538,1.2,'@').split('@')[0]);
 s=sub(s,'y="574"','y="520"').replace('cy="588"','cy="534"').replace('cy="590"','cy="536"');
 const c=document.createElement('canvas').getContext('2d'),z=(t,w,m)=>{c.font='100px AK';return Math.min(m,100*w/c.measureText(t).width)},
  X=(x,y,t,q,f,an)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${f}" filter="url(#ts)">${t}</text>`,t='പ്രവാസി ദാമ്പത്യം';
 return s+X(640,122,t,z(t,900,146),'url(#gold)','middle')+X(36,618,'“കണ്ണെന്താ',76,'#fff1d2','start')+X(64,700,'ചുവന്നത്?”',76,'#fff1d2','start')+X(1112,618,'“സോപ്പ്',78,'#fff1d2','end')+X(1112,700,'പോയതാ”',78,'#fff1d2','end')}});
