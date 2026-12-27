// Thumbnail A: the boy hides behind his mother while his father kneels with open arms, small, against the evening sun.
// Painted finish of pravasi-01's H2 and pravasi-02's A (its filters are reused), but warm light, one big face and the words at the top right.
const H1=thumbs.H(), TD=H1.slice(0,H1.indexOf('</defs>')+7).replaceAll('url(f-','url(../../pravasi-01/art/f-');
const fit=(s,w,m)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width);};
const word=(x,y,s,q,fill,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${fill}" filter="url(#soft)">${s}</text>`;
window.thumb3={A:()=>TD+`<defs><linearGradient id="eve" x2="0" y2="1"><stop stop-color="#c93a48"/><stop offset=".4" stop-color="#f2694f"/><stop offset=".8" stop-color="#ffd58a"/><stop offset="1" stop-color="#ffe9b4"/></linearGradient>
 <filter id="soft" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="a"/><feFlood flood-color="#5a0f22" flood-opacity=".75"/><feComposite in2="a" operator="in" result="A"/><feOffset in="SourceAlpha" dy="4" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="b"/><feFlood flood-color="#4a0c1c" flood-opacity=".8"/><feComposite in2="b" operator="in" result="B"/><feMerge><feMergeNode in="A"/><feMergeNode in="B"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="b40" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34"/></filter><radialGradient id="sun"><stop stop-color="#fffbe6"/><stop offset=".2" stop-color="#fff0b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffdc8a" stop-opacity=".45"/><stop offset="1" stop-color="#ffc46a" stop-opacity="0"/></radialGradient>
 <linearGradient id="yard" x2="0" y2="1"><stop stop-color="#e58a56"/><stop offset="1" stop-color="#7c2f36"/></linearGradient><linearGradient id="skt" x2="1" y2="0"><stop stop-color="#0c4f4c"/><stop offset=".6" stop-color="#1d9184"/><stop offset="1" stop-color="#0f5e5a"/></linearGradient></defs>`
 +R(0,0,1280,720,'url(#eve)')+C(905,430,430,'url(#sun)')+P('M400 500Q640 420 900 470T1290 440V560H400Z','#c65a4c','opacity=".75"')
 +G(1190,200,1,palm(0,0,1.15,'#8a3040'))+G(610,300,1,palm(0,0,.8,'#a8424a'))
 +R(0,520,1280,200,'url(#yard)')+R(690,430,26,100,'#7c2f36')+R(1120,430,26,100,'#7c2f36')+C(703,422,14,'#ffd58a')+C(1133,422,14,'#ffd58a')
 +P('M905 640L620 740H960Z','#5a1a2c','opacity=".35" filter="url(#b18)"')
 +`<g filter="url(#rim2)">${G(905,362,.255,flipX(pradeepKneel(D3,{smile:1,brow:.8,look:[7,3],nod:2})))}</g>`
 +`<g filter="url(#mod)">${G(395,372,1.82,aadiBust(D3,{look:[9,-3],brow:-1.7,mouth:-9,lid:0,nod:-3,noNear:1,far:[[118,300],[104,420]]}))}</g>`
 +E(300,430,70,240,'#3a0f24','opacity=".42" filter="url(#b40)"')+E(520,430,46,90,'#ffd9a0','opacity=".34" filter="url(#b40)"')
 +`<g filter="url(#mod)">${P('M-40 -20H196Q236 330 306 740H-40Z','url(#skt)')+P('M-40 -20H70Q92 340 96 740H-40Z','#f0a93a')+L('M70 -20Q92 340 96 740','#b9741f',6)}</g>`
 +`<g filter="url(#mod)">${L('M236 690L262 664',D3.skin,74)+rep(4,i=>L(`M${222+i*6} ${566+i*38}L${300+i*4} ${578+i*37}`,D3.skin,39))}</g>`
 +R(0,0,1280,720,'#000',0,'filter="url(#gn)" opacity=".05"')
 +word(915,136,'“എന്റെ അച്ഛൻ',fit('“എന്റെ അച്ഛൻ',680,140),'#fffaf0')+word(915,270,'ഫോണിലാ”',fit('ഫോണിലാ”',560,140),'#fff06a')
 +word(850,700,'പ്രവാസി ദാമ്പത്യം',fit('പ്രവാസി ദാമ്പത്യം',540,86),'#fffaf0')};
