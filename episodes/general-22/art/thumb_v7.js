// Refinements of D3. The same facial poses and words in both crops.
function d3Portrait22(key, light, line) {
  const close = key === 'D3B', t = N22;
  const [lead, question] = recovery22.D3;
  const amber = '#ffda78', ivory = '#fffdf7';
  const size = close ? 1.99 : 1.81;
  const y = close ? 395 : 414;
  const left = close ? 319 : 354;
  const backlight = close ? '#ffb066' : '#b8cfff';
  const rim = (id, dx) => `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
    <feOffset in="SourceAlpha" dx="${dx}" dy="4"/>
    <feGaussianBlur stdDeviation="6" result="inner"/>
    <feComposite in="SourceAlpha" in2="inner" operator="out" result="edge"/>
    <feFlood flood-color="${backlight}" flood-opacity=".58"/>
    <feComposite in2="edge" operator="in"/>
    <feComposite in2="SourceGraphic" operator="over"/>
  </filter>`;
  const filters = `<defs>
    <filter id="d3focus" x="-10%" y="-15%" width="120%" height="130%"><feGaussianBlur stdDeviation="${close?15:8}"/></filter>
    <radialGradient id="d3lamp">
      <stop stop-color="${close?'#ffe3b2':'#ffe6be'}" stop-opacity=".97"/>
      <stop offset=".52" stop-color="${close?'#ff996c':'#cfadce'}" stop-opacity=".58"/>
      <stop offset="1" stop-color="#443368" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="d3top" x2="0" y2="1">
      <stop stop-color="#0c102c"/>
      <stop offset=".48" stop-color="#121433" stop-opacity=".93"/>
      <stop offset="1" stop-color="#11122c" stop-opacity="0"/>
    </linearGradient>
    ${rim('d3left',-5)}${rim('d3right',5)}
  </defs>`;
  const woman = neethu(t,{cry:1,fall:.68,brow:-1.55,lid:.26,mouth:-8,look:[8,2],nod:5});
  const man = flipX(vivek(t,{look:[6,1],brow:0,mouth:0,nod:1}));
  return defs(t)+light+filters+R(0,0,1280,720,'#24254e')
    + '<g filter="url(#d3focus)">'+platform(t,{sign:false})+'</g>'
    + C(640,368,close?515:420,'url(#d3lamp)')
    + '<g filter="url(#d3left)">'+G(left,y,size,woman)+'</g>'
    + '<g filter="url(#d3right)">'+G(1280-left,y-3,size,man)+'</g>'
    + R(0,0,1280,300,'url(#d3top)')+R(0,548,1280,172,'url(#g22shade)')
    + line(lead,67,62,1000,close?ivory:amber,640)
    + line(question,176,99,1140,close?amber:ivory,640)
    + line('Relationship psychology.',680,62,782,close?ivory:amber,640);
}
