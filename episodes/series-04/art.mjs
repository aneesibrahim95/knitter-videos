// Original vector artwork for Knitter. Coordinates use a 1280 by 720 stage.
const group=(tr,body)=>'<g transform="'+tr+'">'+body+'</g>';
const at=(x,y,s,body)=>group('translate('+x+' '+y+') scale('+s+')',body);
const path=(d,c,edge='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const oval=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>';
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ink='#30202b',hair='#251c2a',shine='#ffda93';
const color=id=>'url(#'+id+')';
const defs='<defs>'+Object.entries({
 skin:['#ffe1a6','#f9b376','#d57556'],neck:['#ac5141','#e28a55','#ffcb82'],night:['#38718a','#7bb6ba','#f1d89d'],wall:['#ffdda4','#ffedbc','#edaa6a'],cloth:['#134a5a','#238184','#53b2a3'],shirt:['#a43d39','#de5742','#ff9056'],metal:['#49606c','#fef9e5','#98adb1','#fff4ce','#49606c'],wood:['#905334','#c47b4d','#673941'],shadow:['#321f32','#432035','#803c3b'],lip:['#a1353d','#e65b51','#af4041']
}).map(([id,cs])=>'<linearGradient id="'+id+'" x2="'+(id==='metal'?'100%':'85%')+'" y2="'+(id==='metal'?'0%':'40%')+'">'+cs.map((c,i)=>'<stop offset="'+(100*i/(cs.length-1))+'%" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('')+
'<radialGradient id="blush"><stop stop-color="#e85a4d" stop-opacity=".53"/><stop offset="1" stop-color="#ec534d" stop-opacity="0"/></radialGradient><radialGradient id="glow"><stop stop-color="#fffcd7"/><stop offset="1" stop-color="#ffe081" stop-opacity="0"/></radialGradient><clipPath id="pane"><rect x="45" y="42" width="654" height="447"/></clipPath></defs>';
function move(type,values,dur=8,begin=0){
 return '<animateTransform additive="sum" attributeName="transform" type="'+type+'" values="'+values+'" dur="'+dur+'s" begin="'+begin+'s" repeatCount="indefinite"/>';
}
const animate=(attr,values,dur=8)=>'<animate attributeName="'+attr+'" values="'+values+'" dur="'+dur+'s" repeatCount="indefinite"/>';
function eye(side,man,sad,live){
 const X=side*56, look=man?-8:(sad?-8:8),iris=man?14:16;
 const white='M-35 2 Q-12 -27 18 -14 Q30 -10 36 0 Q12 21 -11 14 Q-25 11 -35 2Z';
 const blink=live?'<animateTransform additive="sum" attributeName="transform" type="scale" values="1 1;1 1;1 .06;1 1;1 1;1 1;1 .06;1 1;1 1" keyTimes="0;.26;.274;.288;.56;.81;.823;.84;1" dur="'+(man?7:8)+'s" repeatCount="indefinite"/>':'';
 const lid=path(white,'#fff4d9','#982e32',1.3)+
 '<g>'+ (live?move('translate',man?'0 0;0 4;0 4;-6 1;0 0':'0 3;0 3;4 0;2 -1;0 3'): '')+
 oval(look,-1,iris,iris,ink)+oval(look,2,iris-2,iris-4,'#784127')+oval(look,-2,iris-5,iris-4,'#211a26')+oval(look-5,-8,4.7,4.5,'#fff')+oval(look+6,6,2,2,'#fff4b7')+'</g>'+
 path('M-36 3 Q-17 -22 6 -20 Q23 -20 37 0 Q10 -26 -36 3',ink,ink,1.8)+
 path('M-29 8 Q-4 24 26 7','none','#a35545',1.6)+
 (!man?path(side<0?'M-21 -11 L-47 -11 Q-40 0 -32 1Z':'M22 -11 L47 -11 Q42 -1 33 1Z',ink):'')+
 (sad&&!man?path('M-26 9 Q-5 16 24 8 Q0 22 -26 9','#cdf5ef')+oval(-11,13,4,1.5,'#fff'):'');
 const brow=sad?'M-43 -33 Q-25 -48 0 -45 Q22 -43 36 -58 Q42 -61 38 -50 C21 -27 -9 -44 -43 -33':'M-42 -39 Q-15 -56 33 -36 Q43 -28 33 -27 Q-7 -43 -42 -39';
 return at(X,0,1,'<g>'+blink+lid+'</g>'+group('scale('+(-side)+' 1)',(live?move('translate','0 0;0 -3;0 1;0 0',6):'')+path(brow,ink,ink,man?4:2)));
}
function actor(man,sad,live,voice=false,nod=false){
 const neck=path('M-60 120 L-66 219 -121 256 Q6 378 120 256 L66 214 56 120Z',color('neck'));
 const shoulders=path('M-302 520 Q-290 309 -222 273 L-80 212 Q-4 298 79 212 L232 272 Q288 299 310 520Z',color(man?'shirt':'cloth'),ink,3)+
 (man?path('M-73 195 L-124 231 -65 310 -15 259 M67 195 L114 230 73 309 10 263','#ffb675','#ad4532',3)+path('M0 265 L0 500','none','#943a33',3)+oval(12,327,6,6,'#ffe3a6'):
 path('M-176 252 Q-30 427 205 258 L253 280 Q14 507 -227 279Z','#ffd895','#cf9551',3)+path('M-77 212 Q2 387 80 211','none','#ffd681',4)+oval(0,300,9,14,'#fed786'));
 const back=man?'':oval(86,-32,116,142,hair)+path('M-140 -82 C-181 14 -120 154 -192 239 Q-108 233 -62 191 L99 192 Q154 243 184 235 Q146 130 151 -51Z',hair);
 const ears=[-1,1].map(s=>at(s*130,34,1,oval(0,0,23,45,'#df8158','#000')+oval(0,0,11,25,'#b55846')+(!man?oval(0,37,9,9,'#ffda70')+path('M0 41 Q-27 77 0 79 Q27 77 0 41','#ffbe48','#a35d31',2)+oval(-4,65,5,7,'#fff0b8'):''))).join('');
 const face=path('M-131 -77 C-123 -193 119 -209 135 -74 L124 45 Q118 104 66 147 Q28 181 0 179 Q-37 177 -69 146 Q-119 106 -126 43Z',color('skin'),'#673337',2.7)+
 path('M-124 -60 Q-123 84 -65 145 Q-119 97 -126 43Z','#fff1bc')+
 oval(-77,52,53,35,color('blush'))+oval(77,52,53,35,color('blush'))+
 (man?path('M-130 -10 Q-110 70 -84 82 L-51 101 Q-8 137 56 98 L92 76 130 -5 Q126 112 63 153 Q-5 220 -88 132 Q-128 90 -130 -10','#493038'):'')+
 eye(-1,man,sad,live)+eye(1,man,sad,live)+
 (!man?oval(0,-61,7,7,'#ac2635'):'')+
 path('M-4 11 Q-6 37 -16 50 Q-19 57 0 60','none','#b56146',3)+path('M3 62 Q10 54 18 58','none','#b56146',2.6)+oval(-6,49,6,3,'#ffd998')+
 (man?path('M-2 77 Q-47 67 -62 110 Q-35 94 0 93 Q44 92 61 110 Q45 66 0 77',hair):'')+
 at(0,108,1,(voice&&live?'<animateTransform additive="sum" attributeName="transform" type="scale" values="1 1;1 1;1 1.5;1 .8;1 1.35;1 1;1 1.6;1 1;1 1" keyTimes="0;.39;.43;.47;.51;.55;.6;.65;1" dur="8s" repeatCount="indefinite"/>':'')+
 path('M-38 3 Q-11 -14 0 -8 Q10 -14 38 3 Q6 22 -18 12Z',man?'#bd6457':color('lip'))+
 path(sad?'M-37 4 Q0 -9 37 4 Q0 0 -37 4':'M-36 0 Q0 6 36 0 Q0 11 -36 0',ink,ink,1.4)+path('M-10 9 L7 9','none','#ffb590',2.2))+
 (sad&&!man?at(76,18,1,(live?move('translate','0 0;0 0;0 6;-4 24;-8 56;-9 65;-9 65;0 0',8)+animate('opacity','0;.4;.92;1;1;.5;0;0'):'')+path('M0 -5 C-1 4 -14 16 -5 22 Q9 28 7 14Z','#b3e6ea99','#ffe9c8',1)+oval(-3,16,2.6,4,'white')):'');
 const locks=path(man?'M-135 2 Q-161 -37 -149 -109 Q-174 -144 -136 -161 Q-101 -202 -49 -191 Q-11 -230 39 -194 Q91 -211 126 -159 Q164 -157 150 -88 L135 2 117 -63 Q100 -93 115 -121 Q33 -80 -43 -106 Q-121 -129 -118 -68Z':
 'M-134 20 Q-190 -102 -130 -162 Q-66 -219 13 -185 C128 -208 190 -95 134 10 L112 -62 Q52 -77 9 -148 Q-34 -91 -109 -78Z',hair,ink,3)+
 path(man?'M-123 -140 Q-46 -206 78 -159 Q-8 -172 -123 -140':'M-130 -111 Q-72 -186 4 -170 Q-62 -152 -130 -111 M25 -169 Q103 -159 129 -75 Q80 -144 25 -169','#614046')+
 path('M-142 -102 Q-119 -182 -39 -185','none','#ffa965',3.4);
 return back+'<g>'+(live?move('translate','0 0;0 -4;0 0',3.8):'')+neck+shoulders+'</g><g>'+(live?move('rotate',nod?'0;1;0;6;0;2;0':man?'1;3;5;1;1':'-3;-2;0;-2;-3',8):'')+ears+face+locks+'</g>';
}
function home(live,time=0){
 const palm=path('M175 472 Q245 280 212 147 Q271 252 209 482Z','#337074')+many(8,i=>group('rotate('+(i*43)+' 213 148)',path('M213 148 Q114 60 40 160 Q104 119 126 132 L130 118 138 131 Q176 127 213 148','#245960')));
 const rain=live?'<g clip-path="url(#pane)"><g>'+move('translate','0 0;-19 86',.52)+many(24,i=>many(7,j=>path('M'+(50+i*29+(j%2)*7)+' '+(j*86-65+(i*7)%43)+' l-5 23','none','#dffcff75',1.8)))+'</g></g>':'';
 const window=box(25,24,692,484,'#744236',8)+box(45,42,654,447,color('night'))+palm+rain+
 many(5,i=>box(59+i*154,42,9,447,'#754238'))+box(41,231,660,13,'#774134')+box(6,487,729,24,color('wood'),6);
 const lamp=oval(832,208,210,193,color('glow'))+box(829,-4,6,140,'#513740')+oval(832,178,34,42,'#fffae4')+path('M737 185 Q748 113 832 99 Q917 111 929 185Z','#cf6540','#8b4030',3)+oval(832,185,96,9,'#fff8c3');
 const clock=at(1110,119,1,oval(0,0,90,90,'#864c3b')+oval(0,0,81,81,'#fff4d9')+many(12,i=>group('rotate('+i*30+')',box(-2,-74,4,10,ink)))+path(time?'M-46 0H0V-63':'M-44 12L0 0V64','none',ink,7)+oval(0,0,7,7,'#b55735'));
 const shelf=box(920,425,420,19,'#905339',4)+many(4,i=>at(971+85*i,421,1,box(-32,-103,64,103,'#fff1cd',12)+box(-34,-113,68,16,'#984d39',6)+box(-32,-63,64,21,['#cc864b','#a3453b','#437878','#926550'][i])));
 return box(-50,-50,1400,850,color('wall'))+window+lamp+clock+shelf+box(0,530,1280,190,'#e2b688')+many(16,i=>box(i*85,532,2,166,'#fff0c4'))+box(0,617,1280,120,color('wood'));
}
function glass(live){
 return at(620,604,1,'<g>'+(live?'<animateTransform additive="sum" attributeName="transform" type="translate" values="0 -108;0 -108;0 0;0 -3;0 0;0 0" keyTimes="0;.09;.22;.24;.26;1" dur="8s" repeatCount="indefinite"/>':'')+
 path('M-46 -134 L-33 0 Q0 12 33 0 L46 -134Z',color('metal'),'#384a58',3)+oval(0,-134,46,11,'#46616b')+path('M-46 -134 Q0 -157 46 -134 Q0 -112 -46 -134','none','#fff6d8',4)+'</g>');
}
function hand(){
 // The cuff follows the wrist as the fingers let go of the tumbler.
 const release='<animateTransform additive="sum" attributeName="transform" type="translate" values="0 -108;0 -108;0 0;0 0;140 22;185 40;185 40" keyTimes="0;.09;.22;.29;.41;.54;1" dur="8s" repeatCount="indefinite"/>';
 return at(650,519,1,'<g>'+release+
 path('M167 -32 Q246 -111 308 -73 Q356 -5 282 32 L161 41Z','#c84b39','#802d28',3)+
 path('M194 -33 L200 33 L49 47 Q-4 47 -21 24 L-24 -32 Q1 -49 49 -26Z',color('skin'),'#af5946',3)+
 many(4,i=>at(-30+i*4,i*16-16,1,'<g>'+move('rotate','0;0;0;'+(i*9-15)+';0;0;0;0;0')+box(-26,-9,80-i*6,17,'#ad5a45',8)+box(-26,-10,80-i*6,16,'#ffbc88',8)+box(-23,-7,14,8,'#ffe1bb',4)+'</g>'))+
 path('M47 10 Q69 -39 7 -45 L-29 -53 Q-51 -49 -32 -34 L4 -19 Q5 0 26 5',color('skin'),'#b35b45',2)+'</g>');
}
function counter(){
 return box(-40,585,1390,180,color('wood'))+box(-40,585,1390,15,'#e7ac73')+
 at(217,581,1,many(4,i=>at(0,-i*20,1,path('M-141 -30 L-104 0 H104 L141 -30Z',color('metal'),'#563d36',2)+oval(0,-30,142,10,'#fffbdd'))))+
 at(1040,585,1,box(-107,-115,214,112,color('metal'),18)+oval(0,-117,117,15,'#fff2cb')+box(-31,-147,62,26,ink,8));
}
function svg(label,body){return '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="'+label+'">'+defs+body+'</svg>'}
function cover(){
 const text=(s,y,size,fill)=>'<text x="49" y="'+y+'" font-size="'+size+'" font-family="Noto Sans Malayalam, Nirmala UI, Kartika, sans-serif" font-weight="900" fill="'+fill+'" textLength="560" lengthAdjust="spacingAndGlyphs" paint-order="stroke" stroke="#30182a" stroke-width="12">'+s+'</text>';
 return svg('എന്നെ കെട്ടിയത് തെറ്റായോ?',home(false)+path('M0 0H690 Q565 372 704 720H0Z',color('shadow'))+
 at(962,312,1.91,group('rotate(-4)',actor(false,true,false)))+
 text('എന്നെ കെട്ടിയത്',315,86,'#fff7e8')+text('തെറ്റായോ?',469,121,'#ffda5c'));
}
const scenes=[
 ['h_10','എന്നെ കെട്ടിയത് തെറ്റായോ?','The question'],
 ['k_06','ഇന്നെങ്കിലും ഈ പാത്രങ്ങളൊക്കെ ഒന്ന് കഴുകിവെക്കാമോ മനൂ?','At the sink'],
 ['f_06','പക്ഷേ മനു മനസ്സിൽ എന്ത് ചെയ്യുകയാണെന്നറിയാമോ?','The reply forming'],
 ['r_14','അതവിടെ നിർത്തി മനു പതുക്കെ ശ്വാസമെടുത്തു വിട്ടു.','The pause'],
 ['r_19','നീ ചെയ്തോളാമെന്ന് പറഞ്ഞാലും അത് ചെയ്തോന്ന് ഞാൻ തന്നെ നോക്കണ്ടേ?','Back at nine']
];
function scene(i){
 const man=(x,y,z,v=false)=>at(x,y,z,actor(true,true,true,v));
 const woman=(x,y,z,sad,v=false,nod=false)=>at(x,y,z,actor(false,sad,true,v,nod));
 const view=(x,y,z,contents)=>at(x,y,z,contents);
 const room=home(true,i===4);
 let set;
 if(i===0) set=room+woman(795,312,1.68,true,true)+path('M-12 23 Q265 60 195 371 Q144 447 262 493 Q413 550 487 756 H-12Z','#602f38');
 if(i===1) set=room+woman(337,282,1.04,false,true)+man(928,283,1.03)+counter()+glass(true)+hand();
 if(i===2) set=room+woman(197,284,.87,false,true)+man(818,345,1.65)+
 '<g opacity=".2">'+animate('opacity','0;.12;0;.2;0;.22;0;.23;0;.24;0;.21;0;.14;0;.09;0',8)+box(0,0,1280,720,'#ff653b')+'</g>';
 if(i===3) set=room+at(634,320,1.33,'<g><animateTransform additive="sum" attributeName="transform" type="translate" values="0 7;0 -7;0 7" keyTimes="0;.38;1" dur="8s" repeatCount="indefinite"/>'+actor(true,false,true,false,true)+'</g>')+
 box(0,627,1280,100,'#a96549')+box(0,610,1280,25,'#d18a5b');
 if(i===4) set=room+woman(390,281,1.02,false,true)+man(873,292,1)+counter()+glass(false);
 const cams=['1;1.13;1.13','1.23;1;1','1;1.21;1.21','1.18;1;1','1.07;1.01;1.01'];
 const centers=[[785,305],[618,420],[800,300],[591,293],[680,310]];
 const [x,y]=centers[i];
 return svg(scenes[i][1],at(x,y,1,'<g>'+move('scale',cams[i],8)+view(-x,-y,1,set)+'</g>'));
}
export {cover,scene,scenes};
