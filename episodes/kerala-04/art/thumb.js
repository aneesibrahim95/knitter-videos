// Thumbnail A: the Sharjah room at sunset. A huge calendar on its nail carries the words; Ashokan, crying, holds out the ATM slip.
// Unlike the earlier covers, the words are written on an object in the room and the face is on the right.
const H1=thumbs.H(), TD=H1.slice(0,H1.indexOf('</defs>')+7).replaceAll('url(f-','url(../../pravasi-01/art/f-');
const fit=(s,w,m)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width);};
const word=(x,y,s,q,f)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="AK, K" font-size="${q}" fill="${f}">${s}</text>`;
const blurIn=(s,b)=>`<filter id="bk" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${b}"/></filter><g filter="url(#bk)"><g transform="translate(640 360) scale(1.06) translate(-640 -360)">${s}</g></g>`;
const ST={...SD,wall:['#ff9a4a','#e8612c'],sky:['#ff8a3c','#ffe08a'],floor:'#7a2f24',frame:'#5b2530',city:'#b8482c',cityL:'#ffe9a8'};
const page=(x,y,w,h,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w/2}" width="${w}" height="${h}" rx="12" fill="${s}"/></g>`;
const bigCal=(x,y)=>L(`M${x} ${y-70}L${x-150} ${y+8}M${x} ${y-70}L${x+150} ${y+8}`,'#4a2418',9)+nail(x,y-70,2)
 +[[6,'#8b62cf'],[4,'#3f7fe0'],[2.6,'#e0932a'],[1.4,'#0e7c7b']].map(([r,c],i)=>page(x+16-i*4,y+18-i*4,640,412,r,c)+page(x+16-i*4,y+26-i*4,632,410,r,'#f4e6c4')).join('')
 +page(x,y,640,410,0,'#fffdf2')+R(x-320,y,640,92,'#d8222f',12)+R(x-320,y+60,640,32,'#d8222f')+rep(7,i=>C(x-252+i*84,y+46,13,'#fff3dc'))
 +word(x,y+232,'ഒരു വർഷം',fit('ഒരു വർഷം',590,168),'#141c44')+word(x,y+372,'കൂടി...',fit('കൂടി...',420,160),'#d8222f');
const bigSlip=(x,y,k,r)=>G(x,y,k,P('M-150 -100H190V96'+rep(17,i=>`l-20 ${i%2?-14:14}`)+'V-100Z','#fffef8')+word(0,-28,'ബാക്കി',64,'#141c44')+word(0,56,'₹40,000',68,'#d8222f'),r);
const boardA=()=>TD+blurIn(sroom(ST,{win:930,bunk:false}),4)
 +`<radialGradient id="edge" cx=".45" cy=".4" r=".8"><stop offset=".55" stop-color="#5b1720" stop-opacity="0"/><stop offset="1" stop-color="#5b1720" stop-opacity=".6"/></radialGradient>`+R(0,0,1280,720,'url(#edge)')
 +`<g filter="url(#mod)">${bigCal(372,88)}</g>`
 +`<g filter="url(#mod)">${G(990,300,1.6,flipX(ash(ST,{age:2,look:[8,8],brow:-1.9,mouth:-9,lid:.3,nod:7,cry:.85})))}</g>`
 +`<g filter="url(#mod)">${bigSlip(500,592,1.2,-5)}${G(990,300,1.6,flipX(aArm(ST,[150,270],[262,350],[180,226],0)))}</g>`;
window.thumbK={A:boardA};
