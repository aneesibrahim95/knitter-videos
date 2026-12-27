// Thumbnail A: a bright morning room, dark words. Jose's hurt face large on the left, the blue suitcase beside him, Lisy looking at him.
// Made unlike videos 1 to 4 (blue moonlight, blue tap, dark room with a lit doorway, plum evening), which all have light words on dark.
const H1=thumbs.H(), TD=H1.slice(0,H1.indexOf('</defs>')+7).replaceAll('url(f-','url(../../pravasi-01/art/f-');
const fit=(s,w,m)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width);};
const word=(x,y,s,q,fill,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${fill}" filter="url(#soft)">${s}</text>`;
const blurIn=(s,b)=>`<filter id="bk" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${b}"/></filter><g filter="url(#bk)"><g transform="translate(640 360) scale(1.06) translate(-640 -360)">${s}</g></g>`;
const shade=(id,c,a,b)=>`<linearGradient id="${id}"><stop stop-color="${c}" stop-opacity="${a}"/><stop offset=".62" stop-color="${c}" stop-opacity="${b}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`+R(0,0,1280,720,`url(#${id})`);
const roomA=()=>blurIn(room5(D5),5)+R(0,0,1280,720,'#ffd98a',0,'opacity=".28"')+`<radialGradient id="sunA"><stop stop-color="#fffbe8"/><stop offset=".6" stop-color="#fff3cf" stop-opacity=".8"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>`+C(880,170,520,'url(#sunA)')
 +`<linearGradient id="ftA" x2="0" y2="1"><stop stop-color="#3a1c52" stop-opacity="0"/><stop offset="1" stop-color="#2a1240" stop-opacity=".92"/></linearGradient>`;
const dark=(x,y,s,q,f)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="AK, K" font-size="${q}" fill="${f}" filter="url(#halo)">${s}</text>`;
const boardA=()=>TD+`<defs><filter id="soft" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="a"/><feFlood flood-color="#04332e" flood-opacity=".75"/><feComposite in2="a" operator="in" result="A"/><feOffset in="SourceAlpha" dy="4" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="b"/><feFlood flood-color="#03231f" flood-opacity=".8"/><feComposite in2="b" operator="in" result="B"/><feMerge><feMergeNode in="A"/><feMergeNode in="B"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="halo" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="8" result="a"/><feFlood flood-color="#fffdf0" flood-opacity=".95"/><feComposite in2="a" operator="in" result="A"/><feMerge><feMergeNode in="A"/><feMergeNode in="A"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
 +roomA()
 +`<g filter="url(#mod)">${G(1105,478,.94,flipX(lisy(D5,{look:[8,-2],brow:-1.4,mouth:-5,lid:.24,nod:2})))}</g>`
 +`<g filter="url(#mod)">${G(270,304,1.56,jose(D5,{look:[7,8],brow:-1.9,mouth:-9,lid:.32,nod:9,cry:.8}))}</g>`
 +`<g filter="url(#mod)">${bigCase(735,622,1.25,-3)}</g>`
 +R(0,560,1280,160,'url(#ftA)')
 +dark(895,142,'“എന്നാ തിരിച്ചു',fit('“എന്നാ തിരിച്ചു',670,132),'#16204a')+dark(870,276,'പോകുന്നത്?”',fit('പോകുന്നത്?”',560,140),'#c3202f')
 +word(640,696,'പ്രവാസി ദാമ്പത്യം',fit('പ്രവാസി ദാമ്പത്യം',600,92),'#fffaf0');
window.thumb5x={A:boardA};
