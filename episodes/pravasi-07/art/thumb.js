// Thumbnail A: the lane in warm afternoon light. Remya's hurt face large in the yellow churidar, the three neighbours watching from behind.
// Made unlike videos 1 to 6: outdoors, real place, and the words are the neighbour's question.
const H1=thumbs.H(), TD=H1.slice(0,H1.indexOf('</defs>')+7).replaceAll('url(f-','url(../../pravasi-01/art/f-');
const fit=(s,w,m)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width);};
const word=(x,y,s,q,fill,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${fill}" filter="url(#soft)">${s}</text>`;
const blurIn=(s,b)=>`<filter id="bk" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${b}"/></filter><g filter="url(#bk)"><g transform="translate(640 360) scale(1.06) translate(-640 -360)">${s}</g></g>`;
const shade=(id,c,a,b)=>`<linearGradient id="${id}"><stop stop-color="${c}" stop-opacity="${a}"/><stop offset=".62" stop-color="${c}" stop-opacity="${b}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`+R(0,0,1280,720,`url(#${id})`);
const dark=(x,y,s,q,f)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="AK, K" font-size="${q}" fill="${f}" filter="url(#halo)">${s}</text>`;
const boardA=()=>TD+`<defs><filter id="soft" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="a"/><feFlood flood-color="#04332e" flood-opacity=".75"/><feComposite in2="a" operator="in" result="A"/><feOffset in="SourceAlpha" dy="4" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="b"/><feFlood flood-color="#03231f" flood-opacity=".8"/><feComposite in2="b" operator="in" result="B"/><feMerge><feMergeNode in="A"/><feMergeNode in="B"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="halo" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="8" result="a"/><feFlood flood-color="#fffdf0" flood-opacity=".95"/><feComposite in2="a" operator="in" result="A"/><feMerge><feMergeNode in="A"/><feMergeNode in="A"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
 +blurIn(lane7(D7),4)+R(0,0,1280,720,'#ff8a3c',0,'opacity=".3"')+`<radialGradient id="sunA"><stop stop-color="#fff6d0"/><stop offset=".6" stop-color="#ffe7a6" stop-opacity=".75"/><stop offset="1" stop-color="#ffe7a6" stop-opacity="0"/></radialGradient>`+C(860,150,560,'url(#sunA)')
 +`<linearGradient id="ftA" x2="0" y2="1"><stop stop-color="#5a1230" stop-opacity="0"/><stop offset="1" stop-color="#3d0a24" stop-opacity=".92"/></linearGradient>`
 +`<g filter="url(#mod)">${G(1130,455,.72,flipX(nbr2(D7,{look:[9,2],brow:.8,say:.4})))+G(735,455,.72,nbr1(D7,{look:[-8,2],brow:.8,smile:1}))+G(930,490,.86,flipX(omana(D7,{look:[9,1],brow:.9,mouth:0,say:.5})))}</g>`
 +`<g filter="url(#mod)">${G(300,300,1.56,flipX(remya(D7,{look:[7,8],brow:-1.9,mouth:-9,lid:.32,nod:9,cry:.8})))}</g>`
 +R(0,570,1280,150,'url(#ftA)')
 +dark(900,132,'“ആരെ കാണിക്കാനാ',fit('“ആരെ കാണിക്കാനാ',700,126),'#3a0f2c')+dark(900,262,'ഈ ഒരുക്കം?”',fit('ഈ ഒരുക്കം?”',560,140),'#c3202f')
 +word(640,698,'പ്രവാസി ദാമ്പത്യം',fit('പ്രവാസി ദാമ്പത്യം',600,92),'#fffaf0');
window.thumb7x={A:boardA};
