male('anil7','അനിൽ',anil,D7);
lady('ram7','രമ്യ',remya,D7);
member('mom7','അനിലിന്റെ അമ്മ',amma7,D7,'#4d9a7a','#c98058','#fffaf0','#2f8a5a',.92);
member('chi7','ചിന്നു',chinnu,D7,'#35b0c4',D7.skin,'#35b0c4','#fffdf4',.68);
male('man6','മനോജ്',manoj,D6);
lady('sr6','ശ്രീജ',sreeja,D6);
// Only his head appears above the blanket in P06. Keep that drawing and open his eyes.
function awake(t,o){
 const head=kannanAsleep(t,0,0,1).replace('rotate(-72)','rotate('+o.nod+')')
  .replace(face4(t,{sk:'#cf8558',ss:'#a05640',lid:1,brow:.2,mouth:2,plain:1,man:2}),
   face4(t,{...o,sk:'#cf8558',ss:'#a05640',plain:1,man:2}));
 return P('M-136 520V265Q-119 149 0 154Q122 149 136 265V520Z','#ef7951')+
 P('M-36 74H37V159Q0 194 -36 159Z','#a05640')+L('M-47 159Q0 207 47 159','#fff3c9',13)+
 L('M-132 318H132M-132 352H132','#fff3c9',13)+head;
}
member('kan6','കണ്ണൻ',awake,D6,'#ef7951','#cf8558','#344777',null,.67);
const extra=[
 ['അർജുൻ',['arj','d2'],[370,709],'അർജുൻ ഇപ്പോൾ ഓഫീസിലെ വിഷമം ദിവ്യയോട് പറയും.',
 ()=>S('arj',379,false,6,5,'mug','knee',-3,[3,0],'tea')+S('d2',691,true,5,-9,'fold','lap',4)],
 ['സ്നേഹ',['sne','rah'],[371,701],'ഇപ്പോൾ സംശയം തോന്നിയാൽ സ്നേഹ രാഹുലിനോട് ചോദിക്കും.',
 ()=>S('sne',375,false,3,-8,'palm','knee',6)+S('rah',689,true,7,10,'drop','heart',-4)],
 ['അനു',['anu','jith'],[372,712],'അത്താഴത്തിന് ഇപ്പോൾ രണ്ടുപേരും ഫോൺ മാറ്റിവെക്കും.',
 ()=>S('jith',701,true,4,9,'knee','lap',2)+S('anu',371,false,8,6,'clasp','mug',-3,[3,1],'flower')],
 ['ശ്രീജ',['sr6','kan6','man6'],[230,420,785],'ശ്രീജ ഇപ്പോൾ ഫോൺ മാറ്റിവെച്ച് സുഖമായി ഉറങ്ങും.',
 ()=>S('man6',791,true,7,3,'knee','tuck',-2)+S('sr6',288,false,4,7,'lap','knee',3)+S('kan6',547,true,-3,-11,'page','page',-8,[1,5],'book')],
 ['രമ്യ',['mom7','chi7','ram7','anil7'],[158,399,684,883],'രമ്യ ഇപ്പോൾ മുടങ്ങാതെ ക്ലാസിൽ പോകും.',
 ()=>S('mom7',196,false,5,-4,'knee','fold',-3)+S('anil7',881,true,4,5,'rest','clasp',2)+S('ram7',619,true,-3,8,'tuck','knee',-4)+stool(391,724,97)+S('chi7',394,false,4,9,'hi','lap',5)],
 ['പച്ച വാതിലുള്ള വീട്',['greenM','greenW'],[363,713],'ഇപ്പോൾ രണ്ടുപേരും ഒരുമിച്ചാണ് തീരുമാനമെടുക്കുന്നത്.',
 ()=>S('greenM',353,false,7,8,'lap','tell',4)+S('greenW',733,true,3,-4,'knee','tuck',2)],
 ['ചുവന്ന വാതിലുള്ള വീട്',['redW','redM'],[368,723],'ഇപ്പോൾ രണ്ടുപേരും മനസ്സ് തുറന്ന് സംസാരിക്കും.',
 ()=>S('redW',357,false,2,5,'clasp','knee',-5)+S('redM',728,true,6,9,'mug','fold',4,[3,1],'tea')]
];
extra.forEach(([name,ids,xs,line],i)=>{pages[14+i]=[name,ids];now[14+i]=line});
