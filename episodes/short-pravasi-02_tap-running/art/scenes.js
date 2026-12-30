// short-pravasi-02_tap-running: one-unbroken-shot rainy-blue bathroom mirror night
const TAIL = 1.6;

function bathMirrorScene(t, o = {}) {
  const pal = o.alt ? P2_B : P2_A;
  const tapOn = o.tapOn ?? true;
  const wave = Math.sin(t * 24) * 5;
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    + rep(14, row => rep(7, col => R(col * 158 + 3, row * 112 + 3, 150, 104, (row + col) % 3 ? '#22456e' : '#1b3a5f', 6, 'opacity=".55"')))
    + C(540, 480, 520, 'url(#glow)', 'style="mix-blend-mode:screen"')
    + R(430, 470, 220, 26, '#e9f2f7', 12) + R(448, 492, 184, 18, pal.lamp, 9)
    + R(165, 535, 750, 760, '#12243f', 36)
    + `<clipPath id="mir"><rect x="190" y="560" width="700" height="710" rx="26"/></clipPath>`
    + `<g clip-path="url(#mir)">`
    + R(190, 560, 700, 710, '#2a4a73')
    + R(190, 560, 700, 710, 'url(#glow)', 'opacity=".32"')
    + G(540, 865, 1.28, anju(pal, { say: o.aSay || 0, cry: o.cry ?? 0.9, fall: (t * 0.4) % 1, brow: o.smile ? -.15 : -1, smile: o.smile, mouth: o.smile ? 6 : -8, look: [4, o.lookY ?? 5], nod: o.smile ? 4 : 11 }))
    + P('M250 560L420 560L190 920V760Z', '#ffffff', 'opacity=".08"')
    + P('M510 560L570 560L190 1160V1070Z', '#ffffff', 'opacity=".05"')
    + `</g>`
    + R(190, 560, 700, 710, 'none', 26, 'stroke="#7da0c4" stroke-width="6"')
    + R(0, 1460, 1080, 460, '#dce8f2')
    + E(540, 1470, 480, 106, '#eef5fa')
    + E(540, 1480, 390, 74, '#9eb5cc')
    + R(506, 1280, 68, 120, '#b8c8d8', 16)
    + P('M508 1280Q540 1206 594 1236L606 1280Z', '#d6e3ee')
    + R(436, 1244, 70, 22, '#e8f1f8', 10)
    + (tapOn
      ? P(`M580 1272Q${584 + wave} 1390 ${574 - wave} 1500H${600 + wave}Q${608 - wave} 1390 598 1272Z`, '#bfeaff', 'opacity=".88"')
        + rep(6, i => C(585 + (i % 3 - 1) * 28 + Math.sin(t * 9 + i) * 14, 1488 - Math.abs(Math.sin(t * 8 + i)) * 34, 7, '#e6f7ff', 'opacity=".8"'))
      : '')
    + (o.phone
      ? G(815, 1345, .86,
          R(-72, -138, 144, 240, '#131b3d', 22, 'stroke="#82cfff" stroke-width="6"')
          + `<clipPath id="vp"><rect x="-60" y="-122" width="120" height="206" rx="14"/></clipPath>`
          + `<g clip-path="url(#vp)">${R(-60, -122, 120, 206, '#1f4a5c')}${G(0, -18, .32, vinod(pal, { smile: 1, say: o.vSay || 0 }))}</g>`)
      : '');
}

const SHOTS = [
  ['h_01', 'tap_cry', (t, c, lip, u) => bathMirrorScene(t, { cry: 1.0 })],
  ['h_02', 'hide_cry', (t, c, lip, u) => bathMirrorScene(t, { cry: 1.0, lookY: 8 })],
  ['h_03', 'call_in', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.9, phone: true })],
  ['h_04', 'wash_face', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.45, smile: 0, phone: true })],
  ['d_01', 'vinod_asks', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.35, smile: 1, phone: true, vSay: lip('d_01') })],
  ['d_02', 'anju_fine', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.3, smile: 1, phone: true, aSay: lip('d_02') })],
  ['d_03', 'red_eyes', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.55, smile: 0, phone: true, vSay: lip('d_03') })],
  ['d_04', 'soap_excuse', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.55, smile: 1, phone: true, aSay: lip('d_04') })],
  ['t_01a', 'eight_people', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.8, phone: false }) + R(120, 1345, 680, 82, '#131b3d', 20) + TXT(460, 1400, '8 പേരുള്ള വീട് • ഒറ്റയ്ക്ക്', 32, '#ffe89c')],
  ['t_02', 'both_tense', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.65, phone: true })],
  ['e_01', 'open_end', (t, c, lip, u) => bathMirrorScene(t, { cry: 0.5, phone: true, smile: 0 }) + R(90, 1345, 700, 84, '#131b3d', 20) + TXT(440, 1400, 'വിനോദ് സത്യം അറിഞ്ഞതെങ്ങനെ?', 32, '#ffe89c')],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => bathMirrorScene(1.2, { cry: 1.0, phone: false })),
  A_turn: wrapScene('A_turn', () => bathMirrorScene(1.2, { cry: 0.45, smile: 1, phone: true })),
  B_hook: wrapScene('B_hook', () => bathMirrorScene(1.2, { alt: 1, cry: 1.0, phone: false })),
  B_turn: wrapScene('B_turn', () => bathMirrorScene(1.2, { alt: 1, cry: 0.45, smile: 1, phone: true })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
