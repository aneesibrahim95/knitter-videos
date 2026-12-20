// Original vector artwork for Knitter. Coordinates use a 1280 by 720 stage.
const group=(tr,body)=>'<g transform="'+tr+'">'+body+'</g>';
const at=(x,y,s,body)=>group('translate('+x+' '+y+') scale('+s+')',body);
const path=(d,c,edge='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const oval=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>';
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

const p=path,e=oval,r=box,g=group,A=at,I='#231f32',H='#152436',gold='#ffdf93',c=id=>'url(#'+id+')';
const defs='<defs>'+Object.entries({
 light:['#f39d62','#ffe4a0','#fff2bd'],sky:['#508994','#8fc9bf','#ffda93'],skin:['#803846','#c66845','#ffb35f','#ffdf9c'],chest:['#522637','#be5940','#f4ad6e'],cloth:['#102536','#125463','#23897d'],red:['#531f36','#933b38','#e68448'],hair:['#111d30','#272334','#482837'],metal:['#1d3543','#7b9b9e','#ffdc8d','#fff6c0','#ad6955'],wood:['#322337','#814536','#482739'],floor:['#613038','#e18a4c','#67333a'],fade:['#122838','#20374a','#345362']
}).map(([id,col])=>'<linearGradient id="'+id+'" x2="'+(id==='sky'?10:100)+'%" y2="'+(id==='sky'?100:4)+'%">'+col.map((s,i)=>'<stop offset="'+i/(col.length-1)+'" stop-color="'+s+'"/>').join('')+'</linearGradient>').join('')+
'<radialGradient id="flare"><stop stop-color="#fff7ba"/><stop offset="1" stop-color="#ffcc62" stop-opacity="0"/></radialGradient></defs>';
const anim=(type,v,d=8)=>'<animateTransform attributeName="transform" additive="sum" type="'+type+'" values="'+v+'" dur="'+d+'s" repeatCount="indefinite"/>';
const stroke=(d,col,w=2)=>p(d,'none',col,w);
const layer=(o,s)=>'<g opacity="'+o+'">'+s+'</g>';
const tween=(v,s,d=8)=>'<g>'+anim('translate',v,d)+s+'</g>';
const pivot=(x,y,z,s)=>A(x,y,1,'<g>'+anim('scale',z)+A(-x,-y,1,s)+'</g>');
const wrap=(label,s)=>'<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="'+label+'">'+defs+s+'</svg>';
function face(m,mode,live=true){
 const tense=mode==='tense',hurt=mode==='hurt',calm=mode==='calm';
 const hair=p('M-73 76 Q-78 17 -98 -28 C-139 -165 76 -175 84 -54 L42 -9 4 52Z',c('hair'));
 const bun=m?'':e(-108,-24,49,55,I)+e(-113,-27,41,47,c('hair'))+stroke('M-149 -22 Q-147 -61 -111 -67 M-141 -6 Q-109 -4 -91 -47','#433141',3)+stroke('M-90 -67 Q-156 -90 -157 -18','#8f5541',1);
 const skin=p('M-38 -92 Q49 -126 74 -66 Q83 -46 81 -29 L78 -17 Q79 -7 101 17 Q105 24 91 26 L83 27 Q79 30 85 38 L80 44 Q86 50 79 55 Q74 61 77 70 Q76 86 55 84 L-16 61 -65 18Z',c('skin'))+
 p('M-33 -37 Q-6 43 52 82 L4 71 -47 35Z','#aa4941')+
 p('M77 -50 L81 -29 78 -17 101 17 90 21 76 4 70 -18Z','#ffcd7f')+
 stroke('M74 -63 Q83 -39 78 -17 Q80 -5 101 17 Q105 24 89 26',gold,2.8)+
 p('M64 23 Q68 18 77 25 Q74 22 63 26','#743631')+
 p('M11 14 Q42 8 58 17 Q52 37 18 36Z','#ee9059')+
 (m?p('M-28 13 Q-15 56 32 65 Q58 63 73 57 L79 51 Q85 86 67 95 Q48 102 9 82 L-30 57 -44 21Z','#342433')+p('M21 51 Q52 28 77 32 L85 40 Q56 35 21 55','#352132'):'');
 const lids=p('M17 -17 Q39 -34 69 -17 Q47 -28 17 -17','#aa5741')+
 p('M18 -5 Q39 -26 65 -7 L70 -2 Q43 8 18 -5','#fff0c8')+
 e(54,-7,10,10,'#673322')+e(56,-7,7.5,9,I)+e(59,-11,2.7,2.7,'#fff')+
 p('M8 -13 Q17 -8 22 -11 Q44 -29 70 -2 Q47 -23 20 -4Z',I)+
 stroke('M24 0 Q43 8 66 -1','#843c39',1.3)+
 (hurt?stroke('M25 1 Q42 9 65 1','#fffcda',2.4)+e(32,5,3,2,'white'):'');
 const eyes=p(mode==='rest'?'M10 -27 Q41 -41 65 -29 L63 -26 Q32 -33 10 -27':tense?'M6 -37 Q23 -41 67 -23 L70 -18 Q30 -27 6 -37':hurt?'M5 -24 Q20 -35 40 -32 Q56 -35 68 -53 Q71 -29 45 -26 Q22 -29 5 -24':'M5 -30 Q37 -44 67 -31 L68 -26 Q31 -36 5 -30',I,I,m?3:1)+
 '<g>'+(live&&mode==='rest'?'<animateTransform attributeName="transform" type="scale" values="1 1;1 .05;1 .05;1 .8;1 1" keyTimes="0;.19;.68;.72;1" dur="8s" repeatCount="indefinite"/>':live?'<animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .07;1 1;1 1" keyTimes="0;.43;.453;.48;1" dur="'+(m?5.9:7.8)+'s" repeatCount="indefinite"/>':'')+lids+'</g>'+
 (hurt?A(32,live?5:27,1,'<g>'+(live?anim('translate','0 0;0 0;0 0;0 3;-1 13;-3 26;-4 36;-4 43')+'<animate attributeName="opacity" values="0;0;.3;1;1;1;.8;0" dur="8s" repeatCount="indefinite"/>':'')+p('M0 0 Q-10 14 -1 15 Q7 14 0 0','#ffefbe99')+e(-2,11,1.4,2,'#fff9cb')+'</g>'):'')+
 (!m?e(77,-36,4.8,6,'#ae2233')+e(76,24,2.6,2.6,'#fff6ae'):'');
 const mouth=A(0,44,1,'<g>'+(live&&(mode==='speaking'||hurt)?anim('scale','1 1;1 1;1 1;1 1.5;1 .7;1 1.4;1 1;1 1.6;1 1;1 1'):'')+
 p('M48 8 Q60 -6 84 -7 L79 0 Q83 8 71 10 Q61 10 48 8',m?'#a65043':'#ab3440')+
 p(hurt?'M45 9 Q61 -6 81 -1 Q67 2 45 9':'M47 7 Q59 0 80 -1 Q64 4 47 7',I)+stroke('M67 6 L75 5','#ef956e',1.7)+'</g>');
 const crown=m?p('M-84 29 Q-126 -12 -102 -70 Q-116 -103 -67 -108 Q-43 -142 10 -125 Q61 -139 86 -103 Q103 -115 103 -95 Q99 -62 44 -66 L7 -66 Q12 -29 -19 -17 L-23 20 -37 11 -53 43Z',c('hair'))+stroke('M-91 -81 Q-61 -104 -24 -96 Q36 -79 70 -105','#54323a',4):
 p('M-89 36 Q-127 -80 -43 -116 Q16 -140 68 -88 Q41 -89 16 -57 Q-14 -13 -59 -8 L-66 40Z',c('hair'))+
 stroke('M-102 -18 Q-72 -103 34 -100 M-91 -16 Q-55 -78 18 -84 M-72 -9 Q-28 -31 -11 -56','#52313b',2)+stroke('M72 -69 Q59 -90 18 -70 Q-37 -45 -13 32','#452538',2);
 const ear=e(-40,2,17,25,'#c56b51')+stroke('M-50 -1 Q-43 -22 -32 -1 Q-44 -3 -40 12','#813849',3)+
 (m?'':A(-40,23,1,'<g>'+(live?anim('rotate','0;4;-2;1;0',4):'')+e(0,0,6,6,gold)+stroke('M0 6 V16',gold)+p('M-12 24 Q0 3 12 24Z','#e6a548',gold,1.6)+many(5,j=>e(j*5-10,27,2.3,3,'#fff4b0'))+'</g>'));
 return bun+hair+skin+eyes+mouth+crown+ear;
}
function person(m,mode,angle,live=true){
 const body=p('M-73 11 L-86 112 -131 150 29 217 38 155 Q-2 112 30 56Z',c('chest'))+
 p('M-65 35 Q-21 96 18 102 L25 65Z','#74333b')+
 p('M-87 106 Q-162 127 -183 209 L-198 525 114 525 99 310 Q113 239 44 168 L4 110 Q-33 142 -87 106Z',c(m?'red':'cloth'))+
 (m?p('M-80 91 L-114 116 7 210 14 160 47 184 31 135Z','#b8543f','#612335',2)+stroke('M18 175 Q65 249 57 397','#682f39',3)+e(46,259,4,4,gold):
 stroke('M-66 115 Q-30 153 55 192 L19 136','#f2b857',3)+p('M-87 106 Q-62 165 99 282 L90 327 Q-76 202 -124 127Z','#d28442')+stroke('M-115 122 Q-35 205 95 310',gold,5)+stroke('M-94 114 Q-36 193 91 289','#f6c577',2))+
 p('M-126 159 Q-191 213 -162 353 L-72 366 Q-20 175 -126 159',m?'#752e3b':'#173948')+
 stroke('M-161 306 Q-167 172 -122 172',m?'#a94a40':'#22616a',4);
 return '<g>'+(live?anim('translate',mode==='rest'?'0 2;0 -7;0 -8;0 -4;0 3':'0 0;0 -2;0 0',mode==='rest'?8:4):'')+body+'<g>'+(live?anim('rotate',angle):'')+face(m,mode,live)+'</g></g>';
}
const place=(x,y,s,flip,b)=>A(x,y,s,g('scale('+(flip?-1:1)+' 1)',b));
function palm(x,y,size){
 return A(x,y,size,p('M-20 623 Q84 206 0 0 Q112 202 9 630Z','#275b63')+many(7,i=>g('rotate('+(i*37-113)+')',p('M0 0 Q150 -145 289 26 Q238 -3 219 -3 L202 -27 L209 -4 L152 -31 L135 -60 L138 -32 Q98 -56 0 0','#33686b'))));
}
function outside(){
 return r(-180,-80,1650,900,c('sky'))+e(755,285,485,365,c('flare'))+
 p('M-100 430 Q55 255 238 361 Q591 255 791 337 Q920 266 1440 334 V750 H-100Z','#66998d')+
 many(16,i=>e(i*93,409+Math.sin(i*19)*13,83,64,'#417a73'))+
 r(355,449,613,193,'#cb8760')+p('M277 459 L411 373 841 373 1026 459Z','#844841')+
 many(40,i=>stroke('M'+(413+i*11)+' 374 l'+(i*8-148)*.85+' 83','#b56547',3))+
 r(273,456,758,11,I)+many(5,i=>r(392+i*116,485,67,105,'#ffd589',3)+r(417+i*116,484,6,113,I))+
 palm(143,95,.86)+palm(1034,46,.72)+
 tween('0 0;-19 95',many(39,i=>many(9,j=>stroke('M'+(i*38+j%2*9)+' '+(j*95-100+i*29%59)+' l-6 24','#e1fff99c',1.5))),.48);
}
function windowRoom(late=false){
 return outside()+(late?layer(.27,r(0,0,1280,565,'#34546f')):'')+r(-40,-5,250,744,c('light'))+r(1070,-5,300,744,c('light'))+
 many(5,j=>r(j*217+202,0,18,577,c('wood'))+r(j*217+218,0,3,574,gold))+
 many(4,j=>r(200,116+j*119,874,6,'#5c4136'))+
 r(190,0,900,26,c('wood'))+r(0,540,1280,240,'#d49864')+r(185,529,913,26,c('wood'))+
 A(1176,130,1,e(0,0,77,77,c('wood'))+e(0,0,68,68,'#ffebbc')+many(12,j=>g('rotate('+j*30+')',r(-2,-60,4,10,I)))+stroke(late?'M-44 0 H0 V-49':'M-44 13 L0 0 V49',I,5)+e(0,0,6,6,I))+
 r(0,352,189,15,c('wood'))+many(3,j=>r(6+j*59,266,48,86,'#f6e0af',6)+r(5+j*59,261,50,11,'#794135',3)+r(6+j*59,291,48,18,'#a65040'))+
 A(636,0,1,e(0,164,279,242,c('flare'))+r(-3,-5,6,111,I)+e(0,139,37,30,'#fffbd1')+p('M-102 144 Q-79 92 -21 86 L-17 62 H17 L21 86 Q79 92 102 144Z',c('red'))+e(0,144,102,8,'#fffab8'));
}
const cups=(x,y,s)=>A(x,y,s,many(4,i=>A(0,-i*14,1,p('M-101 -33 L-79 -4 Q0 12 79 -4 L101 -33Z',c('metal'),I,2)+e(0,-33,101,8,'#f7deb0'))));
const mug=(x,y,s)=>A(x,y,s,p('M-28 -89 L-21 0 Q0 8 21 0 L28 -89Z',c('metal'),I,2)+e(0,-89,28,6,'#314150')+stroke('M-28 -89 Q-4 -74 28 -89',gold,3));
function table(){
 return r(-10,563,1300,165,c('floor'))+r(0,659,1280,70,c('wood'))+r(0,656,1280,5,gold)+
 many(4,j=>stroke('M0 '+(578+j*21)+' H1280','#834435',2))+cups(224,620,1.12)+
 A(1070,600,1,r(-99,-97,198,97,c('metal'),18)+e(0,-99,110,11,'#fff1b5')+r(-23,-128,46,25,I,6));
}
const leaves=(x,y,z)=>A(x,y,z,many(7,i=>g('rotate('+(i*24-80)+')',p('M0 0 Q-58 -109 0 -186 Q61 -100 0 0','#173d44')+stroke('M0 0 Q-7 -75 0 -164','#366464',3))));
const motes=()=>tween('0 14;36 -25;0 14',many(46,i=>e(i*149%1280,i*231%718,i%3+1,i%3+1,'#fff3bd6b')),9);
const stillM=(x,y,z,angle,mode='tense')=>place(x,y,z,true,person(true,mode,angle));
const stillW=(x,y,z,angle,mode='speaking')=>place(x,y,z,false,person(false,mode,angle));
function veranda(){
 return outside()+r(0,0,1280,46,c('wood'))+many(18,j=>p('M'+(j*74-4)+' 26 l74 0 -6 35 -31 18 -35 -18Z','#853a35',I,2))+
 many(3,i=>r(48+i*561,74,56,537,c('wood'))+r(24+i*561,64,104,44,c('wood')))+
 r(0,516,1280,217,c('wood'))+r(0,505,1280,14,'#e99c5c')+many(17,i=>r(i*81,555,39,169,'#538887',15))+
 leaves(141,622,1.2)+leaves(1149,609,1.5);
}
function fore(){return leaves(34,771,1.19)+leaves(1280,762,.93)}
function shoulder(right){
 return place(right?1280:0,0,1,right,p('M-58 -60 Q267 -10 162 274 Q130 393 224 412 Q424 463 416 800 H-50Z',c('hair'))+
 p('M-48 410 Q78 500 212 406 Q450 482 465 764 H-50Z',c(right?'red':'cloth'))+stroke('M210 403 Q407 463 446 663',right?'#dc8755':'#459686',6));
}
const scenes=[
 ['h_10','എന്നെ കെട്ടിയത് തെറ്റായോ?','The question'],
 ['k_06','ഇന്നെങ്കിലും ഈ പാത്രങ്ങളൊക്കെ ഒന്ന് കഴുകിവെക്കാമോ മനൂ?','At the sink'],
 ['f_06','പക്ഷേ മനു മനസ്സിൽ എന്ത് ചെയ്യുകയാണെന്നറിയാമോ?','The reply forming'],
 ['r_14','അതവിടെ നിർത്തി മനു പതുക്കെ ശ്വാസമെടുത്തു വിട്ടു.','The pause'],
 ['r_19','നീ ചെയ്തോളാമെന്ന് പറഞ്ഞാലും അത് ചെയ്തോന്ന് ഞാൻ തന്നെ നോക്കണ്ടേ?','Back at nine']
];

// Action inserts share the same table, crockery and shirt colours.
function cut(first,second,at){
 const times="0;"+at+";1";
 const shot=(frames,art)=>'<g><animate attributeName="opacity" calcMode="discrete" values="'+frames+'" keyTimes="'+times+'" dur="8s" repeatCount="indefinite"/>'+art+'</g>';
 return shot("1;0;0",first)+shot("0;1;1",second);
}
function insert(){
 const back=windowRoom()+table();
 const arm=p('M1080 215 Q1000 263 879 321 L739 381 Q686 352 628 377 L598 405 Q591 433 633 468 L672 500 Q750 499 806 462 L1140 389Z',c('chest'))+
 p('M983 234 L1201 84 1290 310 1060 420Z',c('red'),I,3)+p('M980 238 L1020 212 1093 410 1053 423Z','#ee9454');
 const clutch=mug(618,558,2.48)+
 p('M727 425 Q669 381 611 398 L556 420 Q542 437 567 447 L604 440 L584 518 666 535 Q744 507 737 430Z',c('skin'))+
 many(4,j=>A(559+j*6,441+j*24,1,p('M107 -3 Q80 -10 5 -4 Q-13 3 -1 16 Q27 25 101 23',c('skin'),'#9e4c3b',2)+e(13,7,11,6,'#ffd49a')))+
 stroke('M651 414 Q679 400 704 438','#a95542',3);
 const drop='<g><animateTransform attributeName="transform" type="translate" values="0 -135;0 -107;0 16;0 16;0 16" keyTimes="0;.1;.23;.3;1" dur="8s" repeatCount="indefinite"/>'+arm+clutch+'</g>';
 return pivot(652,463,'1.6;1.79;1.79',back+drop);
}
function listening(){
 return pivot(552,290,'1.03;1.03;1.03;1.12',windowRoom(true)+layer(.43,r(0,0,1280,720,'#ffdea1'))+stillW(504,311,1.96,'0;1;2;-1;0','speaking')+shoulder(true));
}
function scene(i){
 let s;
 if(i===0)s=pivot(645,320,'1;1.05;1.13;1.16',windowRoom()+layer(.44,r(0,0,1280,720,'#f6ce8f'))+stillW(479,311,2.21,'8;7;0;-3;-3','hurt')+motes()+tween('0 0;64 0;96 0',shoulder(true)));
 if(i===1)s=pivot(620,484,'1.08;1.06;1;1',windowRoom()+stillW(337,294,.96,'10;8;-3;-4;-3')+stillM(938,266,1.01,'12;14;9;0;-6')+table()+mug(710,609,1.25)+fore());
 if(i===2)s=pivot(727,328,'1;1.03;1.19;1.21',windowRoom()+layer(.39,r(0,0,1280,720,'#f2915a'))+stillM(884,325,2.17,'11;6;-4;-9;-4')+tween('0 0;-60 0;-124 0',shoulder(false))+motes());
 if(i===3)s=pivot(703,309,'1.32;1.17;1.06;1',veranda()+stillM(841,283,1.38,'17;13;3;1;6;9','rest')+r(0,680,1300,60,c('wood'))+leaves(0,740,1.65));
 if(i===4)s=pivot(644,306,'1;1.04;1.12',windowRoom(true)+stillW(392,304,1.09,'6;1;-4;-2;-1')+stillM(873,295,1.16,'3;1;1;8;1','calm')+table()+mug(612,607,1)+motes()+fore());
 if(i===1)s=cut(insert(),s,.275);
 if(i===4)s=cut(listening(),s,.52);
 return wrap(scenes[i][1],s);
}
function cover(){
 const text=(s,y,size,f)=>'<text x="48" y="'+y+'" font-size="'+size+'" font-family="Noto Sans Malayalam,Nirmala UI,sans-serif" font-weight="900" textLength="570" lengthAdjust="spacingAndGlyphs" stroke="#142335" stroke-width="10" paint-order="stroke" fill="'+f+'">'+s+'</text>';
 return wrap('എന്നെ കെട്ടിയത് തെറ്റായോ?',r(0,0,1280,720,c('light'))+e(825,343,545,525,c('flare'))+p('M0 0 H773 L708 720 H0Z',c('fade'))+
 place(977,334,2.94,true,g('rotate(-5)',person(false,'hurt','0',false)))+
 text('എന്നെ കെട്ടിയത്',321,83,'#fff5d8')+text('തെറ്റായോ?',473,118,'#ffd467'));
}
export {cover,scene,scenes};
