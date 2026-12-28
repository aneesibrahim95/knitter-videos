// Pravasi 03. The heads come directly from the episode. The poses are drawn for this photo.
(()=>{
const t=D3,sk=t.skin,pk=t.sskin,g='#ffda85',cream='#fff4ce',ink='#392034',vio='#70548a',teal='#115956';
const o=v=>'opacity="'+v+'"', grad=n=>'url(#'+n+')', at=(x,y,a,s)=>wrap('translate('+x+' '+y+') rotate('+a+')',s);
const defs='<defs>'+lg('night',['#152f31','#336456'])+lg('brick',['#ad563c','#692e2a'])+lg('wood',['#995535','#432329'])+lg('pad',['#ffe3a7','#c98a5d'])+lg('blue',['#608dec','#304da2'],.85,.65)+lg('pants',['#374563','#1b243b'])+lg('saree',['#d4c1ea','#9373b6'],1,.2)+lg('silk',['#24ad95','#08726a'],.75,.45)+lg('gold',['#ffe6a4','#edaa53'])+'<radialGradient id="sunset"><stop stop-color="#ffefaf"/><stop offset="1" stop-color="#e59854"/></radialGradient></defs>';
const wing=rep(2,j=>place(j?1080:0,0,1,j,
 R(0,124,218,522,grad('sunset'))+family.palm(15,332,.9,'#ac9958')+
 rep(12,i=>C(i*22,473+54*Math.sin(i*.67),56,i%2?'#60804f':'#405f45'))+
 R(0,548,210,117,'#9a5239')+R(0,541,210,16,'#522f2a')+
 R(137,106,59,558,grad('wood'))+R(144,141,7,486,'#c77d44')+
 R(127,190,77,18,'#53302a',4)+R(131,212,68,9,'#844028',3)+
 P('M42 117Q133 150 137 187H199V112Z','#583129')+
 R(205,159,139,481,'#213e39')+rep(18,i=>R(216,174+i*21,116,16,'#34544a',2)+L('M219 '+(174+i*21)+'h110','#52705c',2))+
 R(342,164,12,402,'#b07040')+R(355,166,25,420,'#472c26')+
 plants(28,632,.77)));
const back=defs+decorDefs()+R(0,0,1080,1080,grad('night'))+R(0,658,1080,422,grad('brick'))+
 rep(9,i=>L('M'+(i*133)+' 664L'+(i*213-320)+' 947','#532727',2,o(.34)))+
 L('M0 752H1080M0 853H1080','#643328',2,o(.5))+wing+
 R(389,172,303,267,'none',3,'stroke="#a6ac75" stroke-width="3" opacity=".22"')+L('M540 173V424','#0f292b',5,o(.44))+R(0,0,1080,155,'#193934')+R(0,155,1080,12,'#462d28')+R(0,154,1080,3,'#b9814c')+
 rep(2,i=>place(i?1080:0,0,1,i,lights(-60,15,430,92,10)))+
 R(0,0,1080,910,'url(#shade)',0,o(.48))+
 title(540,90,82,cream,'പ്രദീപ്')+
 L('M351 126H418M662 126H729',g,2)+C(418,126,4,g)+C(662,126,4,g)+
 '<text x="540" y="136" font-family="Georgia" font-weight="bold" font-style="italic" text-anchor="middle" font-size="36" fill="#ffda85">and Family</text>';
const bench=E(544,827,490,54,'#371a24',o(.46))+
 R(102,427,876,265,'#47232a',52)+R(113,437,854,244,grad('wood'),47)+
 rep(3,i=>R(132+273*i,458,269,182,grad('pad'),33)+R(142+273*i,468,249,158,'none',25,'stroke="#b88257" stroke-width="2"'))+
 R(101,632,879,91,grad('pad'),28)+L('M119 681H963','#b67a4f',3)+R(110,712,858,39,grad('wood'),9)+L('M116 717H959','#ca7a44',3)+
 rep(2,i=>place(i?1080:0,0,1,i,R(118,737,42,76,'#482625',9)+E(139,752,27,12,'#69352d')+R(99,558,48,154,grad('wood'),9)+R(81,540,84,48,grad('wood'),21)+E(123,556,35,10,'#b0683c')+C(123,566,12,'#6a3629')+C(123,566,6,'#bd8043')))+E(538,659,377,33,'#633531',o(.4));
const hand=(x,y,a,s,k=1)=>at(x,y,a,place(0,0,k,false,
 P('M-10 -10Q2 -13 11 -10L25 -3Q30 1 25 4L30 8Q32 13 26 13Q19 18 9 15L-9 10Z',s)+
 L('M13 0l13 5M12 6l13 5M11 11l7 3','#752e30',1.5,o(.52))+
 L('M-1 -6Q7 -14 15 -9',s,8)));
const sandal=(x,y,a,s)=>at(x,y,a,E(0,6,40,9,ink,o(.34))+R(-29,-4,66,15,'#3a2526',7)+P('M-19 -23H12Q12 -9 30 -6Q41 2 30 4H-24Q-33 -5 -19 -23',s)+L('M-12 -12Q4 -11 14 3','#65352e',6)+L('M-10 -12L1 -10',g,2));
// Narrow the clothed silhouettes independently. Preserve the episode heads and the point of contact with Aadi.
const seated=(center,offset,width,art)=>wrap('translate('+(center+offset)+' 0) scale('+width+' 1) translate('+(-center)+' 0)',art);
const natural=(x,scale,art)=>seated(x,0,1/scale,art);
const dad=E(303,862,141,19,ink,o(.38))+
 rep(2,i=>at(i?368:210,i?848:863,i?-7:7,place(0,0,1,!i,P('M-32 -48H26L30 -22Q65 -11 54 1Q30 12 -36 4Z','#342738')+L('M-34 3Q28 11 54 1','#bc885e',5)+L('M14 -17l16 -2M22 -12l15 -2','#a88767',2))))+
 P('M190 547L362 538Q457 559 438 649L396 826L337 819L346 659L298 649L242 844L177 834L192 656Q163 592 190 547',grad('pants'))+
 P('M181 614Q187 557 272 586L284 627Q219 600 181 614M335 628Q368 578 429 613L417 633Q371 610 335 628','#8197bf',o(.24))+
 P('M314 600L380 642L349 786L346 660L302 649L243 836L227 831L265 626','#111d31',o(.54))+
 L('M183 807l53 14M345 797l47 9M202 647l42 -8M370 657l33 4','#7282a4',4,o(.4))+
 P('M164 441Q168 372 263 360L326 362Q414 380 420 457L388 575Q272 605 186 564Z',grad('blue'))+
 P('M200 422Q213 526 280 565L192 553Z','#254288',o(.56))+
 P('M256 323L319 329L319 381Q282 416 254 374Z',t.sskinS)+
 P('M224 371L254 357L289 393L322 359L345 374L309 424L289 398L261 417Z','#ebf3ff')+
 L('M288 397L279 545','#d7eaff',4)+rep(3,i=>C(296-2*i,422+37*i,3,cream))+
 natural(280,0.86,place(280,294,.618,false,pradeepHead(t,{smile:true,brow:.6,nod:11,look:[5,5],lid:.12})));
const boy=
 L('M330 632Q332 662 314 690M423 631L444 669',sk,31)+
 at(313,692,24,E(-10,1,24,11,sk)+L('M-29 3l8 2M-25 8l6 1',t.skinS,1.6))+
 at(444,669,-11,E(8,3,23,12,sk)+L('M26 1l-6 1M26 6l-6 1',t.skinS,1.5))+
 P('M322 557Q373 568 411 560L447 621L402 646L371 607L351 649L305 638Q292 573 322 557','#d64b35')+
 L('M305 628L353 639M401 637L439 615','#ff9860',4)+
 place(375,430,.423,true,tee(344)+kNeck(t)+aadiHead(t,{smile:true,nod:-14,brow:.7,look:[7,-7]}))+
 L('M340 519Q291 490 304 386',sk,23)+L('M341 518L316 503','#61abe2',32)+L('M316 491l-12 18',cream,5)+
 hand(304,384,-94,sk,.75)+
 L('M413 516Q442 569 395 582',sk,22)+L('M411 515L421 537','#59a4dd',32)+L('M408 537l23 -8',cream,5);
const embrace=L('M196 452Q140 566 182 590Q204 613 322 601',ink,48,o(.22))+
 L('M200 438Q145 569 184 582Q220 602 323 590',pk,43)+
 P('M219 390Q168 367 148 486L213 506Q239 396 219 390',grad('blue'))+L('M150 480l61 19','#a9d6ff',5)+
 at(281,594,-5,R(-9,-24,17,48,'#352c39',4)+C(0,-9,13,g)+C(0,-9,10,'#1c384a')+L('M0 -16v7l5 2',cream,1.6))+
 hand(320,589,-18,pk,1.34);
const contact=hand(393,581,152,sk,.73)+hand(439,509,-154,sk,.92);
const mother=sandal(552,858,4,sk)+sandal(667,847,-8,sk)+
 natural(573,0.84,place(573,326,.61,true,divHairB(t)))+
 P('M460 595L447 469Q461 403 541 397L607 390Q690 392 716 463L684 630Z',grad('silk'))+
 P('M544 355H606L609 413Q579 459 540 410Z',t.skinS)+
 L('M532 411Q579 489 626 407',g,4)+C(576,451,7,g)+
 P('M620 394Q663 393 675 420L504 590L461 561Q577 483 620 394','#106962')+
 L('M634 401Q564 506 469 561',g,8)+L('M649 406Q566 518 489 567','#edc36c',3)+
 rep(5,i=>C(629-i*26,438+i*28,3.2,cream))+
 natural(574,0.84,place(574,325,.61,true,divyaHead(t,{smile:true,nod:8,brow:.5,look:[4,2],lid:.12})))+
 P('M472 544Q527 574 637 538Q711 541 707 638L726 809Q635 875 486 839L505 666Q439 639 472 544',grad('silk'))+
 P('M475 565Q512 634 552 609Q602 585 673 610Q626 635 561 633L531 839L505 834L519 651Q466 641 475 565M591 642L598 843L627 842L610 651L673 821L690 813L648 634','#074949',o(.49))+
 L('M500 786Q622 831 710 773',g,5)+L('M497 805Q613 846 716 790','#eebe63',14)+
 L('M507 822Q621 856 716 803',g,3)+
 rep(9,i=>C(507+i*23,804+12*Math.sin(i*.44)-i,2,'#bc753d'))+
 L('M478 461Q463 508 421 509',sk,34)+L('M484 451L466 487','#148273',51)+L('M446 477l42 19',g,5)+

 L('M679 476L698 558Q700 574 659 584L573 610',sk,39)+L('M673 448L688 504','#14887a',52)+L('M665 507l43 -12',g,5)+
 L('M604 583l10 37M612 582l10 36',g,5)+hand(572,610,171,sk,1.23);
const elderSkin='#c47a53',head=muthashi(t,{smile:true,nod:9,look:[5,1],brow:.4,lid:.18});
const granny=sandal(763,843,0,elderSkin)+sandal(840,852,-5,elderSkin)+
 P('M745 585L730 486Q733 435 806 424L868 429Q953 439 943 569L914 638Z','#577956')+
 P('M808 383L862 394L860 443Q837 471 800 443Z','#92493a')+L('M791 441Q832 498 865 442',g,3)+
 P('M878 427Q911 435 918 458Q871 566 732 606L710 571Q823 522 878 427',grad('saree'))+
 L('M877 431Q813 531 711 570',vio,9)+L('M885 438Q831 529 731 574',cream,3)+
 natural(826,0.86,place(826,358,.568,true,head.slice(0,head.indexOf('<path d="M-196'))+head.slice(head.lastIndexOf('<g transform="rotate('))))+
 P('M740 562Q817 597 905 536Q956 617 900 660L924 832Q799 855 691 810L681 655Q649 595 740 562Z',grad('saree'))+
 P('M681 625Q732 584 839 612L907 573Q893 621 777 638L790 821L757 814L753 639L717 634L748 811L718 801L701 641Z',vio,o(.53))+
 L('M815 651Q875 677 910 631M782 637Q872 687 896 762',vio,5,o(.46))+
 L('M695 794Q804 836 920 815',vio,13)+L('M694 781Q809 821 915 801',vio,4)+L('M699 807Q797 848 918 827',g,4)+
 L('M749 482Q706 564 743 581L815 610',elderSkin,36)+L('M755 475L732 517','#537456',46)+L('M715 503l36 21',g,4)+
 hand(815,609,20,elderSkin,1.1)+
 L('M920 488Q968 583 901 593L791 603','#8b4652',39,o(.38))+
 L('M920 486Q962 569 908 584L790 598',elderSkin,36)+L('M914 476L932 525','#5c8057',50)+L('M910 527l40 -14',g,4)+
 L('M823 576l6 36M832 575l6 36',g,5)+hand(791,598,180,elderSkin,1.22);
// Use the seven v7 centre lines in their original weaving order.
function divider(){
 const svg=new DOMParser().parseFromString(atob(knitMark.split(',')[1]),'image/svg+xml');
 const paths=[...svg.querySelectorAll('path[stroke-width="44"]')].map((p,i)=>{
   let pts=p.getAttribute('d').slice(1).split(' L').map(pair=>pair.split(' ').map(Number)),tail='';
   if(i===3||i===6){
     if(i===3)pts.reverse();
     const base=Math.max(...pts.map(q=>q[1]));
     pts=pts.slice(0,1+pts.findIndex(q=>q[1]===base));
     tail=i===3?' C625 981 707 975 792 978 S970 982 1090 978':' C452 981 363 976 279 978 S80 982 -10 978';
   }
   return 'M'+pts.map(q=>[(q[0]-400)*.119+540,q[1]*.119+897].join(' ')).join('L')+tail;
 });
 function twist(d){
   const curve=document.createElementNS('http://www.w3.org/2000/svg','path');
   curve.setAttribute('d',d);
   const len=curve.getTotalLength(),pt=x=>curve.getPointAtLength(x);
   let seam='';
   for(let i=1.4;i<len;i+=3.1){
    const m=pt(i),a=pt(i-.5),b=pt(i+.5),dx=b.x-a.x,dy=b.y-a.y;
    seam+='M'+(m.x-1.1*dx-1.85*dy)+' '+(m.y-1.1*dy+1.85*dx)+'l'+(2.2*dx+3.7*dy)+' '+(2.2*dy-3.7*dx);
   }
   return L(d,'#8c2c19',5.5)+L(d,'#ce4927',4.55)+L(seam,'#842815',.86,o(.82))+L(seam,'#ffab6d',.55,'transform="translate(.9 .3)" opacity=".8"');
 }
 return paths.map(twist).join('');
}
const footer=R(0,899,1080,181,'#fff0d1')+L('M0 899H1080','#cb903e',5)+
 divider()+
 ['പ്രദീപ്','ആദി','ദിവ്യ','മുത്തശ്ശി'].map((n,i)=>title([208,379,661,855][i],955,31,'#86452b',n)).join('')+
 title(540,1037,35,'#173d38','ആദി ഇപ്പോൾ അച്ഛനുമായി നല്ല സൗഹൃദത്തിലാണ്.');
const fatherPose=art=>seated(300,10,.86,art);
display(back+bench+fatherPose(dad)+seated(574,-5,.84,mother)+seated(826,-29,.86,granny)+boy+fatherPose(embrace)+contact+footer);
})();
