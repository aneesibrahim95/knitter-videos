// Side-by-side portraits at the station, using the original animated expressions.
const recovery22 = {
  C1: ['Breakup: Who recovers fast?'],
  C2: ['Breakup', 'Who recovers faster?'],
  C3: ['Breakup കഴിഞ്ഞാൽ', 'ആർക്കാണ് വേഗം വിഷമം മാറുക?'],
  C4: ['പിരിഞ്ഞാൽ', 'ആരുടെ സങ്കടം ആദ്യം മാറും?']
};
function recoveryCover22(key, light, line) {
  const [lead, question] = recovery22[key], t=N22;
  const scale = question ? 1.62 : 1.80;
  const y = question ? 419 : 388;
  const yellow='#ffda73', white='#fffdf5';
  const headings = question
    ? line(lead,74,74,key.startsWith('D')?1170:1010,yellow,640) + line(question,166,94,1170,white,640)
    : line(lead,98,91,1180,white,640);
  return defs(t)+light+platform(t,{sign:false})
    + C(640,346,420,'url(#g22halo)')
    + G(356,y,scale,neethu(t,{cry:1,fall:.68,brow:-1.55,lid:.26,mouth:-8,look:[8,2],nod:5}))
    + G(925,y-3,scale,flipX(vivek(t,{look:[6,1],brow:0,mouth:0,nod:1})))
    + `<defs>
      <linearGradient id="portraitTop22" x2="0" y2="1">
        <stop stop-color="#10102b"/><stop offset=".55" stop-color="#13122f" stop-opacity=".88"/>
        <stop offset="1" stop-color="#13122f" stop-opacity="0"/>
      </linearGradient>
    </defs>`
    + R(0,0,1280,question?278:201,'url(#portraitTop22)')
    + R(0,542,1280,180,'url(#g22shade)')
    + headings + line('Relationship psychology.',684,65,817,yellow,640);
}
