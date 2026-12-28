const paper='#fff1c9',ruby='#921d38',brass='#f5b445',brown='#4d2224';
const attrs=(a)=>'opacity="'+a+'"';
const pos=(x,y,s)=>place(x,y,1,false,s);
const rot=(a,s)=>wrap('rotate('+a+')',s);
const bloom=(x,y,r,c)=>place(x,y,r/10,false,rep(9,i=>rot(i*40,E(0,-5,4,5,c)))+C(0,0,6,'#ffe486',attrs(.55))+C(0,0,3,'#d87214'));
function decorDefs(){
 return '<defs>'+lg('redfloor',['#b54831','#701931'])+lg('velvet',['#c14536','#851627'])+
 lg('goldSilk',['#fff2b5','#d58630'])+lg('wallGold',['#663429','#e7a059'])+lg('sofa',['#ffdc92','#cc8554'])+
 lg('chair',['#7a2c27','#3b2022'])+lg('curtain',['#ab123c','#641631'])+
 '<radialGradient id="shine"><stop stop-color="#fffbd3"/><stop offset=".28" stop-color="#ffd765" stop-opacity=".58"/><stop offset="1" stop-color="#ffb32c" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="shade"><stop offset=".45" stop-color="#542637" stop-opacity="0"/><stop offset="1" stop-color="#43162c" stop-opacity=".45"/></radialGradient></defs>';
}
function lights(x,y,w,h,n){
 const point=i=>[x+w*i/n,y+4*h*(i/n)*(1-i/n)];
 return L('M'+x+' '+y+'q'+w/2+' '+2*h+' '+w+' 0','#442538',3)+rep(n-1,i=>{
  const [cx,cy]=point(i+1);
  return pos(cx,cy,L('M0 0v10',brown,3)+C(0,13,27,'url(#shine)')+E(0,14,5,7,'#fff9cb'))});
}
const gar=(x,y,w,h,n)=>rep(n+1,i=>bloom(x+w*i/n,y+4*h*i/n*(1-i/n),w/n*.78,i%7<2?'#ef5b18':'#ffb519'));
function plants(x,y,k){
 return place(x,y,k,false,rep(17,i=>rot(-78+i*9.5,P('M0 2Q-27 -48 0 -107Q25 -45 0 2',i%2?'#135347':'#267457')+L('M0 2V-91','#82a253',2)))+
 rep(11,i=>bloom(Math.sin(i*3.8)*71,-45+(i%4)*15,17,i%2?'#ff9a16':'#ffcf46'))+P('M-63 0H63L49 89H-49Z','#a53f2d')+R(-71,-6,142,23,'url(#goldSilk)',6)+L('M-46 70H46',brass,6));
}
function veranda(){
 return decorDefs()+R(0,0,1080,1080,'#ffe6bd')+
 R(0,0,1080,484,'#ffc989')+E(520,476,535,365,'#ffdb9d')+
 rep(2,i=>place(i?1080:0,0,1,!!i,
   family.palm(46,301,1.12,'#9ca472')+family.palm(198,448,.84,'#819368')+
   rep(7,j=>C(j*55,500+29*Math.sin(j*5),76,j%2?'#326c5d':'#528368'))+
   R(146,103,43,570,'#8f593d')+R(147,120,10,541,'#b37b51')+
   R(128,141,77,35,'#754932',4)+P('M90 125H241L185 160H135Z','#79432c')))+
 R(0,0,1080,94,'#482f2e')+
 rep(31,i=>pos(i*36-12,0,P('M0 0L-12 71Q4 89 24 72L34 0','#a9583c')+L('M5 1L-4 66','#c6784d',7)))+
 P('M0 87H1080V140Q540 280 0 140Z','#52352c')+
 R(0,0,1080,110,'#442b2a',0,attrs(.46))+
 lights(0,86,1080,145,27)+
 R(0,624,1080,456,'#c87551')+
 P('M175 646H913L1070 955H10Z','#a85741')+
 rep(4,i=>L('M0 '+(681+i*79)+'H1080','#854337',2,attrs(.26)))+
 plants(59,602,.74)+plants(1020,602,.74);
}
function settee(){
 return E(540,852,449,48,'#6b342d',attrs(.42))+
 rep(2,i=>pos(169+i*709,748,R(0,-16,30,118,'#563128',6)))+
 R(108,527,864,225,'#572f28',61)+R(120,539,840,208,'#194b49',45)+
 rep(3,i=>R(135+i*272,550,266,164,'#28605a',28)+R(143+i*272,558,250,148,'none',24,'stroke="#799376" stroke-width="3"'))+
 R(107,688,866,72,'#1c4847',22)+R(108,686,864,49,'#427c6b',22)+
 R(119,749,842,28,'#61372a',8)+
 rep(2,i=>pos(i?944:82,596,R(0,0,54,177,'#61392a',18)+R(-11,-2,76,32,'#945538',12)+L('M-3 5H56','#bc8053',4)));
}
function backPerson(id,x,y,k,flip,j){
 const m=people[id],s=m.skin;
 return place(x,y,k,flip,wrap('rotate('+(j?4:1)+' 0 279)',
  L('M-139 220L-224 433L-141 511',s,59)+L('M-124 207L-187 318',m.shirt,92)+
  L('M145 220L207 387L132 471',s,61)+L('M127 208L185 327',m.shirt,89)+
  torso(id,flip,{nod:j?1:4,smile:true,look:[-6,0]})));
}
const seatOld=portraitSeat;
function festiveTitle(n){
 const familyNames=['പ്രദീപ്','അഞ്ജു','റീന','നസീറ','ജോസ്','അലൻ','മനു','വിവേക്','അരുൺ','നിഖിൽ','ഫൈസൽ','ലീല ടീച്ചർ','ബിന്ദു','രാജൻ','അർജുൻ','രാഹുൽ','ജിതിൻ','പച്ചവീട്','ചുവന്ന വീട്'];
 const main=n===18?'പച്ച വാതിലുള്ള വീട്':n===19?'ചുവന്ന വാതിലുള്ള വീട്':n===8?heads[n-1]:familyNames[n-1];
 const line=[8,18,19].includes(n)?'Knitter':'and Family';
 return title(540,97,main.length>16?49:71,'#fff2cb',main)+
 '<text x="540" y="158" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="bold" font-size="41" fill="#ffce7c">'+line+'</text>';
}
function groupPhoto(n){
 const [,list]=pages[n-1],N=list.length;
 const back=N===6?[1,4]:N===5?[1,3]:N===4?[0,2]:[];
 if([1,3].includes(n))back.splice(0,2,2);
 if(n===4)back.splice(0,2,1);
 if(n===13)back.splice(0,2,1,3);
 if(n===14)back.splice(0,2,1,2);
 const front=list.map((_,i)=>i).filter(i=>!back.includes(i));
 const bx=back.map((_,j)=>540+(j-(back.length-1)/2)*(back.length===2?(n===13||n===14?205:248):230));
 if(back.length===1)bx[0]=524;
 if(n===4)front.splice(0,3,0,2,3);
 const fx=front.map((_,j)=>540+(j-(front.length-1)/2)*(front.length===2?421:front.length===4?204:237));
 const label=(x,y,k,txt)=>'<text x="'+x+'" y="'+y+'" font-size="'+k+'" font-family="K" font-weight="900" fill="#ffeec5" text-anchor="middle">'+txt+'</text>';
 const peopleBehind=back.map((i,j)=>backPerson(list[i],bx[j],n===13||n===14?344:358,back.length===2?(n===13||n===14?.46:.51):.495,j>=back.length/2,j)).join('');
 return styleDefs(palettes[0])+veranda()+festiveTitle(n)+peopleBehind+settee()+
 front.map((i,j)=>seatOld(list[i],fx[j],back.length?(front.length===4?.413:front.length===2?.467:.478):front.length===2?.568:.527,j>=front.length/2,j)).join('')+
 R(0,back.length?889:913,1080,back.length?191:167,'#1c3e3c')+R(0,back.length?888:912,1080,3,'#e49a5b')+
 (back.length?label(76,921,21,'പിന്നിൽ')+label(76,961,21,'മുന്നിൽ')+back.map((i,j)=>label(bx[j],921,28,people[list[i]].name)).join(''):'')+
 front.map((i,j)=>label(fx[j],back.length?961:962,back.length?29:35,people[list[i]].name)).join('')+
 now[n-1].map((line,i)=>title(540,(back.length?1011:1007)+i*(back.length?42:46),back.length?30:34,'#ffcf8b',line)).join('');
}
function cake(){
 return E(0,5,64,9,'#9d4b37',attrs(.32))+L('M-48 0L-41 -62M48 0L41 -62','#60342c',10)+R(-70,-68,140,14,'#834831',6)+E(0,-69,71,11,'#c6804c')+
 E(0,-77,51,9,'#f8ffeb')+R(-44,-118,88,40,'#914338',5)+R(-44,-101,88,6,'#ffd6a0')+R(-44,-119,88,15,'#fff3d8',7)+
 rep(6,i=>C(-37+i*14.6,-108,7.5,'#fff3d8'))+E(0,-119,44,7,'#fff8d8')+
 rep(5,i=>C(-32+i*16,-122,5,'#cd3c37'))+L('M-16 -145l9 -8v24M5 -154v25M23 -154L6 -142L23 -129','#bc393c',6);
}
if(index==='00'){
 let scene=gathering();
 display(scene+place(535,752,1.58,false,cake()));
}
if(index.startsWith('F'))display(groupPhoto(+index.slice(1)));
