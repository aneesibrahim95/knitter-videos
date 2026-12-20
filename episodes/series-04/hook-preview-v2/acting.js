// Hook review. Time follows decoded original speech, including pauses.
function frame(time,cues){
 const cue=n=>cues['h_'+String(n).padStart(2,'0')]
 const S=n=>cue(n).start/1.25,E=n=>cue(n).end/1.25
 const t=time/1.25,pi=Math.PI,sin=Math.sin
 const step=(a,b,x=t)=>{const v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)}
 const pulse=(s,d=.18)=>step(s,s+d*.5)-step(s+d*.5,s+d)
 const recall=t>=S(13)&&t<S(17)
 const opening=t<S(2),alone=!opening&&t<S(6),seated=!opening&&!alone&&!recall
 const answer=S(10),hit=E(1)-.46
 const flinch=pulse(hit,.53)+pulse(answer+.6,.4)
 const sit=step(S(6),E(6)-.2)
 const mLook=step(answer-.9,answer-.25)-step(E(10)+.38,E(10)+1.4)
 const drop=opening?step(hit,hit+1.9):alone?step(S(2),S(3)):recall?step(S(15),S(15)+1):1-mLook
 const herDrop=opening?step(hit+.32,hit+1.68):recall?step(S(14),S(15)):1-step(answer-1.4,answer-.25)+step(S(11)+1,S(11)+3)
 const man=opening&&t<hit+.5||recall&&t<S(15)?'angry':mLook>.5?'sorry':'regret'
 const woman=opening&&t<hit?'listen':opening&&t<hit+.5?'surprise':'hurt'
 const speech=[1,7,10].find(n=>t>=S(n)&&t<E(n))
 const speaks=w=>!!speech&&(w?speech===10:speech!==10)
 const lip=speech?cue(speech).env[Math.floor((time-cue(speech).start)*60)]||0:0
 const blink=w=>Math.min(1,[...(w?[hit+.14,S(6)+.6,answer-1.1,E(10)+1,S(12),S(15),S(17)+2]:[hit+1.2,S(2)+1,S(4),S(5)+1,E(6),E(7)+.2,E(10)+.6,S(12)+1,S(15)+1,S(17)])].reduce((v,s)=>v+pulse(s,.21),0))
 const day=false,wet=true,washing=false,pan='drained',hour=8,min=opening||recall?30:40
 const tag=t>=S(17)?'ഇപ്പോൾ':opening?'ഇന്ന് രാത്രി':recall?'പത്ത് മിനിറ്റ് മുമ്പ്':'പത്ത് മിനിറ്റ് കഴിഞ്ഞ്'
 const wobble=0,u=0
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
 const gaze=w?herDrop:drop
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
 const tear=w&&!alone&&!recall?step(hit+.8,hit+1.8)*(1-step(S(12),S(12)+1)):0
 return eyes+brow+mouth+alpha(tear,e(32-gaze*6,23+gaze*5,6,3,'#ffedd9')+o(29,28+step(answer,E(10)+1)*39,3,'#b1ecff'))
}


const body=(w,m)=>{
 const cloth=w?'url(#rose)':'url(#shirt)',shade=w?'#b72a62':'#0c7f99'
 const reach=!w&&(opening||recall)
 return p('69 133Q110 133 118 186L132 300L83 309L60 205Z',shade)+
 p('108 288L116 370',sh,37)+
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
 at(0,0,w?.59:.61,g('rotate('+(w?herDrop*11-6*flinch:drop*13+(m==='angry'?5:0))+' 0 110'+')',face(w,m)))+
 p('-100 188L-113 284',skin,42)+
 p('-67 118Q-116 112 -124 166L-135 225L-70 234L-56 159Q-55 132 -67 118',cloth)+
 p('-132 219L-71 227',w?gold:shade,9)+
 (seated?p('-91 352Q-80 331 34 336L144 355Q181 360 181 409L181 622H81L65 453H-27Q-120 448 -91 352Z',w?'#cc356b':'#273065')+
 (w?p('-74 367Q22 400 137 391L144 574',gold,7):p('-74 390L87 409L112 548','#394378',7)):'')+
 g('rotate('+(!w&&seated?-18*(step(S(7),S(7)+1)-step(E(7),answer)):reach?8-20*(recall?step(S(13),S(14)):step(0,hit))+24*drop:0)+' -113 284)',reach?p('-112 282Q-103 318 -49 290L77 230',skin,39)+
 p('62 219Q76 195 87 190Q98 185 91 209L129 191Q146 187 141 206Q114 244 76 248Z',skin)+p('109 218L137 201',sh,3):
 w&&washing?'':at(0,w?-16:0,1,p('-113 282Q-111 312 -77 319L23 328',skin,39)+
 (w?p('-20 311L-27 350',gold,9):'')+r(8,310,69,38,skin,17)+p('60 324h15M60 334h13',sh,3)))
}

const breath=w=>1.8*sin(t*2.1+(w?2:0))
const manu=layer('manu',at(seated?418-36*(1-sit):316, (seated?214-104*(1-sit):201)+breath(false),1,
 g('rotate('+ (seated?12*(1-sit)+3*drop:man==='angry'?4:2*drop)+' 0 340)',body(false,man))))
const meera=alone?'':layer('meera',g('translate('+(seated?861:1000+9*flinch)+' '+(219+breath(true))+') scale(-1 1)',body(true,woman)))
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

const kitchen=back+manu+meera+counter+cooker+glasses+at(0,29,1,basin)+saucepan+newCup+dishPile
const sofa=r(0,0,1280,720,'url(#wall)')+at(0,-60,1,alpha(.8,back))+
 r(82,333,1116,351,'#312254',88)+r(105,350,1070,288,'#49417b',73)+
 r(110,564,1060,144,'#615296',48)+r(35,490,150,260,ink,46)+r(1095,490,150,260,ink,46)
const room=sofa+manu+meera
// Fixed compositions. No zoom interpolation or simulated camera shake.
const shot=opening&&t>=hit?at(-610,-85,1.54,kitchen):
 alone&&t>=S(3)?at(-10,-100,1.62,kitchen):
 seated&&t>=E(7)&&t<S(12)?at(-214,-148,1.34,room):
 seated?room:kitchen
const marker=opening&&t<hit||alone&&t<S(3)||recall&&t<S(14)||t>=S(17)&&t<S(17)+2.1
const badge=marker?at(28,29,1,r(0,0,t>=S(17)?204:opening?299:440,72,ink,19)+r(0,9,7,54,mint,4)+
 '<text x="29" y="49" font-size="32" font-family="KnitterML,Noto Sans Malayalam,sans-serif" font-weight="900" fill="#fff5db">'+tag+'</text>'):''
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs>'+defs+'</defs>'+shot+badge+'</svg>'
}
