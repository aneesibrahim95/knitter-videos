// Every cue uses its measured audio clock. The approved hook remains independent.
function episodeFrame(t,cues){
 if(t<cues.h_17.end+.25)return frame(t,cues)
 if(t<cues.k_01.start){
  const light=Math.min(1,(t-cues.h_17.end-.25)*4,(cues.k_01.start-t)*4)
  return frame(t,cues).replace('</svg>','<g opacity="'+light+'"><rect x="441" y="583" width="398" height="72" rx="36" fill="#23184e"/><text x="640" y="629" font-family="system-ui" text-anchor="middle" font-weight="800" font-size="25" letter-spacing="4" fill="#ffca55">KNITTER  /  04</text></g></svg>')
 }
 const keys=Object.keys(cues),index=keys.findLastIndex(k=>cues[k].start<=t),id=keys[index]
 const c=cues[id],elapsed=t-c.start
 const S=x=>Math.min(1,Math.max(0,x)),ease=x=>S(x)**2*(3-2*S(x))
 const progress=S(elapsed/(c.end-c.start)),u=ease(progress)
 const beat=(x,y)=>ease((progress-x)/(y-x)),phase=(a,b)=>ease((t-cues[a].start)/(cues[b].end-cues[a].start))
 const sin=Math.sin,pi=Math.PI,blink=w=>ease(1-Math.abs(((t+(w?1.9:0))%(w?4.85:5.71))-.36)/.13)
 const lip=c.env[Math.floor(elapsed*60)]||0
 const speaks=w=>(w?['v_04','v_11','h_10b','k_06','r_02','r_18','r_19','r_22']:['v_05','v_18','k_08','k_11','r_07','r_09','r_17','r_23','e_02','e_03']).includes(id)
 const alpha=(a,s)=>'<g opacity="'+S(a)+'">'+s+'</g>'
 const zoom=(s,x,y,k)=>at(x*(1-k),y*(1-k),k,s)
  const wobble=sin(t*1.72)*.56

const ink='#23184e',hair='#291750',gold='#ffca55',mint='#54edcf',pink='#ff5876',skin='#ff985e',sh='#d45357',cream='#fff1b0'
const rep=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('\n'),g=(t,s)=>'<g transform="'+t+'">'+s+'</g>',at=(x,y,k,s)=>g('translate('+x+' '+y+') scale('+k+')',s),
r=(x,y,w,h,c,a=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+a+'" fill="'+c+'"/>',
e=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>',o=(x,y,a,c)=>e(x,y,a,a,c),
p=(d,c,w=0)=>'<path d="M'+d+'" '+(w?'fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"':'fill="'+c+'"')+'/>',
grad=(id,a,b)=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>',
sky=r(0,0,1280,720,'url(#sky)')+o(770,189,122,'#ffd77c28')+o(770,189,82,'#ffe68945')+o(770,189,58,cream)+rep(48,j=>o(17+j*137%1270,j*j*17%243,1+j%3,'#ffffff88'))+rep(8,j=>r(j*193-97,90+j*47%172,110+j%3*63,9+j%3*6,'#ffc7bc66',12)),
palm=(x,y,k,c)=>at(x,y,k,p('0 0 Q-50 100 -23 370h21Q-40 130 0 0',c)+rep(7,j=>g('rotate('+(j*40-118)+')',p('0 0 Q42 -92 143 -49 Q109 -52 87 -37 L84 -46 79 -35 63 -30 61 -41 54 -25 Q29 -20 0 0',c)))),
town=rep(17,j=>at(j*87-30,360+j*31%90,1,r(0,0,96,300,'#5944a1')+r(17,18,20,26,'#ffac77')+r(46,18,20,26,'#b568a0')+p('-8 0L22 -33H71L104 0','#493383')))+palm(496,290,.91,'#403082')+palm(920,337,.73,'#423284')+palm(1142,199,1.6,ink)+palm(128,218,1.4,ink),
rain=rep(97,j=>p(((j*137+205-((j*71+t*325)%556)*.4)%1310)+' '+(((j*71+t*325)%556))+'l-8 20','#baf8ff60',3)),
face=(woman,mode)=>{

return (woman? r(-124,-105,183,323,hair,90)+o(-109,-25,59,hair)+o(-109,-27,40,'#432071')+r(-107,-3,60,12,gold,6):'')+
r(-47,43,70,119,sh,31)+r(-93,-96,190,201,skin,86)+p('75 -5Q135 28 87 32H68',skin)+
p('-87 -30 Q-34 -36 -29 13 Q-20 94 69 83 Q42 117 -21 109 Q-102 94 -87 -30',sh)+
(woman?p('-92 22 Q-141 -62 -72 -108 Q26 -171 97 -62 Q32 -62 5 -92 Q-4 -38 -55 -23 L-69 15',hair)+o(67,-36,5,'#ad254c'):
p('-89 46Q-140 -19 -92 -91Q-56 -138 -6 -123C42 -152 69 -113 116 -123Q125 -56 57 -61L-27 -68Q-28 -22 -58 -20L-57 27',hair)+p('-62 12Q-8 74 49 44L96 51Q99 116 46 118H8Q-61 113 -62 12',hair)+p('-76 -78Q-43 -124 32 -106Q-17 -102 -31 -82Z','#53308a'))+
o(-66,19,26,skin)+p('-75 20q9 -16 18 0',sh,7)+(woman?o(-68,44,10,gold)+o(-68,56,6,cream):'')+
e(9,32,20,9,'#ff7258')+
acting(woman,mode)
}


const acting=(w,m)=>{
 const sad=['hurt','tired','regret','sorry','listen'].includes(m)
 const gaze=m==='tired'||m==='regret'||m==='down'?1:m==='waiting'?1-beat(.37,.61):m==='notice'?beat(.25,.62):m==='sorry'?1-beat(.12,.44):0
 const anger=m==='angry'?1:m==='defend'?.63:m==='release'?1-u:0
 const lid=blink(w),peek=m==='surprise'?5:0,dy=4+gaze*8
 const eyes=[35,80].map((q,j)=>{
 const x=q-6*gaze,ry=Math.max(1,(13+peek-gaze*3)*(1-lid))
 return (lid>.85||m==='breathe')?p((x-10)+' 8q10 8 19 0',ink,6):e(x,dy,j?7:8,ry,ink)+(ry>5?o(x+2,dy-4,2,'white'):'')
 }).join('')
 const y=-24-2*wobble-peek*2-(speaks(w)?lip*4:0), tilt=17*anger-(sad?11:2)
 const brow=p('9 '+(y-tilt*.7)+'Q25 '+(y-5)+' 44 '+(y+tilt*.7)+'M71 '+(y+tilt*.7)+'L89 '+(y-tilt*.3),ink,7)
 const jaw=speaks(w)?lip:0
 const mouth=jaw>.08?e(56,62,10+8*jaw,2+11*jaw,w?'#a3294b':sh)+(jaw>.48?p('45 59q12 -4 22 0',cream,3):''):
 p('40 64q16 '+(m==='soft'?7:sad?-10:-2)+' 32 -3',w?ink:skin,5)
 return eyes+brow+mouth
}
const tilt=(w,m)=>(m==='regret'||m==='tired'||m==='down'?9:m==='waiting'?8*(1-beat(.41,.72)):m==='notice'?8*beat(.22,.58):m==='angry'?6:m==='listen'?-2:m==='nod'?7*sin(pi*u):0)+sin(t*2.4+(w?0:2))*.8+(speaks(w)?lip*2:0)
const person=(w,m)=>p('-161 360L-132 194Q-123 118 -40 115L8 115Q94 119 116 196L147 360',w?'url(#rose)':'url(#shirt)')+
(w?p('-74 118L-34 110Q-21 160 16 114L52 126Q-9 234 -74 118',skin)+p('-112 144L-65 115L124 281L139 374H49',gold)+p('-91 139L115 322',pink,9):
p('-56 114L20 160L-29 184L-83 125M20 160L40 128L14 114','#1793a9')+p('21 159L53 351','#057b99',5)+rep(3,j=>o(28+j*7,200+j*42,5,cream)))+g('rotate('+tilt(w,m)+' 0 100)',face(w,m))

const lamp=x=>at(x,0,1,r(-5,0,10,89,ink)+o(0,117,94,'#ffbf4824')+o(0,117,58,'#ffbf4833')+o(0,116,27,cream)+p('-66 116Q-52 59 0 59Q52 59 66 116',gold)+r(-70,109,140,11,'#ff8c49',5)),
glass=p('-33 -86H33L23 0H-23','#9de3ff')+p('-31 -80L-21 -5H1L-3 -80','#5a73c2')+r(-36,-90,72,9,cream,4)+p('18 -71L13 -25','white',5),
kitchen=sky+town+rain+
rep(2,j=>at(j*1010,0,1,r(0,0,270,600,'#483089')+rep(5,a=>rep(3,b=>r(b*90+2,a*90,86,86,'#553899',8)))+r(0,192,270,20,ink)+rep(3,b=>at(b*80+16,105+b%2*22,1,r(0,0,60,86-b%2*22,['#ff765a','#39c3be',gold][b],14)+r(0,-4,60,14,ink,5)+r(12,23,36,23,cream,8)))))+
r(246,0,32,530,ink)+r(986,0,32,530,ink)+r(264,451,745,26,ink)+lamp(636)+
''
const flip=(x,y,k,s)=>g('translate('+x+' '+y+') scale(-'+k+' '+k+')',s)

const top=r(0,570,1280,150,'#6750bc')+r(0,569,1280,11,'#be8aef')+r(0,675,1280,45,ink)

const ring=(x,y,a,b,c,w)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const spark=(x,y,k,c)=>at(x,y,k,p('0 -20Q2 -2 15 0Q2 2 0 20Q-2 2 -15 0Q-2 -2 0 -20',c))
const bg=c=>r(0,0,1280,720,c),deep=bg('url(#deep)'),sea='#156698',blue='#4435af'

const glyph=(z,x,y,w,c)=>at(x-w/2,y-z.h*w/z.w/2,w/z.w,at(-z.x,-z.y,1,'<path fill-rule="evenodd" d="'+z.d.slice(2)+'" fill="'+c+'"/>'))

const morning=kitchen.replace('url(#sky)','#7cdaf4').replace(rain,'')
const analog=(hour,min)=>o(0,0,91,ink)+o(0,0,80,cream)+rep(12,j=>g('rotate('+j*30+')',r(-3,-72,6,12,sh,3)))+
g('rotate('+(hour*30+min/2)+')',p('0 0V-40',ink,11))+g('rotate('+(min*6)+')',p('0 0V-58',ink,7))+g('rotate('+(t*4.8)+')',p('0 9V-65',pink,3))+o(0,0,8,pink)
const plate=(x,y,k=1)=>at(x,y,k,p('-120 -26H120L84 0H-84','#9fc7ff')+r(-122,-32,244,13,'#fff2d3',6))
const plates=rep(4,j=>plate(660-j*5,636-j*17,.88))
const pot=(x,y,k=1,clean=false)=>at(x,y,k,e(0,48,185,21,'#473278')+r(-111,-47,222,104,'#75b7e5',46)+r(-122,-53,244,19,cream,9)+r(-95,-32,57,72,'#a4e9ee',21)+r(97,-29,172,24,ink,11)+e(0,-47,105,12,clean?'#cbfaff':'#392350')+(clean?spark(-59,-78,1.4+wobble*.4,cream):''))
const jar=(x,y,lift=0)=>at(x,y,1,r(-77,-133,154,140,'#e7884c',20)+r(-67,-101,134,98,gold,14)+r(-50,-92,29,79,'#ffde7e',10)+r(-85,-150-lift,170,27,ink,11)+r(-25,-165-lift,50,17,ink,5))
const hand=(x,y,d,rot=0)=>at(x,y,1,g('rotate('+rot+')',r(-38,-23,78,48,skin,23)+rep(3,j=>p('12 '+(-13+j*13)+'l'+(31-17*d)+' '+(6*d-3),sh,3))))
const manArm=(x,y,d=0)=>p('189 505Q222 631 '+x+' '+y,skin,49)+p('185 483L197 520','#128eaa',76)+hand(x,y,d)
const herArm=(x,y)=>p('1088 499Q1054 620 '+x+' '+y,skin,48)+p('1088 486L1072 524','#c32769',71)+g('rotate(-13 '+(x+69)+' '+(y+13)+')',r(x+64,y-9,10,51,gold,5))+flip(x,y,1,hand(0,0,0))
const cup=at(0,0,1,p('-47 -71H47L41 0H-41','#b6e8ff')+r(-52,-79,104,12,cream,6)+r(-24,-62,16,49,'#6497d9',5))
const pair=(m='plain',w='plain',room=kitchen,props='',arms=true)=>room+
at(327,285+1.55*sin(t*1.48),1.18,person(false,m))+flip(962,305+3*wobble,1.12,person(true,w))+top+
(arms?manArm(377,579-((m==='defend'||m==='angry')?63+16*wobble:0),m==='angry'?1:0)+herArm(874,575-(speaks(true)?38+9*wobble:0)):'')+props
const props=at(460,615,1,glass)+plates+jar(1173,613)
const two=(m,w)=>pair(m,w,kitchen,props)
const portrait=(w,m,room=kitchen)=>at(w?-470:-60,-82,1.42,room)+
(w?flip(812,312+3*wobble,1.6,person(true,m)):at(460,312+3*wobble,1.6,person(false,m)))+
(w?p('0 0H165Q304 92 255 236L292 302L258 313Q257 427 164 459Q353 502 390 720H0Z',ink):p('1280 0H1091Q1016 49 1034 196Q943 280 1036 351L1042 475Q898 532 863 720H1280Z',ink))
const drop=()=>{const q=beat(.13,.69),x=360+92*q,y=449+165*q
return zoom(pair('down','tired',kitchen,plates+jar(1164,620)+herArm(879,575)+at(x,y,1,glass)+manArm(x-43-57*beat(.7,.93),y-36),false),420,535,1.28)}
const measure=()=>{const a=beat(.06,.56),x=870-70*a,y=487-47*a
return kitchen+flip(967,288+3*wobble,1.18,person(true,'tired'))+top+plates+jar(735,636,0).replace(r(-85,-150,170,27,ink,11),'').replace(r(-25,-165,50,17,ink,5),'')+at(x,y,1,g('rotate('+(-64*a)+')',cup))+herArm(x+22,y-32)+alpha(S((a-.52)*6)*(1-beat(.56,.88)),rep(19,j=>e(720+j*11%49,420+(j*31+t*325)%94,3,6,cream)))}

const milk=r(-30,-80,60,80,cream,10)+r(-50,-31,100,119,'#f7ffff',25)+r(-34,-86,68,22,pink,6)+r(-50,0,100,60,'#38c9ef')+p('0 7Q-34 43 0 52Q34 43 0 7',cream)
const bag=ring(0,-62,33,34,ink,11)+r(-81,5,162,71,ink,15)+r(-63,-70,126,154,pink,33)+r(-45,9,90,61,gold,11)+r(-40,18,80,8,sh,4)+o(0,-28,18,cream)
const bubble=(x,y,k,stuff)=>at(x,y,k,o(0,0,145,'#713dbc')+o(0,0,131,mint)+o(0,0,117,'#2367a0')+stuff)

const leaf=(x,y,k)=>at(x,y,k,rep(9,j=>g('rotate('+(j*18-75)+')',p('0 0Q-53 -61 0 -'+(102+j%4*28)+'Q43 -71 0 0',['#117b91','#134d80','#22b6ac'][j%3]))))

const veranda=()=>{
const porch=sky+town+bg('#1040a546')+r(0,483,1280,237,'#284686')+
rep(75,j=>r(j*227%1260,497+j*41%220,17+j*11%90,4,'#79eaff55',2))+
r(0,109,464,410,'#a34872')+r(0,155,380,365,'#ff954f')+r(0,180,303,340,cream)+r(0,209,237,310,gold)+
r(0,470,636,250,ink)+r(0,528,707,26,'#653795')+r(0,556,787,29,'#45308b')+
r(549,122,37,351,ink)+r(549,145,7,325,'#ffab54')+
p('0 0H568L722 143H0',ink)+rep(20,j=>p((j*33-73)+' 0l137 123','#603073',21))+r(0,115,717,16,pink,6)+
at(404,295+(id==='r_14'?-8*sin(u*pi):2*wobble),.56,person(false,id==='r_14'?'breathe':'regret').replaceAll('360','284'))+p('427 460L516 454L550 545',ink,47)+p('420 459L479 470L489 549','#443586',41)+p('363 426L411 449L476 434',skin,21)+p('363 402L364 426','#17a8ba',33)+
(id==='r_14'?alpha(sin(pi*u),at(62*u,0,1,rep(3,j=>p('477 '+(319+j*11)+'q31 -7 65 '+(j*9-11),cream,3)))):'')+
rep(92,j=>p((675+j*139%640)+' '+((j*89+t*300)%591)+'l-9 23','#b8ffff7a',3))+
rep(15,j=>ring(694+j*113%574,530+j*37%182,10+j%5*6+(t*22+j*2)%17,4+j%4,'#83daff',2))+leaf(1093,762,1.4)+leaf(1242,730,2.1)+leaf(26,623,1.7)

return porch
}
const sink=(release=0)=>{
const dish=(x,y,k)=>at(x,y,k,o(0,12,159,'#16256866')+o(0,0,157,'#c9ffff')+o(0,0,139,'#6dc6ed')+o(0,3,123,'#96e6f9')+ring(0,3,107,107,'#a7f7ff',4))
const fist=bg('#378ac0')+r(44,35,1192,650,'#87e5fc',97)+r(66,57,1148,606,sea,82)+r(92,86,1096,565,'#247eb1',67)+dish(964,430,1.27)+dish(727,276,1.05)+
rep(39,j=>o(195+j*171%900,125+j*97%450,4+j%9,'#f2ffff88'))+
o(746,333,112,'#1d528a66')+o(736,317,108,cream)+o(736,317,98,'#62d9ee')+o(736,317,79,'#367aba')+o(736,317,61,'#235696')+p('658 316q0 -45 51 -69','white',10)+
g('rotate('+(-16+11*release)+' 410 393)',r(-120,303,520,200,sh,87)+r(-120,303,520,163,skin,81)+r(-117,262,369,260,'url(#shirt)',54)+r(201,263,31,255,mint,15)+r(300,239,267,276,sh,83)+r(300,233,232,244,skin,83)+
rep(4,j=>r(436-j*j*4,240+65*j,133+66*release,74,sh,34)+r(436-j*j*4,239+65*j,133+66*release,62,skin,31)+r(520+66*release-j*j*4,252+65*j,26,10,'#ffc080',5))+
g('rotate(25 364 276)',r(321,223,202,90,sh,43)+r(316,215,202,83,'#ffad69',41)+r(452,231,49,38,'#ffcd92',15)))+
alpha(1-release,rep(3,j=>g('rotate('+(j*29-39)+' 428 316)',p('424 151L416 105L440 116L451 65L456 135L436 130L437 159',gold))))
return fist}
const overload=()=>{
const wave=(x,h,c)=>r(x-6,348-h/2,12,h,c,7)
const flood=r(0,0,1280,720,'url(#deep)')+rep(7,j=>o(434,354,618-j*73+13*sin(t*7),['#3a2074','#581f87','#87258c','#bb257d','#ea386d','#ff6a54',gold][j]))+
rep(42,j=>g('rotate('+(j*360/42)+' 434 354)',r(430,2-j%5*23,8,19+j%4*12,'#ffe89266',5)))+
rep(32,j=>wave(749+j*18,25+Math.abs(Math.sin(j*.49+t*5))*(110+320*Math.pow(Math.sin(j*.19),2)),j<11?gold:'#ff6083'))+
at(433,340,1.64,person(false,'angry'))+
rep(3,j=>g('rotate('+(j*33-24)+' 282 378)',p('205 352L130 316L145 352L50 327L164 401L151 362Z',j===1?cream:gold)))+
p('593 433q-6 27 7 38q23 -3 6 -30Z',mint)+
p('715 182l44 -74 10 42 68 -46 -79 98 -5 -40Z',cream)

return flood}
const day=(clean=false)=>morning+(clean?at(250,334,.89,person(false,'down')):'')+
 flip(949,294+3*wobble,1.15,person(true,clean?'soft':'tired'))+top+pot(610,574,.98,clean)+herArm(843,561)+
 (clean?at(291,520,1.2,bag)+p('142 474L237 524',skin,35)+hand(242,526,0):at(187,535,1.28,bag))+
 at(79,107,.69,analog(7,15))
const wash=(ending=false)=>{
 const x=456+35*sin(t*4),y=565+15*sin(t*3)
 return kitchen+at(301,288+4*sin(t*2.9),1.19,person(false,'down'))+flip(980,310+4*wobble,1.16,person(true,ending?'listen':'down'))+top+
 e(408,613,278,60,ink)+e(408,606,260,42,sea)+
 p('658 582V355C658 235 479 243 479 352',ink,31)+p('666 573V355C666 225 475 248 475 349','#b7e5fb',12)+r(452,337,53,31,'#a2deec',6)+
 rep(6,j=>p((462+j*6)+' 369l'+(5*sin(j+t*6))+' 216','#a3ffffb5',4))+
 g('rotate(-12 '+x+' '+y+')',e(x,y,146,52,cream)+e(x,y,126,41,'#77c5e8')+e(x,y,106,30,'#aefafa'))+
 manArm(x-73,y+9)+p('390 488Q401 532 '+(x+52)+' '+(y-9),skin,42)+r(x+21,y-6,70,21,gold,8)+
 rep(23,j=>o(x+sin(j*39)*96,y-((j*33+t*88)%90),3+j%6,'#d7ffffbb'))+
 jar(849,613,ending?0:65*(1-u))+herArm(861,ending?462:458-65*(1-u))
}
const chat=(m,w,minutes=0)=>{
 const enter=id==='r_16'?beat(.04,.6):1
 return bg('#784494')+rep(15,j=>r(j*91,0,85,720,'#894999',8))+r(149,56,982,587,ink,38)+r(166,73,948,553,'url(#warm)',24)+
 o(640,353,266,'#ffefab66')+o(640,353,203,'#ffefab88')+at(640,192,.87,analog(9,minutes))+lamp(280)+lamp(1000)+
 at(391-563*(1-enter),343-62*sin(pi*enter)+wobble*3,.98,person(false,m))+flip(884,345+1.85*sin(t*1.51),.98,person(true,w))+
 r(0,535,1280,185,'#da6354')+r(0,535,1280,21,gold)+
 at(-563*(1-enter),-62*sin(pi*enter),1,p('290 522Q339 605 505 570',skin,41)+p('287 502L308 539','#1593a7',62))+
 g('rotate('+(speaks(true)?9+4*wobble:0)+' 984 526)',p('984 526Q935 601 790 574',skin,40)+p('992 502L970 538','#d33469',62)+p('883 556L880 596',gold,10))+
 e(640,632,178,18,'#aa405b')+at(588,619,.84,glass)+at(705,619,.84,glass)+leaf(34,780,1.3)+leaf(1242,786,1.45)
}

// A shot can span lines. Only the scene clock, never a sentence start, drives a dolly.
const hold=(image,x,y,k)=>zoom(image,x,y,k)
const focus=(image,x,y,a,b,amount=.032)=>zoom(image,x,y,1+amount*phase(a,b))
const faceOf=(w,m)=>portrait(w,m)
const atNine=(w,m)=>portrait(w,m,bg('#944380')+o(w?887:331,290,440,'#ffb65d')+lamp(w?415:890))
const panSpot=(washed=false)=>{
 const location=at(620,553,1.25,washed?
 e(0,51,159,12,'#523381')+r(91,0,159,21,ink,9)+r(-108,-45,216,93,'#85d4f0',39)+r(-86,-23,42,67,'#b2f7ff',18)+r(-115,33,230,13,cream,5)+spark(-82,-61,1+.2*wobble,cream):
 pot(0,0,1))
 return morning+at(144,231,1,analog(7,12))+flip(981,311+3*wobble,1.13,person(true,washed?'soft':'tired'))+
 top+herArm(864,571)+location+at(238,537,.97,bag)
}
const sinkMorning=()=>{
 const h=30*sin(t*3)
 return morning+flip(915,320+4*wobble,1.14,person(true,'down'))+top+
 e(688,612,270,60,ink)+e(688,612,246,43,sea)+p('456 565V363Q456 258 550 258Q640 258 640 346','#97d1fa',29)+
 rep(5,i=>p((629+i*5)+' 340l'+(4*sin(t*9+i))+' 160','#b2ffffbc',5))+
 g('rotate('+(h*.5)+' 675 547)',pot(675,547,1.16))+herArm(853,523-h)+
 rep(15,i=>o(640+64*sin(i*41),491-(t*94+i*37)%81,4+i%4,'#e6ffffba'))
}
const clockRoom=(time)=>kitchen+at(435,248,1.11,analog(8,time))+
 flip(965,304+2*wobble,1.1,person(true,'tired'))+top+jar(1104,623)+plates+herArm(870,565)
const hesitation=()=>{
 const reach=beat(.05,.39)-.44*beat(.49,.85)
 return pair('down','plain',kitchen,plates+herArm(874,566)+jar(1173,613)+at(460,615,1,glass)+
 manArm(377+163*reach,560-48*reach,.18),false)
}
const memory=()=>{
 const a=phase('v_10','f_07')
 return morning+at(336,302,1.13,person(false,'down'))+top+at(760,514,1.29,bag)+
 at(1081,297,1.05,analog(7,42))+at(475,488+54*a,.92,milk)+manArm(446,523+32*a)
}
const unfinished=w=>portrait(w,w?'hurt':'defend')
const together=(m,w)=>two(m,w)
const plain=()=>two('plain','tired')
const aside=()=>two('defend','hurt')
const pressure=()=>{const pulse=Math.max(0,sin(t*8))**4
 return portrait(false,'defend')+at(293,584,1+.09*pulse,rep(2,j=>ring(0,0,60+j*20+pulse*13,60+j*20+pulse*13,'#ffd59188',4))+p('0 58C-135 -24 -32 -93 0 -34C38 -93 130 -24 0 58',pink))}
const quiet=()=>pair('regret','hurt',kitchen,at(462,615,1,glass)+at(763,592,1,cup)+rep(9,j=>e(676-j*9,591+j%3*10,6,3,cream)))
const pauseRoom=()=>pair('soft','nod',morning,pot(628,584,.78,true))+r(339,519,602,115,ink,53)+glyph(PAUSE,640,574,478,cream)
const stillLife=()=>hold(two('down','tired'),640,587,1.28)
const returnTime=()=>chat('listen','tired')
const outside=()=>veranda()
const finalMorning=()=>morning+at(264,332+2*wobble,.89,person(false,'down'))+flip(942,302,1.1,person(true,'soft'))+top+at(319,523,1.08,bag)+manArm(328,535)+herArm(880,577)+
 at(631,559,1,r(91,0,159,21,ink,9)+r(-108,-45,216,93,'#85d4f0',39)+r(-115,33,230,13,cream,5))
const dinner=(m,w)=>pair(m,w,kitchen,pot(624,583,.87))
const nightGlass=drop
// Keep the station and eyelines stable while the remembered replies intrude.
const dissonance=()=>{
 const a=phase('v_15','v_16')
 const left=at(0,0,1,portrait(false,'defend'))
 const potMemory=bubble(925,272,.78,at(-19,0,.58,pot(0,0)))
 const bagMemory=bubble(925,272,.78,bag)
 return left+alpha(.94,rep(3,i=>o(677+i*43,226+i*16,7+i*3,cream)))+
 alpha(1-ease((a-.36)/.22),potMemory)+alpha(ease((a-.36)/.22),bagMemory)
}
const dialogue=()=>hold(plain(),900,352,1.1)
const herClose=()=>portrait(true,'hurt')
const hisClose=()=>portrait(false,'defend')

const reveal=()=>focus(chat('listen','hurt'),882,333,'r_18','r_19',.035)
const openHand=()=>id==='r_03'?sink(1-beat(.04,.32)+beat(.63,.93)):sink(0)

const echo=herClose
const helpline=()=>quiet()+r(354,502,572,158,ink,40)+'<text x="640" y="548" fill="'+mint+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" letter-spacing="4">TELE-MANAS</text><text x="640" y="633" fill="'+cream+'" font-family="Arial,sans-serif" font-size="84" font-weight="900" text-anchor="middle">14416</text>'
const shots={
 k_01:()=>clockRoom(30),k_02:()=>clockRoom(30),k_03:measure,k_04:()=>hold(kitchen+top+plates+jar(1114,630),645,578,1.35),
 k_05:nightGlass,k_06:dialogue,k_08:()=>two('nod','tired'),
 v_01:plain,v_03:hesitation,k_11:hisClose,
 v_04:herClose,v_05:()=>dinner('soft','listen'),v_06:()=>dinner('soft','down'),
 t_11:()=>panSpot(),v_07:sinkMorning,
 t_12:()=>hold(panSpot(),612,520,1.27),t_13:aside,t_14:hisClose,
 v_09:()=>hold(panSpot(),612,520,1.27),v_10:memory,f_07:memory,
 v_11:()=>unfinished(true),
 f_08:()=>unfinished(false),v_13:aside,v_14:aside,
 f_01:()=>hold(two('defend','hurt'),375,548,1.42),f_02:()=>sink(1-beat(.07,.52)),
 f_03:pressure,f_09:overload,f_10:()=>portrait(false,'notice'),
 b_01:stillLife,b_02:()=>two('nod','plain'),b_03:aside,b_04:aside,
 b_09:herClose,b_10:()=>panSpot(),v_15:dissonance,v_16:dissonance,
 v_17:()=>two('defend','listen'),v_18:()=>portrait(false,'angry'),
 v_27:()=>two('angry','surprise'),b_16:()=>portrait(false,'regret'),
 b_17:quiet,b_18:quiet,v_19:stillLife,v_20:()=>two('regret','waiting'),h_10b:echo,
 r_01:nightGlass,r_02:dialogue,r_03:openHand,
 r_06:pauseRoom,
 r_07:()=>portrait(false,'release'),v_21:()=>two('down','listen'),v_22:()=>portrait(true,'listen'),
 r_09:()=>two('plain','listen'),r_10:()=>clockRoom(31),
 r_11:()=>two('listen','plain'),r_12:()=>progress<.48?two('down','nod'):outside(),
 r_13:outside,r_14:outside,r_16:returnTime,r_17:()=>chat('sorry','listen'),
 v_23:()=>atNine(true,'waiting'),v_24:()=>chat('listen','tired'),
 r_18:reveal,r_19:reveal,r_20:()=>chat('nod','hurt'),r_21:()=>wash(),
 r_22:()=>wash(true),r_23:()=>wash(true),v_25:()=>panSpot(true),v_26:finalMorning,
 e_01:quiet,e_02:()=>portrait(false,'sorry'),e_03:()=>pair('listen','hurt',kitchen,at(462,615,1,glass)+at(763,592,1,cup)),
 e_04:herClose,e_05:quiet,e_06:helpline,e_07:finalMorning,e_08:finalMorning
}
// Short editorial markers follow the cut rather than restarting on every sentence.
const markers=[
 ['k_01','അന്ന് രാത്രി',430],
 ['v_05','തലേന്ന് രാത്രി',460],
 ['t_11','പിറ്റേന്ന് രാവിലെ',510],
 ['t_12','“ഇന്നെങ്കിലും”',490],
 ['f_10','ഇമോഷണൽ ഫ്ലഡിങ്',650],
 ['r_01','ഒന്നുകൂടി നോക്കാം',610],
 ['r_03','കൈ മുറുകുമ്പോൾ',560],
 ['r_09','എപ്പോ തിരിച്ചു വരും?',670],
 ['r_16','രാത്രി ഒമ്പത് മണി',610],
 ['e_01','പറഞ്ഞുപോയെങ്കിലോ?',730]
]
function ribbon(){
 for(const [key,label,width] of markers){
  const q=cues[key]
  if(!q)continue
  const a=t-q.start,b=Math.min(4.15,q.end-q.start+.48)-a
  if(a<0||b<=0)continue
  const k=ease(Math.min(a/.29,b/.33)),base=key.startsWith('r_')?mint:gold
  const badge=r(0,0,13,92,base,6)
  const y=['r_01','r_03','t_12','t_11'].includes(key)?42:565
  const size=typeof bannerWidth==='function'?bannerWidth(label,width):width
  return alpha(k,at(53,y+13*(1-k),1,r(4,6,size,92,'#140d3255',17)+r(0,0,size,92,ink,17)+badge+
   '<text x="37" y="61" font-family="KnitterML,Noto Sans Malayalam,sans-serif" font-size="42" font-weight="900" fill="#fff4d5">'+label+'</text>'))
 }
 return ''
}
const picture=shots[id]()+ribbon()
const fade=id==='e_08'?alpha(ease((t-c.end)/1.85),bg(ink)):''
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><defs>'+grad('warm','#ef7356','#ffcd67')+grad('sky','#302281','#fc8293')+grad('rose','#ff4c77','#bc2166')+grad('shirt','#44e0c8','#0980af')+grad('deep','#25134c','#431982')+'</defs>'+picture+fade+'</svg>'
}
