// Loaded in the film's nested scope. Use the original cast, sets and phone.
window.cover22 = key => {
  const copy = stationCopy22[key];
  const bubble = key === 'A5bubble';
  const station = key === 'A' || !!copy, t = station ? N22 : E22;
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
      + G(342,bubble?242:271,bubble?1.32:1.40,neethu(t,{look:[9,0],brow:-1.4,mouth:-6,say:.35,nod:3}))
      + G(917,bubble?237:264,bubble?1.35:1.44,flipX(vivek(t,{look:[7,1],brow:-.9,smile:1,nod:3})))
    : shop22(t) + R(0,0,1280,720,'#321c45',0,'opacity=".32"')
      + C(654,235,385,'url(#g22halo)')
      + G(278,257,1.44,vivek(t,{look:[9,6],brow:-1.1,mouth:-5,nod:8}))
      + chatPhone(946,-85,1.48,{rows:ROWS.map(([s,m,y,w])=>[s,m,y+265,w]),typed:MSG,r:6})
      + thumb22(t,1103,465,1.60);
  const ctx = document.createElement('canvas').getContext('2d');
  function line(words, y, maxSize, width, fill, x) {
    let size = maxSize;
    for (;;) {
      ctx.font = '900 '+size+'px K';
      if(ctx.measureText(words).width <= width) break;
      if(--size < 52) throw Error('Text too long');
    }
    return `<text x="${x}" y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${size}" paint-order="stroke fill" stroke="#090e26" stroke-width="${size*.105}" stroke-linejoin="round" fill="${fill}">${words}</text>`;
  }
  if (/^D3[AB]$/.test(key)) return d3Portrait22(key,light,line);
  if (recovery22[key]) return recoveryCover22(key,light,line);
  const words = bubble ? speech22(copy,ctx,line)
    : ['A5','A6','A7'].includes(key)
    ? line(copy[0],481,92,1130,'#ffcf60',640)
      + line(copy[1],590,108,1120,'#fffdf4',640)
      + line(topic22,692,54,800,'#ffcf60',640)
    : copy
    ? line(copy[0],513,99,1090,'#ffcf60',640)+line(copy[1],631,120,1020,'#fffdf4',541)
    : station
    ? line('നിനക്ക്',505,102,750,'#ffcf60',640)+line('സങ്കടമില്ലേ?',644,150,961,'#fffdf4',565)
    : line('പിരിഞ്ഞിട്ടും',512,92,740,'#ffcf60',565)+line('ആദ്യം അവൾക്ക്?',638,126,976,'#fffdf4',558);
  return defs(t)+light+shot+R(0,345,1280,375,'url(#g22shade)')+words;
};
window.reference22 = key => key==='A' ? defs(N22)+S22.sheCried(2.5,4) :
  defs(E22)+S22.types(.98,2,()=>[0,1]);
