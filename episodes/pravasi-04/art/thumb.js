// Thumbnail A: Nazeera asks, palm open and eyes down, while Umma's hand holds the hundred-rupee notes over the red notebook.
// Made unlike videos 1 to 3 (blue night, tap in tears, orange sunset): a bright green day, her face large on the right.
const H1=thumbs.H(), TD=H1.slice(0,H1.indexOf('</defs>')+7).replaceAll('url(f-','url(../../pravasi-01/art/f-');
const fit=(s,w,m)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width);};
const word=(x,y,s,q,fill,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="AK, K" font-size="${q}" fill="${fill}" filter="url(#soft)">${s}</text>`;
window.thumb4={A:()=>TD+`<defs><linearGradient id="grn" x2="1" y2="1"><stop stop-color="#0b6b5f"/><stop offset=".55" stop-color="#1f9c84"/><stop offset="1" stop-color="#7fd6a8"/></linearGradient>
 <radialGradient id="lit"><stop stop-color="#e9ffd9" stop-opacity=".85"/><stop offset="1" stop-color="#b9f2c8" stop-opacity="0"/></radialGradient>
 <filter id="soft" x="-10%" y="-30%" width="120%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="a"/><feFlood flood-color="#04332e" flood-opacity=".75"/><feComposite in2="a" operator="in" result="A"/><feOffset in="SourceAlpha" dy="4" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="b"/><feFlood flood-color="#03231f" flood-opacity=".8"/><feComposite in2="b" operator="in" result="B"/><feMerge><feMergeNode in="A"/><feMergeNode in="B"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
 +R(0,0,1280,720,'url(#grn)')+C(930,300,430,'url(#lit)')
 +`<g filter="url(#mod)">${G(975,330,1.62,flipX(nazeera(D4,{look:[8,9],brow:-1.8,mouth:-9,lid:.3,nod:9,cry:.7})))}</g>`
 +`<g filter="url(#mod)">${closedBook(200,520,1.5,-10)}</g>`
 +`<g filter="url(#mod)">${arm([-120,740],[60,650],[330,490],'#3f9d90',uSkin,{ws:150,wf:86,h:56})}${cash(420,422,1.45,-16,3)}${E(352,464,40,24,uSkin,'transform="rotate(-24 352 464)"')}</g>`
 +`<g filter="url(#mod)">${arm([850,800],[790,720],[668,574],D4.top[0],D4.skin,{ws:120,wf:70,h:42})+L('M660 598Q590 604 540 588',D4.skinS,24)+L('M660 584Q580 590 512 566',D4.skin,26)+L('M664 566Q590 566 530 540',D4.skin,24)+L('M676 552Q650 520 618 508',D4.skin,26)}</g>`
 +R(0,0,1280,720,'#000',0,'filter="url(#gn)" opacity=".05"')
 +word(345,150,'“മുന്നൂറ് രൂപ',fit('“മുന്നൂറ് രൂപ',600,128),'#fffaf0')+word(345,282,'തരുമോ?”',fit('തരുമോ?”',440,140),'#fff06a')
 +word(520,694,'പ്രവാസി ദാമ്പത്യം',fit('പ്രവാസി ദാമ്പത്യം',560,88),'#fffaf0')};
