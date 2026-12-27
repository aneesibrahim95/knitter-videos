// Loaded in the film's nested scope. Use the original cast, sets and phone.
window.cover22 = key => {
  const station = key === 'A', t = station ? N22 : E22;
  const light = `<defs>
    <linearGradient id="g22shade" x2="0" y2="1">
      <stop stop-color="#0d1029" stop-opacity="0"/>
      <stop offset=".54" stop-color="#0d1029" stop-opacity=".84"/>
      <stop offset="1" stop-color="#080d22" stop-opacity=".99"/>
    </linearGradient>
    <radialGradient id="g22halo">
      <stop stop-color="${station?'#ffbf68':'#baeaff'}" stop-opacity=".8"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
  const shot = station
    ? platform(t,{sign:false}) + C(635,175,320,'url(#g22halo)')
      + G(350,282,1.52,neethu(t,{look:[9,0],brow:-1.4,mouth:-6,say:.35,nod:3}))
      + G(900,275,1.58,flipX(vivek(t,{look:[7,1],brow:-.9,smile:1,nod:3})))
    : shop22(t) + R(0,0,1280,720,'#321c45',0,'opacity=".32"')
      + C(654,235,385,'url(#g22halo)')
      + G(340,288,1.68,vivek(t,{look:[9,6],brow:-1.1,mouth:-5,nod:8}))
      + chatPhone(920,-61,1.55,{rows:ROWS.map(([s,m,y,w])=>[s,m,y+265,w]),typed:MSG,r:6})
      + thumb22(t,1084,487,1.65);
  const ctx = document.createElement('canvas').getContext('2d');
  function line(words, y, maxSize, width, fill, x) {
    let size = maxSize;
    for (;;) {
      ctx.font = '900 '+size+'px K';
      if(ctx.measureText(words).width <= width) break;
      if(--size < 60) throw Error('Text too long');
    }
    return `<text x="${x}" y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${size}" paint-order="stroke fill" stroke="#090e26" stroke-width="${size*.105}" stroke-linejoin="round" fill="${fill}">${words}</text>`;
  }
  const words = station
    ? line('നിനക്ക്',505,106,750,'#ffcf60',640)+line('സങ്കടമില്ലേ?',647,150,985,'#fffdf4',587)
    : line('പിരിഞ്ഞിട്ടും',501,98,740,'#ffcf60',579)+line('ആദ്യം അവൾക്ക്?',638,126,1010,'#fffdf4',565);
  return defs(t)+light+shot+R(0,345,1280,375,'url(#g22shade)')+words;
};
window.reference22 = key => key==='A' ? defs(N22)+S22.sheCried(2.5,4) :
  defs(E22)+S22.types(.98,2,()=>[0,1]);
