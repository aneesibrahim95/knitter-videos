// film-love-01 lit-scene covers (thumbnail-playbook.md section 8):
// - Same characters/clothes/rooms as the video (zero invented faces, zero film stills, zero split screens).
// - Borderless heavy-outlined Noto Sans Malayalam 900 over a soft dark bottom fade. Bottom-right duration stamp clear.
// A: "ഞാൻ റൂമിലുണ്ട്" (Jaanu on the phone inside Ram's car at night — the contradiction in one glance).
// B: "ഭർത്താവ് അറിഞ്ഞിരുന്നെങ്കിൽ?" (Challenger idea: Singapore husband beside the silent dark phone 11:42).

const strokeTxt = (x, y, s, sz, fill, stroke = '#071019', sw = 18, anc = 'start') =>
  `<text x="${x}" y="${y}" text-anchor="${anc}" font-family="K" font-weight="900" font-size="${sz}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke fill">${s}</text>`;

const botFade = (col = '#060e16') =>
  `<defs><linearGradient id="flt_fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".42" stop-color="${col}" stop-opacity="0"/><stop offset=".78" stop-color="${col}" stop-opacity=".68"/><stop offset="1" stop-color="${col}" stop-opacity=".92"/></linearGradient></defs>` +
  R(0, 0, 1280, 720, 'url(#flt_fade)');

const coverA = () =>
  flDefs(FL_CN)
  + flCarScene(FL_CN, 1.2, { jPhone: true, jBrow: -1.3, rBrow: -.8, rLook: [6, 2], clock: '10:48' })
  + botFade('#060f18')
  + strokeTxt(68, 634, 'ഞാൻ റൂമിലുണ്ട്', 96, '#ffffff', '#050c14', 22, 'start');

const coverB = () =>
  flDefs(FL_SG)
  + flSingaporeScene(FL_SG, 1.0, { smile: 0, brow: -.5, nod: 8, clock: '11:42' })
  + botFade('#0d1222')
  + strokeTxt(68, 634, 'ഭർത്താവ് അറിഞ്ഞിരുന്നെങ്കിൽ?', 58, '#ffdc8a', '#0a0f1c', 16, 'start');

window.thumbFL = { A: coverA, B: coverB };
