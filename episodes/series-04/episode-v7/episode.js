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

 const one=(...keys)=>keys.includes(id)
 const between=(first,last)=>index>=keys.indexOf(first)&&index<=keys.indexOf(last)
 const speaks=w=>w?one('k_06','v_04','v_11','h_10b','r_02','r_18','r_19','r_22'):
 one('k_08','k_11','f_07','t_14','v_18','r_07','r_09','r_17','r_23','e_02','e_03','x07','x11','x14','x18','x20','x26')
 const wave=sin(pi*u),wobble=sin(t*2.3)
 const lastNight=one('k_01','t_10','v_06'),morning=one('t_11','v_07')
 const nextDay=between('v_25','e_08'),follow=id==='x02',guide=between('x03','x26')
 const stage=between('r_04','x10')?1:between('r_05','x11')?2:between('r_08','x16')?3:between('r_15','x23')?4:0
 const day=morning||nextDay,wet=!lastNight&&!day
 const washing=id==='v_07'||follow,cleaning=between('r_21','x02')
 const pan=lastNight||morning&&!washing?'dirty':washing?'washing':'drained'
 const outside=one('r_13','r_14')||id==='r_12'&&progress>.48
 const nine=between('r_16','x02'),later=between('v_19','r_12')
 const seated=(guide&&!between('x03','x08'))||one('e_05')||outside||between('v_20','r_12')||between('r_16','r_20')
 const hour=day?7:lastNight?10:nine?9:8,min=day?(washing?12:10):lastNight||nine?0:later?40:outside?45:30
 const arrival=id==='k_05',early=between('k_02','k_04')
 const empty=id==='v_19',soloHer=early||morning||one('v_25','v_26','v_22')
 const soloHim=outside||follow||one('f_03','f_04')
 const stress=between('t_13','v_27')&&!day
 const man=id==='x16'&&progress>.11&&progress<.83?'breathe':id==='e_04'&&t>c.end||id==='x05'?'defend':one('x24','x25','x26')?'sorry':one('v_18','v_27')?'angry':one('t_10','k_08','b_02','r_23','e_08')?'soft':
 one('r_14')?'breathe':one('r_07')?'release':one('k_11','r_13')||stress?'defend':
 one('r_17','e_02','e_03')?'sorry':later||between('b_16','b_18')||one('r_03','r_20','v_03')?'regret':'listen'
 const woman=guide?(one('x12','x13','x24','x25','x26')?'hurt':one('x21','x23')?'soft':'listen'):one('v_27')&&progress<.6?'surprise':later||stress||between('b_16','b_18')||one('r_18','r_19','r_20')?'hurt':
 one('e_05','e_06','x24','x25','x26')?'hurt':nextDay&&id!=='v_25'||one('v_06','r_06')?'soft':morning||one('k_06','v_04','r_02','v_22')?'tired':'listen'
 const drop=arrival||follow||one('x01','x23','x25','r_21')?1:one('v_03','r_03','b_16','r_20','v_20')?beat(.12,.6):
 one('r_07','r_17','e_02','r_22')?1-beat(.08,.51):one('r_14','v_19','b_18','e_04','h_10b')?.88:one('k_08','r_12','b_02')?wave*.7:.05
 const herDrop=morning||early||id==='r_21'||id==='v_25'?1:one('k_06','r_02','v_26','h_10b','r_18','e_08')?1-beat(.07,.49):
 one('r_12','v_04','v_06','r_20','e_04','v_27')?beat(.22,.85):one('v_20','v_23','v_24','b_16','b_17','b_18','e_01','e_02','e_03','e_05','e_06','e_07')?.93:.06
 const flinch=one('v_27','v_18')?wave:0
const layer=(name,s)=>'<g id="'+name+'">'+s+'</g>'
const alpha=(a,s)=>'<g opacity="'+a+'">'+s+'</g>'
const ink='#23184e',hair='#291750',gold='#ffca55',mint='#54edcf',pink='#ff5876',skin='#ff985e',sh='#d45357',cream='#fff1b0'
const rep=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('\n'),g=(t,s)=>'<g transform="'+t+'">'+s+'</g>',at=(x,y,k,s)=>g('translate('+x+' '+y+') scale('+k+')',s),
r=(x,y,w,h,c,a=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+a+'" fill="'+c+'"/>',
e=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>',o=(x,y,a,c)=>e(x,y,a,a,c),
p=(d,c,w=0)=>'<path d="M'+d+'" '+(w?'fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"':'fill="'+c+'"')+'/>',
grad=(id,a,b)=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'
const palm=(x,y,k,c)=>at(x,y,k,p('0 0 Q-50 100 -23 370h21Q-40 130 0 0',c)+rep(7,j=>g('rotate('+(j*40-118)+')',p('0 0 Q42 -92 143 -49 Q109 -52 87 -37 L84 -46 79 -35 63 -30 61 -41 54 -25 Q29 -20 0 0',c))))
const face=(woman,mode)=>{

return (woman? r(-124,-105,183,232,hair,90)+o(-109,-25,59,hair)+o(-109,-27,40,'#432071')+r(-107,-3,60,12,gold,6):'')+
r(-93,-96,190,201,skin,86)+p('75 -5Q135 28 87 32H68',skin)+
p('-87 -30 Q-34 -36 -29 13 Q-20 94 69 83 Q42 117 -21 109 Q-102 94 -87 -30',sh)+
(woman?p('-92 22 Q-141 -62 -72 -108 Q26 -171 97 -62 Q32 -62 5 -92 Q-4 -38 -55 -23 L-69 15',hair)+o(67,-36,5,'#ad254c'):
p('-89 46Q-140 -19 -92 -91Q-56 -138 -6 -123C42 -152 69 -113 116 -123Q125 -56 57 -61L-27 -68Q-28 -22 -58 -20L-57 27',hair)+p('-62 12Q-8 74 49 44L96 51Q99 116 46 118H8Q-61 113 -62 12',hair)+p('-76 -78Q-43 -124 32 -106Q-17 -102 -31 -82Z','#53308a'))+
o(-66,19,26,skin)+p('-75 20q9 -16 18 0',sh,7)+(woman?o(-68,44,10,gold)+o(-68,56,6,cream):'')+
e(9,32,20,9,'#ff7258')+
acting(woman,mode)
}


const acting=(w,m)=>{
 const sad=['hurt','tired','regret','sorry','listen'].includes(m)
 const gaze=guide?look(w):w?herDrop:drop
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
 const tear=w?(id==='v_27'?beat(.48,.95):one('h_10b','v_20','b_16','b_17','b_18','r_19','e_04')?.87:0):0
 return eyes+brow+mouth+alpha(tear,e(32-gaze*6,23+gaze*5,6,3,'#ffedd9')+o(29,28+u*39,3,'#b1ecff'))
}


// Use the same joints throughout the lesson. Each cue has one lead gesture.
function look(w){
 if(w){
  if(one('x04','x11','x18','x26'))return 1-beat(.26,.62)
  if(one('x12','x24','x25'))return beat(.17,.84)
  if(one('x13','x23'))return .9
  return 0
 }
 if(one('x04','x08','x15','x22','x24'))return beat(.16,.72)
 if(one('x05','x07','x10','x14','x18','x26'))return 1-beat(.14,.55)
 if(one('x16','x23','x25'))return .85
 return 0
}
function nod(w){
 const yes=w?one('x07','x14','x21'):one('x17','x19','x21','x26')
 return yes?9*(beat(.41,.60)-beat(.62,.86)):0
}
function gesture(w){
 const lift=w?one('x04','x12','x21'):one('x05','x07','x11','x14','x18','x20','x26')
 const amount=lift?beat(.08,.39)-beat(.67,.98):0
 const pause=!w&&id==='x11'
 const angle=-(pause?57:one('x05','x26')?49:30)*amount
 const length=158,spread=amount*(pause?1:.63)
 const fingers=rep(4,i=>{
   const y=-13+i*9,dx=[34,41,37,28][i]
   return g('rotate('+((i-1.5)*8*spread)+' 8 '+y+')',p('6 '+y+'h'+(17+spread*(dx-17)),skin,10))
 })
 const palm=at(length,0,1,g('rotate('+(-21*spread)+')',fingers+
   r(-29,-20,49,41,skin,17)+p('-13 -10Q-11 '+(-17-11*spread)+' '+(6+10*spread)+' '+(-15-19*spread),skin,12)+
   p('11 2h9M10 11h8',sh,2.4)))
 return at(-113,284,1,g('rotate('+(angle+(w?9:15))+')',
   p('0 0Q37 3 138 0',skin,37)+(w?r(102,-21,9,42,gold,4):'')+palm))
}
const body=(w,m)=>{
 const cloth=w?'url(#rose)':'url(#shirt)',shade=w?'#b72a62':'#0c7f99'
 const reach=!w&&one('k_11','t_14','t_10','v_18','v_27','f_07')
 return p('69 133Q110 133 118 186L132 300L83 309L60 205Z',shade)+
 (!w&&(arrival||cleaning)?'':p('108 288L116 370',sh,37))+
 p('-30 90L-86 119Q-108 129 -104 184L-84 292L-97 389H103L90 290Q119 217 94 153Q90 122 62 114L16 93Z',cloth)+
 p('-30 36V91L-53 105Q-11 177 44 107L16 90V35Z',skin)+
 p('-30 42V89L16 70V42Z',sh)+
 (w?p('-87 119L-51 101Q6 192 100 235L93 292L-91 173Z','#fc885b')+
 p('-57 109Q9 202 99 245M-79 142Q0 240 91 280',gold,7)+
 p('-87 170Q-35 247 97 300L100 380H-85Z','#d83166')+
 p('-63 219Q-11 282 89 322','#f24c69',6):
 p('-31 87L-55 104L-19 157L3 128L32 152L26 98L16 88L3 126Z','#87efcf')+
 p('3 132L9 365','#087e91',3)+rep(4,i=>o(5+i,165+i*53,4,'#adffdd'))+
 p('35 193H80V237L58 246L35 237Z','#1097a5')+p('36 195H79','#86e9cd',4))+
 at(0,0,w?.59:.61,g('rotate('+(guide?look(w)*12+nod(w)+(speaks(w)?lip*2:0):w?herDrop*11-6*flinch:drop*13+(m==='angry'?5:0))+' 0 110'+')',face(w,m)))+
 p('-100 188L-113 284',skin,42)+
 p('-67 118Q-116 112 -124 166L-135 225L-70 234L-56 159Q-55 132 -67 118',cloth)+
 p('-132 219L-71 227',w?gold:shade,9)+
 (seated?p('-91 352Q-80 331 34 336L144 355Q181 360 181 409L181 622H81L65 453H-27Q-120 448 -91 352Z',w?'#cc356b':'#273065')+
 (w?p('-74 367Q22 400 137 391L144 574',gold,7):p('-74 390L87 409L112 548','#394378',7)):'')+
 (guide?gesture(w):g('rotate('+(reach?4-16*wave:seated&&speaks(w)?-14*wave:0)+' -113 284)',reach?p('-112 282Q-103 318 -49 290L77 230',skin,39)+
 p('62 219Q76 195 87 190Q98 185 91 209L129 191Q146 187 141 206Q114 244 76 248Z',skin)+p('109 218L137 201',sh,3):
 (w&&(washing||id==='k_03'||id==='r_21') )?'':at(0,w?-16:0,1,p('-113 282Q-111 312 -77 319L23 328',skin,39)+
 (w?p('-20 311L-27 350',gold,9):'')+r(8,310,69,38,skin,17)+p('60 324h15M60 334h13',sh,3))))
}


 const sit=id==='r_16'?beat(.02,.72):1
 const enter=arrival?beat(.01,.51):1
 const mx=seated?(outside?560:418-36*(1-sit)):arrival?599-283*(1-enter):cleaning?586:316
 const my=(seated?214-104*(1-sit):201)+(id==='r_14'?-11*wave:1.8*sin(t*2.1))
 const wx=seated?861:1000+9*flinch,wy=219+1.7*sin(t*2.1+2)
 const manu=empty||soloHer?'':layer('manu',at(mx,my,1,g('rotate('+(seated?12*(1-sit)+3*drop:man==='angry'?4:2*drop)+' 0 340)',body(false,man))))
 const meera=empty||soloHim?'':layer('meera',g('translate('+wx+' '+wy+') scale(-1 1)',body(true,woman)))
const ring=(x,y,a,b,c,w)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const spark=(x,y,k,c)=>at(x,y,k,p('0 -20Q2 -2 15 0Q2 2 0 20Q-2 2 -15 0Q-2 -2 0 -20',c))
const analog=(hour,min)=>o(0,0,91,ink)+o(0,0,80,cream)+rep(12,j=>g('rotate('+j*30+')',r(-3,-72,6,12,sh,3)))+
g('rotate('+(hour*30+min/2)+')',p('0 0V-40',ink,11))+g('rotate('+(min*6)+')',p('0 0V-58',ink,7))+g('rotate('+(t*4.8)+')',p('0 9V-65',pink,3))+o(0,0,8,pink)

const steel='url(#steel)',dark='#293467',light='#ecfbff',sea='#1e7caa',aqua='#a8f5ee'
const defs=grad('sky',day?'#42bfeb':wet?'#242669':'#462785',day?'#fff298':wet?'#5989cb':'#bb7cbc')+
grad('wall',day?'#ffd396':wet?'#61548e':'#a5607f',day?'#fff4cb':wet?'#9681cc':'#f8a16c')+
grad('work',day?'#629bc0':'#514393',day?'#a0dcdd':'#9579c8')+grad('shirt','#44e0c8','#0980af')+grad('rose','#ff4c77','#bc2166')+
'<linearGradient id="steel">'+['#375896','#8bbdeb','#dcfaff','#92c9de','#6699d4','#abf2ff','#4378b2'].map((c,j)=>'<stop offset="'+j/6+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'+

'<clipPath id="outside"><rect x="452" y="76" width="376" height="303" rx="12"/></clipPath>'
const sky=r(450,70,390,320,'url(#sky)')+
(day?o(715,170,75,'#fffbd552')+o(715,170,47,'#fffad5'):
 wet?rep(24,j=>p((462+j*113%370)+' '+(55+(j*47+t*160)%335)+'l-12 29','#bce3ff88',3)):
 rep(9,j=>o(475+j*131%333,98+j*71%149,2,cream))+o(715,164,37,cream)+o(729,152,31,'#6a4296'))+
 p('450 302Q553 219 691 293T846 260V390H450Z',day?'#76bfac':'#504787')+
 p('450 332Q551 354 700 302T840 320V390H450Z',day?'#389e98':'#333869')+
 palm(535,240,.57,day?'#207e80':'#27245b')
const back=layer('set',r(0,0,1280,570,'url(#wall)')+r(438,62,404,330,ink,21)+
 '<g clip-path="url(#outside)">'+sky+'</g>'+r(422,375,436,19,ink,7)+at(1163,111,.67,analog(hour,min)))
const counter=layer('counter',r(0,553,1280,125,'url(#work)')+r(0,553,1280,6,'#bae6ef')+r(0,675,1280,45,'#382e62'))
const cooker=layer('stove',r(-30,554,235,39,ink,10)+e(96,554,79,10,dark)+e(96,554,54,6,ink)+r(14,570,183,6,'#6272ac',3))
const tumbler=(x,y,color)=>at(x,y,1,
 e(1,4,40,9,'#25194d60')+p('-37 -100L-27 0Q0 14 27 0L37 -100Z','#a2e8ff9c')+
 p('-33 -72L-24 -10Q0 1 24 -10L33 -72Z','#3186bb80')+
 e(0,-72,32,6,'#aeebf6')+e(0,-100,36,9,'#465398')+ring(0,-100,36,9,'#dafaff',4)+
 rep(2,j=>p('-32 '+(-55+j*13)+'q31 10 64 0',color,j?4:8))+
 p('-23 -86L-16 -15',light,5)+p('26 -84L22 -64',light,3)+p('-25 0Q0 9 25 0','#c5faff',5))
const glasses=layer('two-striped-glasses',r(228,595,203,55,ink,19)+r(232,594,195,48,'#288eab',17)+rep(4,j=>p('248 '+(603+j*9)+'h164','#6ec3cc',2))+tumbler(285,624,gold)+tumbler(374,624,mint))
const basin=layer('sink',e(856,570,151,39,steel)+e(856,569,136,30,'#232958')+e(851,578,115,17,'#366393')+ring(854,567,142,34,'#cef5ff',4)+
p('733 532V390C733 298 834 308 834 383',ink,26)+p('733 532V390C733 298 834 308 834 383','#74aada',19)+
p('728 529V391C728 338 769 311 805 339','#d5ffff',5)+r(813,376,42,25,steel,6)+r(711,513,45,24,steel,5)+r(694,486,56,12,light,6))
const saucepan=layer('tea-pan',pan==='drained'?
 at(562,584,1,e(0,25,119,16,'#20225055')+r(71,-5,110,17,ink,8)+r(-99,-49,198,79,steel,30)+e(0,-42,84,12,'#cdeafb')+r(-106,19,212,13,light,6)+r(-73,-18,11,24,light,5)+spark(45,-61,.83,cream)):
 at(washing?823:552,washing?521:569,washing?.83:1,g(washing?'rotate(11)':'rotate(0)',
 (!washing?e(0,40,113,17,'#24204e60'):'')+
 p('-102 -40H102V15Q99 48 69 48H-69Q-102 48 -102 15Z',steel)+
 r(84,-35,65,21,'#6694c6',7)+r(121,-38,92,26,ink,11)+r(139,-33,59,5,'#67549d',2)+o(198,-25,5,'#8daacf')+
 o(90,-20,5,light)+o(90,-4,5,light)+p('-98 13Q0 35 98 13','#4475ae',4)+p('-71 -18V6',light,6)+
 e(0,-40,106,22,light)+e(0,-39,98,17,'#35538e')+e(0,-35,91,12,washing?'#5acdeb':'#974331')+
 (washing?rep(16,j=>o(-62+j*13%131,-38-j*23%14,3+j%7,light)):
 p('-73 -38Q-11 -23 59 -36','#efa750',4)+rep(6,j=>e(-40+j*13,-34+j%2*3,4,2,'#522638'))))))
const dishPile=layer('plates-since-morning',at(111,659,.68,e(0,3,160,13,'#2417476e')+rep(4,j=>at(-5*j,-15*j,1,p('-131 -22Q-109 0 -74 3H74Q115 -3 131 -22','#91b5df')+e(0,-21,132,14,'#e8f7ff')+ring(0,-21,115,10,sea,3)))+e(0,-67,68,8,'#d99749')+p('-29 -67L112 -92',steel,10)+e(-38,-65,30,9,steel)))
const newCup=layer('manu-tumbler',at(867,596,1,e(0,0,36,8,ink)+p('-33 -83L-24 0Q0 10 24 0L33 -83Z',steel)+e(0,-83,34,8,light)+e(0,-83,30,5,dark)+p('-20 -69L-15 -15',light,5)))
const water=layer('water',rep(5,j=>p((823+5*j)+' 430l'+(j-2)+' 64','#c4ffffd6',4))+rep(25,j=>o(833+sin(j*41)*74,492-(j*43%65),2+j%4,'#d9ffffcf')))
const washingHand=layer('handle-grip',p('1113 497Q1117 531 985 528',skin,38)+p('1040 509l2 38',gold,8)+r(954,506,57,40,skin,15)+p('970 525v17M985 525v15',sh,3))

const sofa=r(0,0,1280,720,'url(#wall)')+at(0,-60,1,alpha(.8,back))+
 r(82,333,1116,351,'#312254',88)+r(105,350,1070,288,'#49417b',73)+
 r(110,564,1060,144,'#615296',48)+r(35,490,150,260,ink,46)+r(1095,490,150,260,ink,46)
const room=sofa+manu+meera

// Counter actions share the same anchors on the original pass and the replay.
const hand=(x,y)=>at(x,y,1,r(-29,-18,58,36,skin,16)+p('5 -6h20M5 5h20',sh,3))
const arm=(x,y,x2,y2)=>p(x+' '+y+' Q'+x+' '+(y+47)+' '+x2+' '+y2,skin,36)+hand(x2,y2)
const setDown=beat(.26,.69),cx=mx+67+201*setDown,cy=467+129*setDown
const cupAction=arrival?at(cx-867,cy-596,1,newCup)+arm(mx+102,my+277,cx-16-70*beat(.7,.94),cy-42-53*beat(.7,.94)):''
const lid=id==='r_21'?1-beat(.12,.83):cleaning?0:1
const rice=at(1173,620,.85,r(-84,-114,168,116,'#dc784d',24)+r(-84,-92,168,65,'#ffbd54',9)+
 e(0,-111,84,12,cream)+at(-145*lid,143*lid-154*sin(pi*lid),1,r(-90,-128,180,23,ink,10)+r(-25,-143,50,19,ink,8)))
const scoop=id==='k_03'?at(1111,490-52*wave,1,r(-45,-14,90,58,steel,14)+e(0,-14,45,10,cream)+
 rep(16,i=>e(-32+i*4,-20+sin(i*2)*4,4,2,'#ffdc8e')))+arm(1113,502,1084,514-52*wave):''
const closing=id==='r_21'?arm(1113,502,1173-123*lid,505+122*lid-131*sin(pi*lid)):''
const dishes=follow?arm(mx+102,my+280,697,524)+water:cleaning?at(845,548,1,g('rotate('+(-12+7*sin(t*4))+')',e(0,0,94,43,light)+e(0,0,78,33,sea)+e(0,0,67,26,'#9cdcea')))+
 arm(mx+108,my+283,791+14*sin(t*4),543)+
 ((id==='r_21'||follow)?p('834 430V536','#c6faff',10)+rep(12,j=>o(803+j*6,522-((t*81+j*13)%32),4,'#fafeff')):''):''
const phone=at(540,582,1,g('rotate(-8)',r(-78,-45,156,78,ink,17)+r(-69,-37,138,62,'#1e6881',11)+
 '<text y="8" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="35" fill="'+cream+'">9:00</text>'))
const kitchen=back+manu+meera+counter+cooker+glasses+at(0,29,1,basin)+(follow?g('translate(1646 0) scale(-1 1)',saucepan):saucepan)+
 (washing&&!follow?water+washingHand:'')+(lastNight||nextDay?'':cleaning?at(33,307,.48,dishPile):dishPile)+
 (arrival?cupAction:wet&&!early&&!cleaning?newCup:'')+
 (wet&&!empty&&!follow?rice+scoop+closing:'')+dishes+(id==='r_23'?phone:'')
const crop=(scene,scale,x,y)=>at(-x,-y,scale,scene)
const bg=color=>r(0,0,1280,720,color)
const porch=bg('url(#sky)')+palm(180,260,1,'#282654')+
 rep(48,i=>p((i*109%1310)+' '+((i*67+t*269)%570)+'l-12 38','#d0f4ff60',3))+
 r(0,472,1280,248,'#393572')+r(0,394,1280,23,ink)+rep(10,i=>r(40+i*134,412,14,83,ink))+
 r(264,552,729,168,'#201950',26)+manu
const sink=(release=0)=>{
const fist=(id==='r_03'?bg('#49417b')+r(0,445,1280,275,'#615296',47)+r(126,280,854,560,'#273065',120):bg('#378ac0')+r(44,35,1192,650,'#87e5fc',97)+r(66,57,1148,606,sea,82)+r(92,86,1096,565,'#247eb1',67)+
rep(9,j=>o(195+j*171%900,125+j*97%450,4+j%9,'#f2ffff88'))+
o(746,333,112,'#1d528a66')+o(736,317,108,cream)+o(736,317,98,'#62d9ee')+o(736,317,79,'#367aba')+o(736,317,61,'#235696')+p('658 316q0 -45 51 -69','white',10))+
g('rotate('+(-16+11*release)+' 410 393)',r(-120,303,520,200,sh,87)+r(-120,303,520,163,skin,81)+r(-117,262,369,260,'url(#shirt)',54)+r(201,263,31,255,mint,15)+r(300,239,267,276,sh,83)+r(300,233,232,244,skin,83)+
rep(4,j=>r(436-j*j*4,240+65*j,133+66*release,74,sh,34)+r(436-j*j*4,239+65*j,133+66*release,62,skin,31)+r(520+66*release-j*j*4,252+65*j,26,10,'#ffc080',5))+
g('rotate(25 364 276)',r(321,223,202,90,sh,43)+r(316,215,202,83,'#ffad69',41)+r(452,231,49,38,'#ffcd92',15)))+
alpha(1-release,rep(3,j=>g('rotate('+(j*29-39)+' 428 316)',p('424 151L416 105L440 116L451 65L456 135L436 130L437 159',gold))))
return fist}

const pulse=Math.max(0,sin(t*8))**5
const stressView=bg('#40275e')+rep(4,j=>o(384,342,520-j*86+pulse*12,['#693376','#9c3969','#c74265','#fa7156'][j]))+
 at(379,216,1.55,body(false,man))+
 (id==='f_03'?at(857,360,1.45+pulse*.22,p('0 58C-135 -24 -32 -93 0 -34C38 -93 130 -24 0 58',pink)):
 rep(24,j=>r(723+j*18,344-(12+58*Math.abs(sin(j*.5+t*4))),9,24+116*Math.abs(sin(j*.5+t*4)),j<10?gold:mint,5)))
const support=r(348,486,584,170,ink,35)+'<text x="640" y="538" fill="'+mint+'" font-family="Arial" text-anchor="middle" font-size="26" letter-spacing="4">TELE-MANAS</text><text x="640" y="630" fill="'+cream+'" text-anchor="middle" font-family="Arial" font-size="86" font-weight="900">14416</text>'
// Locked shots. Let the dialogue play after the short step label has faded.
function lesson(){
 const textAt=(x,y,s,size=36,color=cream)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-family="KnitterML,sans-serif" font-weight="900" fill="'+color+'">'+s+'</text>'
 const labels={x03:'നമ്മുടെ വീട്ടിലായാലോ?',x04:'മീര ചോദിച്ചത്',x05:'മനു കേട്ടത്',r_04:'സൂചന ശ്രദ്ധിക്കുക',r_05:'ഇടവേള ചോദിക്കുക',r_08:'സമയം പറയുക',r_15:'തിരിച്ചുവന്ന് കേൾക്കുക',x24:'പറഞ്ഞുപോയാലോ?'}
 const heading=labels[id]
 const badge=heading?alpha(1-beat(.74,1),at(640,65,1,
  r(-280,-41,560,82,ink,23)+(stage?o(-233,0,26,gold)+textAt(-233,10,stage,29,ink):'')+
  textAt(stage?27:0,12,heading,34))):''
 const note=(s,k=1)=>alpha(k,at(640,619,1,r(-293,-42,586,84,ink,23)+textAt(0,13,s,36)))
 const lean=one('x18','x19','x20')?5*phase('x18','x19'):0
 const breath=id==='x16'?beat(.07,.42)-beat(.43,.94):0
 const rising=one('x15','x16')?breath:0
 const him=(x,y,k=1)=>at(x,y+2*wobble-12*rising,k,g('rotate('+(lean+look(false)*3)+' 0 335)',body(false,man)))
 const her=(x,y,k=1)=>g('translate('+x+' '+(y-2*wobble)+') scale(-'+k+' '+k+')',body(true,woman))
 const living=bg('url(#wall)')+r(80,321,1120,388,'#373467',94)+r(104,340,1072,305,'#514783',70)+
 r(112,560,1056,160,'#7064a0',42)+r(36,463,153,290,ink,48)+r(1091,463,153,290,ink,48)
 const together=()=>living+him(406,207,1.03)+her(874,223)
 // Her request, his interpretation, then the look back to her.
 if(between('x03','x08')){
  const d=one('x04','x05')?crop(kitchen,1.18,115,68):kitchen
  return d+badge+(id==='x04'?note('പാത്രം കഴുകാമോ?',beat(.1,.3)-beat(.66,.86)):
   id==='x05'?note('നീ ഒന്നും ചെയ്യാറില്ല.',beat(.01,.16)-beat(.84,1)):'')
 }
 if(id==='r_04'){
  const relax=beat(.44,.93)
  return bg('url(#wall)')+r(0,490,1280,230,'#504681')+
    at(357,224,1.12,body(false,'regret'))+
    '<defs><clipPath id="wrist"><circle cx="856" cy="357" r="185"/></clipPath></defs>'+
    o(856,357,193,cream)+o(856,357,185,'#42457c')+'<g clip-path="url(#wrist)">'+
    at(824,377,1.26,g('rotate(-12)',r(-232,-39,208,82,'#199ba5',27)+r(-76,-39,141,78,skin,31)+
      rep(4,i=>g('rotate('+((i-1.5)*10*relax)+' 42 '+(i*21-31)+')',
       r(27,i*21-41,57+[48,67,56,35][i]*relax,23,sh,11)+r(27,i*21-42,57+[48,67,56,35][i]*relax,19,skin,10)))+
      g('rotate('+(-42*relax)+')',r(-19,-49,97,32,skin,15)+r(45,-45,21,12,'#ffd28b',6))))+'</g>'+badge
 }
 if(one('x09','x10')){
  const q=id==='x09'?beat(.19,.73):1-beat(.05,.41)
  return together()+alpha(q,at(552,177,1,o(-23,50,7,ink)+o(-4,32,10,ink)+r(0,-37,162,75,ink,32)+
    rep(3,i=>o(43+i*37,1,8,cream))))+(id==='x10'?note('ഞാനിപ്പോൾ കേൾക്കുന്നുണ്ടോ?',beat(.32,.51)-beat(.8,1)):'')
 }
 if(one('x12','x13'))return living+her(882,214,1.04)+
   (id==='x13'?note('ഇനി ഇത് സംസാരിക്കാമോ?',beat(.07,.27)-beat(.84,1)):'')
 if(one('x15','x16')){
  const breeze=sin((t-cues.x15.start)*.8)
  return bg('url(#sky)')+palm(223+3*breeze,244,.86,'#297f86')+
   p('0 444Q260 330 519 408T1280 375V720H0Z','#53a89a')+
   r(0,441,1280,279,'#53618b')+r(0,386,1280,19,ink)+rep(11,i=>r(30+i*129,405,11,39,ink))+
   r(285,587,710,133,ink,30)+him(559,193,1.15)
 }
 if(one('r_08','x14','r_15','r_10','r_11')){
  const mins=id==='r_11'?30*beat(.25,.8):0
  return together()+at(640,234,.97,analog(9,mins))+badge+
   (id==='r_11'?note('ഒമ്പതരയ്ക്ക് സംസാരിച്ചാലോ?',beat(.37,.62)):'')
 }
 if(one('x22','x23')){
  const tap=id==='x23'?beat(.31,.55):0
  const finger=id==='x23'?beat(.08,.39)-beat(.52,.86):0
  const screen=at(640,350,1,g('rotate(-6)',r(-169,-266,338,532,ink,42)+r(-153,-250,306,500,'#344172',33)+
    r(-44,-238,88,9,ink,4)+textAt(0,-136,'പാത്രം കഴുകാൻ',30)+textAt(0,-14,'9:00',88)+
    textAt(0,37,'PM',27,mint)+r(-73,97,146,72,tap>.5?mint:'#827eae',36)+o(-37+74*tap,133,28,'#fff7d7')+
    r(-46,224,92,6,cream,3)))
  return bg('url(#work)')+e(647,604,230,28,'#23184e38')+screen+
   at(864-150*finger,602-115*finger,1,g('rotate(32)',r(-44,-31,192,62,skin,30)+r(63,-36,175,158,skin,62)+r(194,-56,470,213,'url(#shirt)',53)))
 }
 if(one('x17','x18','x19','x20','x21'))return crop(together(),1.23,148,99)
 if(one('x25','x26'))return crop(together(),1.28,179,108)
 return together()+badge
}
function shot(){
 if(guide)return lesson()
 if(outside)return porch
 if(id==='e_05')return room
 if(id==='e_06')return bg('#342759')+at(0,-195,1,support)
 if(id==='r_03')return sink(1-beat(.07,.35)+beat(.53,.94))
 if(seated)return one('h_10b','r_18','r_19','e_02','e_03','e_04')?crop(room,1.34,214,148):room
 if(id==='f_02')return sink(0)
 if(one('f_03','f_04'))return stressView
 if(one('v_15','f_07'))return crop(kitchen,1.48,28,81)
 if(id==='k_04'||id==='v_19')return crop(kitchen,1.57,0,391)
 if(id==='v_26')return crop(kitchen,1.17,105,110)
 if(id==='f_01')return sink(1-beat(.38,.97))
 if(one('k_03','v_07','r_21','x02'))return crop(kitchen,1.23,294,120)
 if(one('v_04','v_11','b_09','v_22','v_27'))return crop(kitchen,1.5,571,91)
 if(one('v_03','k_11','t_14','f_08','v_18','b_16','r_07'))return crop(kitchen,1.5,18,91)
 if(one('k_06','k_08','t_13','v_13','b_03','b_04','v_17','b_18','r_02','r_09','r_22','r_23'))return crop(kitchen,1.18,115,74)
 return kitchen
}

// Time moves forward from the promise through the next morning.
const markers={
 k_01:'തലേന്ന് രാത്രി',t_11:'പിറ്റേന്ന് രാവിലെ',k_02:'അന്ന് രാത്രി · 8:30',
 k_12:'“ഇന്നെങ്കിലും”',f_10:'ഇമോഷണൽ ഫ്ലഡിങ്',
 v_19:'പത്ത് മിനിറ്റ് കഴിഞ്ഞ്',r_03:'കൈ വീണ്ടും മുറുകുന്നു',r_07:'ഒന്ന് നിർത്താം',
 r_16:'രാത്രി 9 മണി',x02:'അടുത്ത ദിവസം രാത്രി',v_25:'പിറ്റേന്ന് രാവിലെ',x01:'ഞാനും എത്ര കാര്യങ്ങൾ ചെയ്യുന്നുണ്ട്…'
}
const label=id==='e_04'&&t>c.end?'ഞാനും എത്ര കാര്യങ്ങൾ ചെയ്യുന്നുണ്ട്…':markers[id],size=label?(typeof bannerWidth==='function'?bannerWidth(label,600):600):0
const ribbon=label?alpha(id==='e_04'?1:1-ease((elapsed-3.6)/.46),at(id==='e_04'?640-size*.42:follow?710:27,id==='e_04'?558:23,.84,r(0,0,size,86,ink,19)+r(0,9,8,68,day?gold:mint,4)+
 '<text x="35" y="57" font-family="KnitterML,sans-serif" font-weight="900" font-size="42" fill="'+cream+'">'+label+'</text>')):''
const fade=id==='e_08'?alpha(ease((t-c.end)/1.85),bg(ink)):''
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs>'+defs+'</defs>'+shot()+ribbon+fade+'</svg>'
}
