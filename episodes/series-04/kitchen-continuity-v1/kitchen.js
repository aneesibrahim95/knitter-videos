// Static storyboard. Original Manu and Meera face rig from the Series 04 sound cut.
// One set and an explicit record of each prop change. No animation or video export.
const states=[
 {name:'01-promise',tag:'ഇന്നലെ രാത്രി',hour:10,min:0,pan:'dirty',weather:'clear',man:'soft',woman:'listen',speaker:'man'},
 {name:'02-discovery',tag:'ഇന്ന് രാവിലെ',hour:7,min:10,pan:'dirty',weather:'sun',dishes:true,woman:'tired'},
 {name:'03-washing',tag:'ഇന്ന് രാവിലെ',hour:7,min:12,pan:'washing',weather:'sun',dishes:true,woman:'down'},
 {name:'04-return',tag:'ഇന്ന് രാത്രി',hour:8,min:30,pan:'drained',weather:'rain',man:'down',woman:'listen',speaker:'woman',dishes:true,extraGlass:true},
]
function kitchenStudy(state,font){
const {weather,pan,man,woman,tag,hour,min,speaker}=state
const day=weather==='sun',wet=weather==='rain',washing=pan==='washing'
const t=0,u=.5,pi=Math.PI,sin=Math.sin,blink=()=>0,beat=()=>0,wobble=0,lip=.65
const speaks=w=>speaker===(w?'woman':'man')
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

const flip=(x,y,k,s)=>g('translate('+x+' '+y+') scale(-'+k+' '+k+')',s)

const ring=(x,y,a,b,c,w)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const spark=(x,y,k,c)=>at(x,y,k,p('0 -20Q2 -2 15 0Q2 2 0 20Q-2 2 -15 0Q-2 -2 0 -20',c))
const analog=(hour,min)=>o(0,0,91,ink)+o(0,0,80,cream)+rep(12,j=>g('rotate('+j*30+')',r(-3,-72,6,12,sh,3)))+
g('rotate('+(hour*30+min/2)+')',p('0 0V-40',ink,11))+g('rotate('+(min*6)+')',p('0 0V-58',ink,7))+g('rotate('+(t*4.8)+')',p('0 9V-65',pink,3))+o(0,0,8,pink)

const steel='url(#steel)',dark='#293467',light='#ecfbff',sea='#1e7caa',aqua='#a8f5ee'
const defs=grad('sky',day?'#42bfeb':wet?'#242669':'#462785',day?'#fff298':wet?'#5989cb':'#ff9d77')+
grad('wall',day?'#ffd396':wet?'#41347c':'#823c79',day?'#fff4cb':wet?'#9681cc':'#f8a16c')+
grad('work',day?'#629bc0':'#514393',day?'#a0dcdd':'#9579c8')+grad('shirt','#44e0c8','#0980af')+grad('rose','#ff4c77','#bc2166')+
'<linearGradient id="steel">'+['#375896','#8bbdeb','#dcfaff','#92c9de','#6699d4','#abf2ff','#4378b2'].map((c,j)=>'<stop offset="'+j/6+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'+
'<clipPath id="outside"><rect x="392" y="42" width="496" height="387" rx="12"/></clipPath>'
const sky=r(386,32,510,420,'url(#sky)')+
(day?o(743,159,111,'#ffffa854')+o(743,159,72,'#fffba487')+o(743,159,47,'#fffad5')+rep(4,j=>r(442+j*87,94+j%3*68,112,13,'#f4ffff76',7)):
 wet?rep(6,j=>e(431+j*92,110+j%2*22,106,51,'#849fe34a')):
 rep(24,j=>o(411+j*131%462,50+j*71%196,1+j%3,'#fffad3aa'))+o(745,151,65,'#fff3de30')+o(745,151,39,cream)+o(762,135,34,'#764598'))+
rep(7,j=>at(386+j*82,344+(j*29)%38,1,r(0,0,86,124,day?'#e99867':'#39327b')+p('-8 0L21 -29H67L95 0',day?'#ba5b49':'#242056')+rep(2,h=>r(12+h*32,14,18,24,day?'#9f5543':gold,2))))+
palm(459,275,.82,day?'#147c79':'#272462')+palm(836,239,.88,day?'#158784':'#242058')+
(wet?rep(92,j=>p((396+j*113%493)+' '+(37+j*47%387)+'l-12 31','#c1e6ff99',3)):'')
const windowFrame=r(365,17,550,440,ink,23)+r(377,29,526,410,'#96619b',17)+'<g clip-path="url(#outside)">'+sky+'</g>'+
r(629,30,18,412,dark)+r(390,311,501,11,dark)+r(350,423,582,30,ink,7)+r(349,420,580,10,day?'#ffaf5c':'#dc8d97',4)
const wall=r(0,0,1280,538,'url(#wall)')+rep(7,j=>rep(17,k=>r(k*80,j*80,77,77,(k+j)%2?'#ffffff0c':'#ffffff1c',4)))+
windowFrame+at(1155,113,.90,analog(hour,min))
const lamp=at(550,0,1,r(-5,0,10,107,ink)+(!day?o(0,154,127,'#ffd65121')+o(0,154,83,'#ffd6512b')+p('-54 148L-198 540H192L54 148','#ffd5521a'):'')+o(0,144,24,day?'#d69878':cream)+p('-66 145Q-47 87 0 87Q48 87 66 145',day?'#eb6550':gold)+r(-71,135,142,12,'#f58b44',6))
const bottle=(x,y,k,col)=>at(x,y,k,r(-22,-84,44,84,col,9)+r(-23,-91,46,15,ink,4)+r(-17,-73,7,58,'#fff6bd87',3)+r(-20,-52,40,28,'#fff3c6',4)+o(0,-38,8,col))
const spice=rep(5,j=>bottle(31+60*j,174,j%2?.65:.77,['#d77038','#dd385b','#ffaa22','#bc4b37','#249492'][j]))+r(0,174,336,16,ink,5)+r(0,174,336,6,'#db8490',3)
const tools=r(12,222,188,11,dark,5)+rep(3,j=>at(43+j*57,234,1,o(0,0,9,gold)+r(-5,1,10,86+j%2*25,steel,4)+r(-8,16,16,42,ink,6)+
 (j===0?e(0,102,20,27,'#aad5ef')+e(0,103,14,20,'#4c70a8'):j===1?r(-18,105,36,42,'#e0faff',5)+rep(3,h=>r(-12+h*10,112,5,25,'#3a5288',3)):o(0,99,24,'#c9f5fa')+rep(7,h=>o(12*sin(h*1.8),99+11*Math.cos(h*1.8),3,sea)))))
const leaves=at(1202,459,1,rep(7,j=>g('rotate('+(j*19-56)+')',p('0 0Q-49 -61 0 -'+(112+(j%3)*26)+'Q42 -76 0 0',['#147372','#14958d','#46c6a5'][j%3])+p('0 0V-75','#8be6af',2)))+p('-44 -24H44L33 49H-33','#ee6d55')+r(-49,-32,98,15,gold,7))
const racks=r(1114,270,166,13,ink,4)+rep(3,j=>bottle(1141+j*55,268,.69,['#fdb349','#d95942','#559e9e'][j]))
const back=layer('set',wall+spice+tools+racks+leaves+lamp)

const counter=layer('counter',r(0,505,1280,175,'url(#work)')+r(0,502,1280,13,'#b9ceff')+r(0,663,1280,19,'#342466')+r(0,683,1280,37,'#502e69')+rep(5,j=>r(12+260*j,689,244,55,'#814475',6)+r(80+260*j,698,104,8,gold,4)))
const cooker=layer('stove',at(103,548,.9,r(-124,-6,248,71,ink,12)+r(-124,4,248,30,'#5d78b9',6)+
rep(2,j=>o(-57+114*j,40,16,'#11143c')+p((-57+114*j)+' 41l5 -9',cream,4))+
e(0,-7,103,15,ink)+r(-93,-111,186,103,steel,32)+e(0,-109,94,16,'#b3eaff')+r(-100,-112,200,9,light,4)+p('-80 -115Q0 -161 80 -115','#7ea9d6')+
r(-6,-161,12,33,steel,5)+r(-17,-169,34,23,ink,6)+r(69,-99,74,20,ink,7)+o(81,-88,5,cream)+p('-62 -88V-43',light,5)+r(-89,-32,179,7,'#45659c',3)))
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
const riceJar=layer('rice-jar',at(1173,586,1,
 e(0,25,91,16,'#25194e55')+r(-76,-104,152,135,'#bc5035',25)+r(-70,-106,140,125,gold,23)+r(-53,-92,16,93,cream,8)+r(-74,-71,148,9,'#e98043',4)+r(-74,-12,148,9,'#e98043',4)+
 p('0 -25v-35m0 26q-18 0 -18 -14q18 0 18 14m0 -7q15 0 15 -15q-15 0 -15 15','#c35c38',4)+
 (wet?e(0,-104,73,13,cream)+rep(40,j=>e(-57+j*29%116,-112+j*53%18,4,2,'#e9bd79')):
 r(-83,-125,166,26,ink,10)+r(-30,-137,60,15,ink,4)+r(-75,-123,150,6,'#8163a2',3))))
const dishPile=layer('plates-since-morning',at(111,647,.68,e(0,3,160,13,'#2417476e')+rep(4,j=>at(-5*j,-15*j,1,p('-131 -22Q-109 0 -74 3H74Q115 -3 131 -22','#91b5df')+e(0,-21,132,14,'#e8f7ff')+ring(0,-21,115,10,sea,3)))+e(0,-67,68,8,'#d99749')+p('-29 -67L112 -92',steel,10)+e(-38,-65,30,9,steel)))
const newCup=layer('manu-tumbler',at(867,566,1,e(0,0,36,8,ink)+p('-33 -83L-24 0Q0 10 24 0L33 -83Z',steel)+e(0,-83,34,8,light)+e(0,-83,30,5,dark)+p('-20 -69L-15 -15',light,5)))
const water=layer('water',rep(5,j=>p((823+5*j)+' 402l'+(j-2)+' 92','#c4ffffd6',4))+rep(25,j=>o(833+sin(j*41)*74,492-(j*43%65),2+j%4,'#d9ffffcf')))

const manu=!man?'':layer('manu',at(316,300,1.12,person(false,man))+
 (wet?p('406 459Q455 490 548 472',skin,39)+p('393 450L417 467','#158dab',54)+r(523,449,68,42,skin,20)+p('570 464l13 0M570 475l13 0',sh,3):
 p('422 478Q483 489 513 417',skin,41)+p('408 471L433 474','#1ca4ad',58)+g('rotate(-22 532 416)',r(493,387,84,43,skin,21)+r(512,370,16,38,skin,8)+p('549 400h22M549 411h22',sh,3))))
const meera=layer('meera',at(washing?1012:1005,297,1.08,g('scale(-1 1)',person(true,woman)))+
 (washing?'':wet?p('1085 443Q1142 445 1148 391',skin,35)+p('1079 434L1093 443','#c8296c',49)+r(1103,356,68,57,steel,8)+e(1137,359,34,8,cream)+r(1140,376,44,28,skin,14)+p('1127 421l32 12',gold,7):
 p('1088 451Q1057 493 930 473',skin,36)+p('1098 432L1078 456','#c12b67',57)+r(897,453,68,39,skin,19)+p('980 460l-4 39',gold,9)+p('908 466h15M908 478h15',sh,3)))
const washingHand=layer('handle-grip',p('1085 440Q1086 491 985 527',skin,36)+p('1092 423L1087 459','#c12b67',54)+p('1047 479l18 30',gold,8)+r(956,504,56,40,skin,15)+p('970 525v17M985 525v15',sh,3))
const lighting=day?p('416 42H606L211 663H21Z','#fff0ab1c')+p('645 43H693L325 660H271Z','#fffbd71a'):''
const badge=layer('story-time',at(24,24,1,
 r(3,6,391,82,'#180e3d40',19)+r(0,0,391,82,ink,19)+r(0,0,10,82,day?gold:wet?mint:'#ff8660',6)+
 (day?o(52,41,15,gold)+rep(8,j=>g('rotate('+j*45+' 52 41)',p('52 15v5',gold,4))):
 wet?o(44,34,12,aqua)+o(56,31,16,aqua)+r(29,33,49,13,aqua,6)+rep(3,j=>p((43+j*13)+' 52l-4 9',mint,4)):
 o(51,41,21,gold)+o(61,33,18,ink)+spark(72,30,.37,cream))+
 '<text x="95" y="55" font-size="38" font-family="KnitterML,Noto Sans Malayalam,sans-serif" font-weight="900" fill="#fff5db">'+tag+'</text>'))
return '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><title>'+tag+'</title><defs><style>@font-face{font-family:KnitterML;font-weight:900;src:url(data:font/woff2;base64,'+font+') format("woff2")}</style>'+defs+'</defs>'+
back+lighting+manu+meera+counter+cooker+glasses+basin+riceJar+saucepan+(washing?water+washingHand:'')+(state.extraGlass?newCup:'')+(state.dishes?dishPile:'')+badge+'</svg>'
}
