const index=location.hash.slice(1);
const people={};
function member(id,name,fn,pal,shirt,skin,skirt,trim,age=1){
 people[id]={name,fn,pal,shirt,skin,skirt,trim,age};
}
const male=(id,n,f,t,p='#293954',a=1)=>member(id,n,f,t,t.shirt[0],t.sskin,p,null,a);
const lady=(id,n,f,t,d=t.top[1],h=t.trim,a=.96)=>member(id,n,f,t,t.top[0],t.skin,d,h,a);
male('saji','സജി',saji,DAY);lady('reena','റീന',reena,DAY);
member('gran','അമ്മച്ചി',ammachi,DAY,'#fffaf0',DAY.skin,'#fffaf0','#dca345',.92);
member('alan','അലൻ',alan,DAY,'#fffdf4',DAY.skin,'#27395f',null,.75);
member('achan','അച്ഛൻ',achan,DA,'#fffaf0','#bd764f','#fff4d5','#d99a43',.95);
male('vin','വിനോദ്',vinod,DA);lady('anj','അഞ്ജു',anju,DA);
member('mother','അമ്മ',amma,DA,'#fff0d2','#cf8159','#a5324a','#f5c162',.9);
member('malu','മാളു',malu,DA,'#ffc845',DA.skin,'#ffc845','#fff9ea',.63);
male('prad','പ്രദീപ്',pradeep,D3);lady('div','ദിവ്യ',divya,D3);
member('mut','മുത്തശ്ശി',muthashi,D3,'#5c7f5a','#c47a53','#b9a3dc','#6d549e',.9);
member('aadi','ആദി',(t,o)=>tee(435)+kNeck(t)+aadiHead(t,o),D3,'#6cb8ea',D3.skin,'#d84a36',null,.60);
male('shaf','ഷഫീക്ക്',shafeek,D4);lady('naz','നസീറ',nazeera,D4);
member('umma','ഉമ്മ',umma,D4,'#3f9d90',uSkin,'#287c73','#f7e7ca',.92);
member('min','മിന്നു',minnu,D4,'#b48be6',D4.skin,'#b48be6','#fff1c9',.64);
male('joe','ജോസ്',jose,D5);member('lisy','ലിസി',lisy,D5,'#e4567f',D5.skin,'#67aa47','#ff92af',.96);
member('anna','അന്ന',anna,D5,'#ff7f6a','#d08459','#314c83',null,.89);
male('viv','വിവേക്',vivek,D22);lady('nee','നീതു',neethu,D22);
function kperson(n){return ()=>place(0,8,1.14,false,family.person(n,{smile:1,lookX:-2},2))}
member('kj','ജോസ്',kperson('jose'),D3,'#f0e2c8','#ef9f6a','#fff8e6','#c8923d');
member('kl','ലിസി',kperson('lissy'),D3,'#b8323e','#ef9f6a','#ae2c45','#ffcd44',.96);
member('ka','അലൻ',kperson('alan'),D3,'#4184d3','#ef9f6a','#2d3761',null,.99);
member('manu','മനു',()=>place(0,0,1.66,false,seriesFour(false)),D3,'#139d9f','#ff985e','#273065');
member('meera','മീര',()=>place(0,0,1.66,false,seriesFour(true)),D3,'#d83166','#ff985e','#d83166','#ffca55',.96);
const pages=[
 ['ആദി എന്തിനാ ഒളിച്ചത്?',['prad','aadi','div','mut']],
 ['അഞ്ജു ആരോടാ സങ്കടം പറയുക?',['achan','vin','malu','anj','mother']],
 ['സജിയും റീനയും അകന്നതെങ്ങനെ?',['saji','alan','reena','gran']],
 ['ഗൾഫിലെ പണം ആരുടെ കയ്യിൽ?',['umma','shaf','min','naz']],
 ['ജോസ് ഇനി എന്നാ തിരിച്ചു പോകുന്നത്?',['joe','anna','lisy']],
 ['അലൻ പോയപ്പോൾ വീട്ടിൽ എന്തു മാറി?',['kj','ka','kl']],
 ['പറയരുതെന്ന് കരുതിയതല്ലേ?',['manu','meera']],
 ['ട്രെയിൻ വരാൻ പത്തു മിനിറ്റ് കൂടി',['viv','nee']],
 ['അമ്മയോ ഭാര്യയോ?',['g4m','arun','g4w']],
];
const heads=['പ്രദീപും കുടുംബവും','അഞ്ജുവും കുടുംബവും','റീനയും കുടുംബവും','നസീറയും കുടുംബവും','ജോസും കുടുംബവും','അലനും കുടുംബവും','മനുവും മീരയും','വിവേകും നീതുവും','അരുണും കുടുംബവും','നിഖിലും കുടുംബവും','ഫൈസലും കുടുംബവും','ലീല ടീച്ചറും കുടുംബവും','ബിന്ദുവും കുടുംബവും','രാജനും കുടുംബവും','അർജുനും ദിവ്യയും','രാഹുലും സ്നേഹയും','ജിതിനും അനുവും','പച്ച വാതിലുള്ള വീട്ടിലെ ദമ്പതികൾ','ചുവന്ന വാതിലുള്ള വീട്ടിലെ ദമ്പതികൾ'];
const palettes=[['#fff1d4','#ffcd97','#1b625d','#113e43','#d4e7b7'],['#fce9d1','#efb7a3','#653a53','#3f2d49','#d1dfb6'],['#fff7db','#f9cc87','#285474','#1f334c','#b2d9bf'],['#fcf3d8','#e3d7a9','#984438','#683442','#bddac6']];
const wrap=(a,b)=>'<g transform="'+a+'">'+b+'</g>';
const grad2=(id,a,b)=>lg(id,[a,b],.25,1);
const styleDefs=(pal)=>'<defs>'+family.colors+grad2('rose','#ff736d','#cb3060')+grad2('seaShirt','#61ead0','#058da3')+grad2('wallA',pal[0],pal[1])+grad2('seat',pal[2],pal[3])+grad2('light','#fff5bb',pal[4])+
 '<radialGradient id="halo"><stop stop-color="#fff5ca"/><stop offset="1" stop-color="#ffdaae" stop-opacity="0"/></radialGradient><clipPath id="em"><circle cx="400" cy="400" r="396"/></clipPath></defs>';
const logo=(x,y,k)=>place(x,y,k/800,false,'<g clip-path="url(#em)"><image width="800" height="800" href="'+knitMark+'"/></g>');
function localize(svg,key){
 for(const [,id] of [...svg.matchAll(/ id="([^"]+)"/g)])svg=svg.replaceAll(' id="'+id+'"',' id="'+key+id+'"').replaceAll('url(#'+id+')','url(#'+key+id+')');
 return svg;
}
function torso(id,mirror,pose={}){
 const m=people[id],t=m.pal;
 const svg='<defs>'+lg('top',t.top)+lg('shirt',t.shirt)+'</defs>'+m.fn(t,{smile:true,say:0,look:[-4,0],brow:.3,nod:3,lid:.1,mouth:9,...pose});
 return localize(svg,'u'+id);
}
function portraitSeat(id,x,k,flip,j){
 const m=people[id],a=m.age,s=m.skin,c=m.shirt,d=m.skirt,edge=m.trim,child=a<.8;
 const seatY=686, r=k*a;
 const lean=[-2,3,-3,1,-2,3][j];
 const shade='#351938',fade='opacity=".18"',sid='s'+id;

 const lower=child?rep(2,l=>place(0,0,1,!l,L('M61 89L63 293',s,67)+P('M0 -105Q118 -156 124 -57L108 114H12Z',d)+L('M18 96H103',edge||'#ffffff',7,'opacity=".55"')))+(edge?P('M-120 -121Q0 -157 120 -121L154 124Q0 147 -154 124Z',d)+L('M-145 98Q0 119 145 98',edge,12)+rep(5,i=>C(i*51-102,54,8,edge)):''):edge?
 P('M-161 -127Q0 -158 159 -127C174 -51 147 -12 133 33L151 327Q-10 354 -143 320L-130 42Q-175 -53 -161 -127Z',d)+
 P('M-159 -97Q-133 8 -78 3L-106 327L-141 320L-128 25Z M79 4Q131 -7 158 -91L133 33L150 327L109 333Z',shade,fade)+
 P('M-126 -43Q-73 -86 2 -36Q70 -82 128 -35Q137 25 56 8Q-3 4 -88 11Q-132 12 -126 -43','#fff3da','opacity=".19"')+
 P('M-96 6Q-45 13 1 -5Q53 10 113 4Q52 37 2 13Q-76 44 -96 6M-18 29L-51 311L-14 318L-5 42M25 26L59 320L82 314Z',shade,fade)+
 L('M-139 292Q0 318 146 299',edge,16)+L('M-137 269Q0 296 144 276',edge,4)+rep(9,i=>C(-123+i*31,282+13*Math.sin(i*.34)+i,4,edge)):
 P('M-162 -127H162L136 -16Q0 -65 -136 -16Z',d)+rep(2,l=>place(0,0,1,!l,
 P('M0 -88Q62 -141 156 -115L146 -36Q138 0 132 54L107 302L27 301L13 57Q3 -14 0 -88',d)+
 P('M11 -47Q54 -93 127 -52Q155 -29 125 6Q68 -9 22 9Z','#fff1ee','opacity=".14"')+
 P('M9 -69Q43 -11 37 57L44 293L27 301L14 63Z M136 -4L107 296L90 297Z M25 18Q75 -3 122 24L63 15Z M35 249L105 270L53 265Z',shade,fade)+
 L('M30 287H106','#ffffff',5,'opacity=".24"')));
 const shoes=rep(2,l=>place(l?65:-65,child?291:edge?317:300,child?.87:1,!l,
 P('M-37 -8H34Q37 10 59 25Q80 49 54 55H-32Q-49 50 -37 -8Z',edge?s:'#382b35')+
 L('M-38 48Q-6 53 62 48','#241f2b',10)+L('M-26 6L31 24M-17 -2L21 9',edge?'#874238':'#caac87',7)));
 const armPose=(v)=>{
  if(child && !['alan','son','sib'].includes(id)){
   return L('M'+v*81+' -300L'+v*130+' -176L'+v*48+' -84',s,52)+
    L('M'+v*82+' -300L'+v*112+' -217',c,66)+E(v*48,-83,41,30,s)+L('M'+v*40+' -81h'+v*18,'#994a36',4);
  }
  let ex=v*203,ey=-166,wx=v*(j%2?81:42),wy=-68;
  if(v>0&&j%2){wx=23;wy=-107}
  if(j===2){wx=v*98;wy=-86}
  if(j===3){wx=v*74;wy=-70;ex=v*182}
  if(j===0&&v<0){wx=-85;wy=-73}
  return L('M'+v*136+' -288L'+ex+' '+ey+'L'+wx+' '+wy,shade,67,'opacity=".35"')+
  L('M'+v*136+' -288L'+ex+' '+ey+'L'+wx+' '+wy,s,59)+
  L('M'+v*135+' -288L'+v*181+' -204',c,86)+L('M'+v*163+' -277L'+v*198+' -214',shade,24,fade)+
  L('M'+v*157+' -191l'+v*45+' -21','#fff2c8',6,'opacity=".52"')+
  wrap('translate('+wx+' '+wy+') rotate('+(-v*28)+')',E(0,0,47,33,s)+L('M'+(-v*32)+' -6h'+v*25+'M'+(-v*34)+' 8h'+v*24,'#793738',4,'opacity=".55"')+
   R(v>0?46:-63,-32,17,64,edge?'#ffcf5a':'#482e40',6))};
 let top=torso(id,flip,{nod:lean+1,smile:!['kj','vin','viv','achan'].includes(id)});
 if(['kj','ka','kl'].includes(id))top=P('M-182 248H160L179 550H-178Z',c)+top;
 return E(x,seatY+(child?333:edge?368:351)*r,r*151,12,'#602d33','opacity=".28"')+
 place(x,seatY,r,flip,'<clipPath id="'+sid+'"><rect x="-320" y="-800" width="640" height="697" rx="45"/></clipPath>'+
  '<g clip-path="url(#'+sid+')">'+wrap('translate(0 -515) rotate('+lean+' 0 415)',top)+'</g>'+wrap("translate("+[14,-12,6,-18][j]+" 0) skewX("+[-4,3,-2,5][j]+")",shoes+lower)+armPose(1)+armPose(-1));
}
function portraitPage(n){
 const [headline,ids]=pages[n-1],pal=palettes[(n-1)%4],num=ids.length;
 const pitch=num===6?165:num===5?199:num===4?246:num===3?299:368,k=num===6?.335:num===5?.397:num===4?.492:num===3?.574:.62;
 const xs=ids.map((_,i)=>540+(i-(num-1)/2)*pitch);
 return styleDefs(pal)+R(0,0,1080,1080,'url(#wallA)')+
 R(0,177,1080,533,'url(#light)')+C(790,329,110,'#fff7db')+
 family.palm(55,351,1.35,'#7bac88')+family.palm(1058,270,1.45,'#82ac82')+
 rep(24,i=>C(i*49,568+50*Math.sin(i*.81),98,i%2?'#539672':'#69a679'))+
 rep(3,i=>R(50+i*477,178,27,381,'#914e39')+R(56+i*477,182,6,356,'#c67d53'))+
 R(0,0,1080,189,pal[0])+R(0,182,1080,13,'#82412e')+R(0,194,1080,8,'#b66843')+rep(2,i=>place(i?1080:0,200,1,!!i,rep(6,j=>E(8+j*22,25,13,39,j%2?'#58916a':'#457855','transform="rotate('+(-22+j*2)+' '+(8+j*22)+' 25)"'))))+
 R(0,720,1080,360,pal[1])+E(540,850,524,66,'#a45838','opacity=".12"')+P('M0 742H1080L1048 846H36Z','#502f38','opacity=".12"')+R(16,449,1048,305,'url(#seat)',80)+
 rep(3,i=>R(30+i*342,465,337,203,pal[2],43)+R(40+i*342,476,316,178,'none',37,'stroke="#ffffff" stroke-width="3" stroke-opacity=".1"'))+R(23,630,1034,105,pal[3],33)+R(28,618,1024,64,pal[2],30)+L('M45 667H1034','#ffffff',3,'opacity=".2"')+
 rep(2,i=>R(70+905*i,723,32,114,'#693639',7))+
 ids.map((id,i)=>portraitSeat(id,xs[i],k,i>=num/2,i)).join('')+
 R(0,950,1080,130,pal[3])+R(0,950,1080,6,'#efaf57')+
 ids.map((id,i)=>title(xs[i],1023,38,'#fff6da',people[id].name)).join('')+
 title(540,88,68,'#202440',heads[n-1])+title(540,152,36,pal[2],headline);
}
function fit(){
 for(const t of document.querySelectorAll('text')){
 const width=t.getComputedTextLength(),y=Number(t.getAttribute('y'));
 const max=y===1023?Math.min(215,930/(pages[+index-1]?.[1].length||1)):y===88?977:y===105?793:y===1040?177:999;
 if(width>max)t.setAttribute('font-size',Number(t.getAttribute('font-size'))*max/width)
 }
}
function display(svg){document.querySelector('svg').innerHTML=svg;document.fonts.ready.then(fit)}


// Interpretations of the early paper and silhouette figures. Use the production head primitives.
function early(id,name,kind,col,hue,cut,age=.97){
 const female=kind==='f',old=cut.includes('old'),grey=old?'#6a6170':'#1f2036',s=['#bd744a','#d88d5c','#ac613f','#df9564','#c47652'][hue],dark=['#93482e','#a7563a','#81442d','#aa593d','#944631'][hue];
 const pale=old?'#dad4cc':'#444663',gold='#ffd382';
 const top=[col,'#303958'], t={...D4,skin:s,sskin:s,skinS:dark,sskinS:dark,hair:grey,hairH:pale,shirt:top,top};
 function draw(t,o){
  const hairBack=female?(cut.includes('braid')?P('M-92 -48Q-133 20 -116 215Q-68 181 -19 59Z',grey)+rep(5,j=>E(-113+j*5,156+39*j,25,33,grey))+R(-109,323,30,15,col,6):
    cut.includes('long')?P('M-84 -63Q-147 18 -115 232Q-51 252 -45 121L105 188L90 -71Z',grey):C(-104,-1,49,grey)+L('M-135 -9Q-126 -25 -102 -28',pale,6)):'';
  const hair=cut.includes('bald')?P('M-95 14Q-117 -113 -17 -120Q-65 -72 -57 24Z',grey)+L('M-80 -50Q-81 -75 -58 -90',pale,7):
   cut.includes('curl')?rep(7,i=>C(-82+i*29,-84-44*Math.sin(i*.53),36-i,grey))+P('M-92 -99V21L-60 17L-39 -82Z',grey):
   cut.includes('part')?P('M-92 24Q-139 -126 -6 -139Q123 -144 105 -53Q62 -55 16 -100Q-21 -55 -54 -46L-62 26Z',grey)+L('M-72 -58Q-48 -103 -8 -117M27 -113Q63 -85 86 -82',pale,6):
   P('M-89 26Q-134 -105 -30 -136Q8 -145 56 -136Q100 -128 112 -145Q132 -80 58 -76Q13 -68 -22 -84Q-62 -53 -55 29Z',grey)+L('M-70 -63Q-57 -111 6 -118M-38 -83Q-5 -109 44 -106',pale,6);
  const glasses=cut.includes('spec')?rep(2,j=>R(5+j*56,-17,j?42:53,42,'#fbffff27',13,'stroke="#282335" stroke-width="5"'))+L('M-55 0L5 -6M57 -4H63','#282335',5):'';
  const neckline=female?P('M-111 168Q-47 227 75 230Q-35 255 -135 202Z',gold)+L('M-49 158Q-6 223 60 154',gold,5)+
   P('M-135 172Q-7 236 186 335L186 495Q-4 331 -170 243Z','#fff3cd','opacity=".29"')+L('M-135 177Q-8 251 177 336',gold,10):
   P('M-84 159L-48 138Q5 196 57 141L89 159L62 228L5 198L-54 230Z','#fff6da','opacity=".85"')+L('M6 206V546','#1c1936',5,'opacity=".3"')+rep(4,i=>C(8,249+53*i,5,'#ffeece'))+R(58,279,83,79,'#25132a',6,'opacity=".14"');
  const faceArt=face4(t,{...o,sk:s,ss:dark,man:female?0:4,plain:!female})+hair+ear(s,dark)+glasses+
   (female?C(-66,47,10,gold)+C(55,-44,6,'#ac3538'):'')+
   (old?L('M21 -69Q53 -76 82 -68M14 25l-13 6',dark,3):'')+
   (cut.includes('mou')?P('M23 65Q36 44 59 52Q87 48 97 67L60 59Z',grey):'')+
   (cut.includes('beard')?P('M-51 17Q-7 80 55 91Q94 91 107 38Q95 133 17 116Q-56 103 -51 17Z',grey):'');
  return hairBack+P('M-197 550V280Q-194 168 -59 150H75Q185 180 195 289V550Z',col)+P('M-45 61H54V162Q3 199 -45 155Z',dark)+neckline+
   wrap('rotate('+(o.nod||0)+' 0 94)',faceArt);
 }
 member(id,name,draw,t,col,s,female?col:old?'#fff9df':'#343755',female||old?gold:null,age);
}
early('g4m','അമ്മ','f','#973851',0,'old part',.9);
early('arun','അരുൺ','m','#2e7595',2,'mou curl',1);
early('g4w','മീര','f','#267467',3,'braid part');
early('nik','നിഖിൽ','m','#ad5133',1,'part beard',1);
early('asha','ആശ','f','#4b6497',0,'long');
early('daughter','മകൾ','f','#d56673',3,'curl braid',.65);
early('father6','ഉപ്പ','m','#e3ceaf',0,'old mou bald');
early('mother6','ഉമ്മ','f','#684e78',1,'old part',.94);
early('fai','ഫൈസൽ','m','#316d73',2,'beard mou',1);
early('saj','സജ്ന','f','#ac4c6e',0,'part');
early('son','മകൻ','m','#bb6434',1,'curl',.69);
early('sib','കുട്ടി','m','#358db0',0,'part',.59);
early('leela','ലീല ടീച്ചർ','f','#477d80',1,'old spec part',.93);
early('anoop','അനൂപ്','m','#a4523c',3,'mou part');
early('daughterD','ദിവ്യ','f','#843e62',0,'long part');
early('bindu','ബിന്ദു','f','#b64c38',3,'part');
early('sur','സുരേഷ്','m','#31608e',0,'bald mou spec');
early('ammu','അമ്മു','f','#464c96',4,'braid spec',.87);
early('aj','അർജുൻ','m','#307a71',2,'curl',.95);
early('raj','രാജൻ','m','#fbdfac',2,'old bald mou',1);
early('lee','ലീല','f','#88659f',1,'old part',.92);
early('dxb','മകൻ','m','#52759f',1,'beard');
early('blr','മകൾ','f','#c75154',0,'long spec');
early('arj','അർജുൻ','m','#4568a2',3,'curl beard');
early('d2','ദിവ്യ','f','#b8584c',2,'long spec');
early('rah','രാഹുൽ','m','#328687',0,'part spec',1);
early('sne','സ്നേഹ','f','#ad416d',3,'braid');
early('anu','അനു','f','#238375',2,'long curl');
early('jith','ജിതിൻ','m','#b35239',1,'part mou');
early('greenM','ഭർത്താവ്','m','#4a795f',0,'mou spec');
early('greenW','ഭാര്യ','f','#b04366',1,'part');
early('redM','ഭർത്താവ്','m','#9b4138',2,'curl');
early('redW','ഭാര്യ','f','#60508c',3,'braid part');
early('queue','വരൻ','m','#386282',0,'part mou');
pages.push(
 ['മരുന്ന് വാങ്ങാൻ മറന്ന ആ രാത്രി',['nik','daughter','asha']],
 ['ഏഴ് വർഷം രണ്ടു നാടുകളിൽ',['father6','fai','son','sib','saj','mother6']],
 ['ഒൻപത് മുറി. വീട്ടിൽ ഒരാൾ.',['anoop','leela','daughterD']],
 ['കിടന്നാൽ പിന്നെ ചിന്തകളാണോ?',['sur','ammu','bindu','aj']],
 ['വലിയ വീട്ടിൽ രണ്ടുപേർ മാത്രം',['raj','dxb','blr','lee']],
 ['ഒരു നനഞ്ഞ തോർത്ത് മതി വഴക്കിന്?',['arj','d2']],
 ['ഒരു “ഓക്കെ” ഇത്ര വേദനിപ്പിക്കുമോ?',['rah','sne']],
 ['അത്താഴത്തിന് രണ്ടുപേരും മിണ്ടാതായി',['jith','anu']],
 ['പച്ച വാതിലിനു പിന്നിലെ കല്യാണം',['greenM','greenW']],
 ['ചുവന്ന വാതിലിനു പിന്നിലെ പ്രണയം',['redM','redW']]
);

function gather(id,x,y,k,gesture,mirror,lean=0,seated=false){
 const m=people[id],i=Object.keys(people).indexOf(id)+100;
 const {shirt:c,skin,skirt:fabric,trim}=m,style=trim?'sari':'pants',ker=['kj','kl','ka'].includes(id);
 const floor=seated?898:1076;
 const original=torso(id,mirror,{look:[6,gesture===4?2:0],nod:lean*1.5,smile:gesture!==3,say:gesture===4?.42:0});
 const raw=original;
 const unit='u'+i;
 const legs=rep(2,j=>{
   const a=j?1:-1;
   return L('M'+a*76+' 553L'+a*(i%2?91:78)+' 1089',style==='sari'||style==='mundu'?skin:fabric,style==='pants'?108:85)
    +E(a*(i%2?91:78)+18,1130,74,30,style==='pants'?'#4d3340':skin)
    +place(a*(i%2?91:78),1120,1,false,style==='pants'?L('M-26 -4L10 5M0 -7L32 2','#f1c79c',8):L('M-28 -10Q18 -8 44 22','#743f30',15))+L('M'+(a*(i%2?91:78)-48)+' 1150h124','#603c39',17);
 });
 const drape=style==='sari'||style==='mundu'?
    P('M-195 495H191L215 1088Q0 1110 -211 1088Z',fabric)+
    P('M-85 500L-139 1091H-88L-68 524L-56 1092H-18L-44 500Z','#23223c','opacity=".15"')+
    L('M-196 1052Q0 1072 200 1052',trim,21):style==='kurta'?
    P('M-198 500H185L238 851H-235Z',c)+L('M-220 825H222',fabric,13):'';
 const limb=(a,path)=>{
   const [[ex,ey],[wx,wy]]=path,ang=Math.atan2(wy-ey,wx-ex)*180/Math.PI;
   const hand=place(wx,wy,1,false,'<g transform="rotate('+ang+')">'+
     E(7,0,44,32,skin)+L('M-18 -19Q5 -49 24 -34',skin,17)+
     L('M21 -11L48 -9M22 4L48 5M17 18L40 20','#6b352e',4,'opacity=".65"')+'</g>');
   return L('M'+a*158+' 235L'+ex+' '+ey+'L'+wx+' '+wy,'#663833',62,'opacity=".65"')+
    arm([a*158,235],...path,c,skin,{ws:85,wf:54,h:25,cut:.54})+
    L('M'+(ex+14)+' '+ey+'L'+(wx+14)+' '+wy,'#883832',11,'opacity=".33"')+hand;
 };
 const left=gesture===5?[[-210,440],[-24,456]]:gesture===3?[[-215,448],[72,382]]:gesture===1?[[-229,379],[-274,186]]:gesture===2?[[-223,450],[-14,530]]:[[-204,407],[-182,633]];
 const cup=L('M80 189Q55 169 87 145M120 190Q105 168 128 153','#fffdf5',8,'opacity=".82"')+R(49,221,112,124,'#fff9df',18)+R(54,244,102,83,'#ac5730',11)+E(105,238,53,11,'#723923')+L('M77 254v52','#ffce96',8);
 const right=gesture===3?[[221,407],[110,323]]:gesture===4?[[201,433],[324,297]]:gesture===5?[[236,400],[253,202]]:gesture===2?[[209,440],[18,525]]:[[194,412],[168,626]];
 const tailoring=style==='pants'?
    L('M-126 581H138','#1a1738',6,'opacity=".25"')+
    rep(2,j=>place(j===0?-82:82,662,1,false,P('M-52 0L-20 35L-47 395L-60 410Z','#11122a','opacity=".24"')+L('M-50 399h93','#ffffff',8,'opacity=".25"'))):'';
 const border=trim?L('M-195 1015Q0 1036 202 1015',trim,7)+L('M144 652L173 1048',trim,13)+
   rep(10,j=>C(j*40-176,1035+8*Math.sin(j*.33),6,trim)):
   style==='kurta'?rep(3,j=>rep(6,n=>flower(-160+n*62+(j%2)*26,660+j*56,10,i===7?'#ffc4d8':'#fff0ce')))+
   L('M-216 797H218',fabric,5):'';
 const cuff=(path,col)=>{let [[ex,ey],[wx,wy]]=path;
   return place(wx,wy,1,false,'<g transform="rotate('+(Math.atan2(ey-wy,ex-wx)*180/Math.PI)+')">'+R(40,-30,17,60,col,6)+R(64,-29,7,58,col,3)+'</g>')};
 const accessory=[1,2,5,7,8,9,11,14].includes(i)?cuff(left,'#ffc34e')+cuff(right,'#ffda74'):cuff(left,'#243045');
 const wood='#783f31',rail='#ad5a37';
 const chair=L('M-178 925L-130 610L-231 184M124 922L182 620',wood,42)+
   L('M-195 600H234',rail,75)+L('M-228 193L-158 507','#bf7344',61)+
   L('M-230 201L-160 511','#e79953',12)+R(-178,540,430,61,'#2e615f',28);
 const seatedLegs=chair+
   rep(2,j=>place(180+j*122,930,1,false,E(20,7,78,24,skin)+L('M-35 21H91M-8 -6L34 17','#5c352c',15)))+
   P('M-174 455H132Q220 446 316 482Q379 492 371 568L396 891Q298 933 116 899L81 649Q-183 667 -174 455Z',fabric)+
   P('M-134 554Q-62 600 148 591L205 897L116 899L81 649Q-127 660 -134 554Z','#552036','opacity=".24"')+
   L('M125 865Q272 897 385 848',trim,18)+L('M138 840Q243 866 378 824',trim,7)+
   L('M170 588L225 849M202 575L255 856M305 571L329 841','#452242',9,'opacity=".22"');
 const chairArm=L('M-197 920L-145 617L-176 428H23L60 576',wood,31)+L('M-189 423H42',rail,40);
 const body=seated?seatedLegs+'<g clip-path="url(#lap'+i+')"><use href="#'+unit+'"/></g>'+chairArm+
    (gesture===3?cup:'')+limb(1,right)+limb(-1,gesture===3?left:[[-153,421],[92,490]])+cuff(gesture===3?left:[[-153,421],[92,490]],'#ffc14b'):
    style?legs+drape+(ker?R(-146,320,292,style==='pants'?260:184,c,12)+P('M124 350L145 350V490L114 490Z','#251c3d','opacity=".16"'):'')+
    '<use href="#'+unit+'"/>'  +border+tailoring+(gesture===3?cup:'')+limb(1,right)+limb(-1,left)+accessory:'<use href="#'+unit+'"/>';
 const split=ker?110:138;
 const folds=style==='sari'||style==='mundu'?P('M134 628Q126 863 88 1046L157 1047Z','#36203d','opacity=".17"')+L('M-22 708L-8 1035M9 738L30 1035','#fff6ca',9,'opacity=".38"'):'';
 const figure='<defs><clipPath id="lap'+i+'">'+R(-300,0,640,523,'white')+'</clipPath><g id="'+unit+'">'+raw+'</g><clipPath id="h'+i+'">'+R(-540,-300,1080,split+300,'white')+'</clipPath><clipPath id="b'+i+'">'+R(-540,split-1,1080,1200,'white')+'</clipPath></defs>'+
    '<g transform="translate(0 '+split+') scale(.70 .92) translate(0 -'+split+')" clip-path="url(#b'+i+')">'+body+(seated?'':folds)+'</g>'+
    '<g transform="translate(0 '+split+') scale(1.08) translate(0 -'+split+')"><use href="#'+unit+'" clip-path="url(#h'+i+')"/></g>';
 return E(x,y,210*k,35*k,'#ae633c','opacity=".27"')+place(x,y-floor*k,k,mirror,'<g><g id="pose'+i+'" transform="rotate('+lean+' 0 1076)">'+figure+'</g></g>');
}
function gathering(){
 const w=(id,x,y,k,pose,flip,lean=2,chair=false)=>gather(id,x,y,k,pose,flip,lean,chair);
 const palms=family.palm(33,216,1.55,'#75a083')+family.palm(1053,240,1.36,'#7da37a');
 const sun=C(464,328,230,'#ffedbc');
 const ground=R(0,311,1080,769,'#ffe0af')+P('M0 420Q245 380 551 445T1080 421V705Q771 684 437 703T0 790Z','#f4c38d')+
 P('M0 763Q267 704 603 753T1080 710V1080H0Z','#ffda9e')+
 rep(60,i=>E(17+(i*467)%1060,380+(i*167)%698,7+i%19,2,'#bf6a46','opacity=".16"'));

 const cord=(path,w)=>L(path,'#8f321e',w+2)+L(path,'#ce4824',w)+L(path,'#ff9961',w*.56,'stroke-dasharray="1 8" opacity=".62"');
 const number=cord('M471 50L505 24L493 110M545 107l-9 15',15)+
 rep(3,i=>wrap('translate('+(602+88*i)+' 66) rotate(12)',cord('M0 -43C-43 -43 -44 43 0 43C43 43 43 -43 0 -43Z',16)));
 const top=P('M0 0H1080V145Q845 173 554 155T0 166Z','#fff6df')+
 cord('M153 157C199 126 285 118 469 136S749 145 900 135Q1034 124 1089 149',9)+
 logo(-12,-18,204)+wrap('rotate(-4 314 85)',title(308,97,56,'#233748','നമ്മൾ'))+wrap('translate(-32 0)',number)+
 wrap('rotate(-3 932 80)',title(941,99,53,'#233748','പേരായി!'));
 return styleDefs(palettes[0])+R(0,0,1080,1080,'url(#wallA)')+sun+palms+'<g opacity=".63">'+wrap('translate(0 -39)',house)+'</g>'+
 wrap('translate(0 -89)',trees)+ground+top+
 w('queue',67,412,.182,3,false,3)+w('arun',191,366,.156,4,true,5)+
 w('leela',349,347,.165,4,false,4,true)+w('raj',482,372,.181,3,true,3,true)+
 w('bindu',590,414,.201,2,false,2)+w('nik',703,342,.147,3,true,4)+
 w('fai',946,389,.178,3,true,4)+
 w('ka',265,594,.176,5,true,0)+
 w('kl',53,663,.21,4,false,1,true)+w('kj',199,695,.204,3,true,4,true)+table(111,713,.45)+
 w('viv',345,662,.206,3,false,3)+w('joe',433,586,.153,4,true,3)+
 w('meera',676,605,.183,2,false,2,true)+w('manu',804,647,.196,3,true,2,true)+
 place(825,395,.507,false,ashaArt.replace('#9cb3aa','#d09d69'))+
 w('saji',908,708,.212,3,false,1)+w('reena',1021,620,.176,4,true,6)+
 w('naz',62,1037,.245,4,false,2)+w('mother',196,955,.208,2,true,4,true)+
 w('vin',278,1032,.232,3,false,3)+w('anj',393,936,.199,4,true,4)+
 w('div',758,934,.204,3,true,3)+w('mut',1012,995,.231,3,true,2,true)+
 standing(13,882,1054,.228,0,true,3).replace('filter="url(#inked)"','')+
 place(105,218,.81,false,kids.replace('filter="url(#smallInk)"','').replace('<use href="#play"/>',''));
}
