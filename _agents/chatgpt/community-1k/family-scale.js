const n=+index.slice(1);
const setting=styleDefs(palettes[0])+room;
const titles=['','പ്രദീപ്','അഞ്ജു','റീന','നസീറ','ജോസ്','അലൻ','മനു','വിവേകും നീതുവും','അരുൺ','നിഖിൽ','ഫൈസൽ','ലീല ടീച്ചർ','ബിന്ദു','രാജൻ'];
const heading=n===8?title(540,85,43,cream,titles[n])+title(540,135,25,g,'Knitter'):
 banner.replace('പ്രദീപ്',titles[n]).replace('font-size="82"', 'font-size="'+(n===12?60:n===11?68:77)+'"');
const sofa=feet+linen.replaceAll('#bb5d49','#576799').replaceAll('#f2ae7b','#dcd6e3').replaceAll("url(#armLight)","url(#linenArm)").replaceAll("url(#seatTop)","url(#linenSeat)")+E(540,655,383,31,'#664055',o(.18));
const textile='<defs>'+lg('linenArm',['#fff9e9','#e7bd97'],.55,.92)+lg('linenSeat',['#fff5da','#d6a37c'])+'</defs>';

const shade='#351938',fade=o(.18);
const stool=(x,y,w)=>E(x,y+128,w,14,shade,o(.27))+R(x-w,y,2*w,128,'#577298',34)+R(x-w-3,y-14,2*w+6,60,'#94acc9',28)+L('M'+(x-w+10)+' '+(y+36)+'q'+(w-10)+' 12 '+(2*w-20)+' 0','#cbd7e6',3);
const legsFor=(m,slant,bend)=>{
 const s=m.skin,c=m.shirt,d=m.skirt,edge=m.trim,child=m.age<.8;
 /*LEGS*/
 const seatedCloth=child?lower:edge?
  lower.replace('#fff3da','none').replace('M-96 6Q-45 13 1 -5Q53 10 113 4Q52 37 2 13Q-76 44 -96 6','M-121 -39Q-41 -6 121 -48Q28 7 -121 -39'):
  lower.replace('M-162 -127H162L136 -16Q0 -65 -136 -16Z','M-151 -118Q-20 -105 149 -120L136 -16Q0 -65 -136 -16Z');
 return wrap('translate('+bend+' 0) skewX('+slant+')',shoes+seatedCloth);

};
// Wrist targets in the local sitting pose. Each side is posed separately.
// Elbow and wrist positions. The hand extends from the wrist in the final direction.
const poses={
 elbow:[224,-125,328,-57],tuck:[203,-109,65,-64],high:[210,-150,189,-326],
 offer:[226,-115,335,-111],lap:[191,-103,46,-30],relaxed:[193,-98,70,-25],
 fold:[185,-122,13,-100],knee:[205,-102,132,23],across:[178,-109,8,-145],
 waist:[222,-115,82,-90],drop:[204,-86,211,76],hi:[226,-146,270,-313],
 tell:[222,-111,340,-186],listen:[169,-123,98,-305],touch:[245,-207,373,-265],
 reach:[197,-105,321,-42],clasp:[171,-125,36,-43],mug:[212,-97,100,-187],
 turn:[199,-111,48,-209],heart:[193,-110,56,-219],page:[207,-107,119,-83],
 throw:[207,-148,264,-273],palm:[177,-122,36,-129],rest:[245,-151,340,-95]
};
function fingersAt(x,y,angle,v,skin,child,hold){
 const form=hold?'M-9 -19Q17 -24 38 -21Q57 -20 55 -10Q62 -2 56 5Q54 21 38 21L-7 19Z':
 'M-6 -19Q14 -23 29 -20L66 -12Q80 -9 76 -2Q84 6 74 10Q72 17 63 17Q58 25 35 22Q13 23 -6 17Z';
 const lines=hold?'M31 -10L52 -8M30 0L55 2M27 10L49 12':'M37 -6L74 -2M38 3L72 9M34 11L61 17';
 return at(x,y,angle,wrap('scale('+(child?.8:1)+' '+(v*(child?.81:1))+')',
  P(form,skin)+L(lines,'#6f292b',2.7,o(.53))+L('M3 8Q23 34 44 29',skin,14)+L('M13 18Q25 28 43 25','#723335',2,o(.38))));
}
function sitter(id,x,y,k,flip,lean,slope,left,right,tilt=0,eyes=[-3,0],prop=''){
 const m=people[id],s=m.skin,edge=m.trim,c=m.shirt,child=m.age<.8,key='photo'+id;

 // Reuse the album's original facial expressions and native head geometry.
 let base=torso(id,flip,{smile:!['kj','viv','achan'].includes(id),look:eyes,nod:tilt,lid:.1,brow:.3});
 if(['son','sib'].includes(id))base=base.replace(/<path d="M-52 40Q-20 60[^>]*>/,'');
 const upper=(['kj','ka','kl'].includes(id)?P('M-182 248H160L179 550H-178Z',c):'')+base;
 const arms=(v,mode)=>{
  if(mode==='support')return L('M140 -285L219 -134',c,82);

  let [ex,ey,wx,wy]=poses[mode];
  if(mode==='rest'){
   // Position the palm just inside the upholstered end of the sofa.
   const side=v*(flip?-1:1);
   const distance=(side<0?x-109:971-x)/k;
   if(distance<210){ex=188;ey=-119;wx=distance+20;wy=-7}
   else {ex=220;ey=-155;wx=distance-24;wy=-84}
  }
  if(mode==='knee'){
   const aim=v*knee+75;
   ex=child?165:178;ey=-119;wx=aim+(ex-aim)*.32;wy=-27;
  }
  if(mode==='drop'){ex=191;ey=-105;wx=171;wy=44}
  if(id==='viv'&&mode==='tell'){wx=302;wy=-213}
  if(id==='son'&&mode==='tell'){wx=266;wy=-196}
  if(id==='leela'&&mode==='hi'){ex=168;wx=129;wy=-302}
  if(id==='alan'&&mode==='clasp'){ex=126;ey=-138;wx=18;wy=-40}
  if(id==='meera'&&mode==='reach'){ex=190;wx=282;wy=-104}
  if(id==='sur'&&mode==='mug'){wx=88;wy=-183}
  const start=v*(child&&['min','malu'].includes(id)?78:137);
  const a=v*ex,b=v*wx,rot=Math.atan2(wy-ey,b-a)*180/Math.PI;
  const length=Math.hypot(wy-ey,b-a),w=child?24:30,ax=start+(a-start)*.46,ay=-290+(ey+290)*.46;
  const grip=mode==='mug'||mode==='page'||mode==='throw';
  const fore=at(a,ey,rot,P('M0 '+(-w)+'Q'+length*.42+' '+(-w-1)+' '+length+' '+(-w*.61)+'v'+(w*1.22)+'Q'+length*.55+' '+(w+1)+' 0 '+w+'Z',s)+
   (!child&&edge?L('M'+(length-23)+' -22v44',g,10)+L('M'+(length-37)+' -23v46',g,5):''));
  return L('M'+start+' -287L'+a+' '+(ey+4)+'L'+b+' '+(wy+4),shade,w*1.8,o(.19))+
   L('M'+start+' -290L'+a+' '+ey,s,2*w)+
   L('M'+start+' -290L'+ax+' '+ay,c,child?66:83)+
   at(ax,ay,Math.atan2(ay+290,ax-start)*180/Math.PI,L('M18 -26V26',cream,4,o(.55)))+
   fore+fingersAt(b,wy,rot,v,s,child,grip);
 };
 const mugSign=left==='mug'?-1:1;
 const item=prop==='flower'?pos(76,-210,L('M0 43L-11 -69','#495938',7)+P('M-5 -15Q-54 -10 -48 -51Q-6 -47 -5 -15','#648456')+bloom(-10,-75,43,'#ffcd35')):
 prop==='tea'?pos(mugSign*77,-219,R(-42,-30,84,78,'#fff6db',13)+E(0,-29,42,9,'#a44b24')+L('M-39 15H39','#bd7135',6)):
 prop==='book'?P('M-139 -188L0 -157L139 -188L114 -61L0 -31L-114 -61Z','#8d3c43')+P('M-132 -199Q-38 -203 0 -166Q42 -204 132 -199L116 -93Q44 -98 0 -62Q-45 -97 -116 -93Z','#fff0ce')+L('M0 -166V-63','#cca565',5):
 prop==='plane'?pos(258,-308,P('M-98 -74L138 -15L-44 27L-66 -17Z','#f8fbff')+P('M-66 -17L138 -15L-21 -5L-44 27Z','#96bfeb')):'';
 // Keep a single intact episode drawing. Only contour the outer clothing below the jaw.
 const w=child?139:166;
 const outline='M-430 -390H430V145H146Q'+w+' 175 '+w+' 305L'+(w-16)+' 435H-'+(w-16)+'L-'+w+' 305Q-'+w+' 175 -146 145H-430Z';
 const trunk=wrap('translate(0 -515)','<clipPath id="'+key+'">'+P(outline,'white')+'</clipPath><g clip-path="url(#'+key+')">'+upper+'</g>');
 const posed=wrap('rotate('+lean+' 0 -104)',trunk);
 // A foreshortened lap connects the leaning torso to the displaced knees.
 const knee=child?5:Math.round(32+slope*2.5);
 const lapShade=child?'':P('M-156 -122Q-115 -97 144 -121L'+(knee+134)+' -60L'+(knee-120)+' 3Q-177 -17 -156 -122',m.skirt)+
 pos(knee,0,(edge?
 P('M-141 -53Q-75 -123 74 -87Q140 -83 147 -35L136 22Q-6 4 -125 34Z',m.skirt)+
 P('M-136 -42Q-66 -111 92 -76Q9 -88 -63 -32L81 -50Q24 -6 -111 -7Z','#fff',o(.14))+
 L('M-107 23Q-54 -3 75 -11',shade,7,o(.13)):
 rep(2,u=>pos(u?69:-69,0,P('M-63 4Q-94 -102 5 -102Q87 -93 62 5Q-11 -17 -63 4Z',m.skirt)+
 P('M-60 -28Q-59 -106 30 -87L54 -62Q-3 -79 -60 -28','#fff',o(.14))+L('M-41 -1Q-4 -14 46 1',shade,8,o(.26))))));
 const shadow=E(x+(flip?-1:1)*k*(knee+5*slope),y+k*(child?337:edge?367:352),k*143,k*19,shade,o(.22));
 return shadow+place(x,y,k,flip,posed+wrap('scale(.91 1)',pos(knee,0,legsFor(m,slope,0))+lapShade)+
 wrap('rotate('+lean+' 0 -104)',item+arms(-1,left)+arms(1,right)));
}
// One common scale across the album. The seat and foot planes determine vertical placement.
const sizeGroups=[
 [.595,'vin saji shaf joe manu viv arun nik fai anoop sur dxb aj'],
 [.578,'anj reena naz lisy meera nee g4w asha saj daughterD bindu blr'],
 [.56,'achan mother gran umma g4m father6 mother6 leela lee raj'],
 [.55,'anna ammu'],[.565,'kj ka kl'],
 [.415,'alan son'],[.377,'malu min daughter sib']
];
const sizes=Object.fromEntries(sizeGroups.flatMap(([k,names])=>names.split(' ').map(id=>[id,k])));
function S(id,x,flip,...pose){
 const k=sizes[id];
 if(!k)throw Error('Missing scale for '+id);
 const foot={ka:878,leela:877,aj:879}[id]||858;
 const y=({malu:739,min:625,alan:651,daughter:653,son:734,sib:745})[id]||
   Math.round(foot-k*(people[id].trim?369:354));
 return sitter(id,x,y,k,flip,...pose);
}
const scenes=[
 null,
 ()=>fatherPose(dad)+mother+granny+boy+fatherPose(embrace)+contact,
 ()=>S('vin',407,false,5,8,'knee','clasp',0)+S('anj',671,true,5,-6,'relaxed','tuck',2)+S('achan',167,false,1,-4,'waist','knee',4)+S('mother',920,true,7,3,'fold','clasp',1)+stool(539,726,102)+S('malu',539,false,-3,9,'knee','hi',-7),
 ()=>S('saji',196,false,1,5,'rest','heart',3)+S('reena',451,true,4,-4,'palm','knee',5)+S('gran',873,true,8,7,'mug','fold',-2,[5,2],'tea')+S('alan',641,true,1,-12,'clasp','throw',-3,[5,-2],'plane'),
 ()=>S('shaf',792,true,2,-5,'rest','support',-1)+S('umma',225,false,10,10,'relaxed','palm',1)+S('naz',464,false,3,-8,'knee','tuck',8)+L('M686 530Q627 541 628 592',people.shaf.skin,30)+S('min',682,true,2,-16,'lap','high',-8)+L('M627 588Q620 612 674 619',people.shaf.skin,29)+hand(674,619,-4,people.shaf.skin,1.1),
 ()=>S('joe',230,false,8,6,'knee','touch',-2)+S('lisy',821,true,7,1,'rest','mug',0,[3,0],'tea')+S('anna',521,true,-5,11,'page','page',4,[1,5],'book'),
 ()=>S('kj',477,false,3,-8,'mug','relaxed',-3,[1,2],'tea')+S('kl',772,true,9,9,'across','fold',2)+stool(180,686,118)+S('ka',181,false,7,13,'knee','offer',-5),
 ()=>S('manu',399,false,6,-8,'knee','lap',3)+S('meera',653,true,9,-2,'clasp','reach',1),
 ()=>S('nee',360,false,1,12,'clasp','palm',6)+S('viv',722,true,9,-12,'knee','tell',-5),
 ()=>S('arun',542,true,2,8,'lap','palm',3)+S('g4m',271,false,3,-2,'mug','knee',2,[3,1],'tea')+S('g4w',818,true,6,9,'across','heart',-2),
 ()=>S('asha',309,false,3,-4,'relaxed','tuck',1)+S('nik',750,true,6,13,'drop','offer',6)+S('daughter',506,true,4,-13,'palm','touch',-6),
 ()=>S('fai',403,false,-2,5,'knee','waist',5)+S('saj',676,true,4,-6,'waist','heart',4)+S('father6',150,false,3,3,'knee','fold',5)+S('mother6',915,true,6,-4,'relaxed','across',2)+stool(428,724,113)+stool(653,732,105)+S('son',433,false,6,-7,'tuck','tell',-1)+S('sib',652,true,8,17,'clasp','high',-4),
 ()=>S('anoop',302,false,4,-7,'drop','clasp',-1)+S('daughterD',786,true,8,8,'knee','fold',5)+stool(532,674,126)+S('leela',535,false,-2,2,'clasp','hi',4,[1,1]),
 ()=>S('sur',192,false,3,10,'relaxed','mug',3,[2,0],'flower')+S('bindu',450,true,5,4,'heart','relaxed',-4)+S('ammu',689,true,6,-8,'knee','listen',5)+stool(901,678,108)+S('aj',895,true,5,-8,'drop','knee',2),
 ()=>S('dxb',169,false,7,-9,'drop','touch',-2)+S('blr',913,true,6,11,'relaxed','turn',0)+S('lee',674,true,7,5,'across','clasp',-2)+S('raj',405,false,2,-5,'waist','palm',7)
];
const ordered=[[],[],['achan','vin','malu','anj','mother'],['saji','reena','alan','gran'],['umma','naz','min','shaf'],[],['ka','kj','kl'],[],['nee','viv'],[],['asha','daughter','nik'],['father6','fai','son','sib','saj','mother6'],[],['sur','bindu','ammu','aj'],['dxb','raj','lee','blr']];
function labelBand(){
 const ids=ordered[n].length?ordered[n]:pages[n-1][1];
 if([...ids].sort().join()!==[...pages[n-1][1]].sort().join())throw Error('Check family labels');
 const xs={2:[98,277,416,691,909],3:[184,384,674,876],4:[168,401,667,872],5:[200,400,822],6:[195,385,770],7:[352,716],8:[340,734],9:[181,378,797],10:[202,412,780],11:[92,250,415,663,817,983],12:[197,393,763],13:[177,375,671,884],14:[150,366,682,901]}[n];
 return R(0,899,1080,181,'#fff8e9')+L('M0 899H1080','#d59c59',4)+divider()+
 ids.map((id,i)=>title(xs[i],953,n===11?26:31,'#663732',people[id].name)).join('')+
 title(540,1037,35,'#23375a',now[n-1]);
}
display((n===8?setting.replace(pairs(lights(-52,3,405,96,10)),pairs(lights(-52,3,339,89,8))):setting).replace(banner,heading)+textile+sofa+scenes[n]()+(n===1?footer.replace('#fff0d1','#fff8e9').replace('#173d38','#23375a').replaceAll('#86452b','#663732'):labelBand()));
