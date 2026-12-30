// short-pravasi-03_father-in-phone: object-tells-it golden-evening Kannur gate
const TAIL = 1.6;

function kannurGateBg(pal, alt = 0) {
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#sky)')
    + C(820, 390, 96, '#fff0b8') + C(820, 390, 150, '#ffd98a', 'opacity=".3"')
    + P('M0 860Q260 720 560 800T1080 760V1240H0Z', alt ? '#7ec9a0' : '#d68f60')
    + P('M0 970Q310 860 660 950T1080 890V1320H0Z', alt ? '#157d72' : '#9c5c46')
    + palm(120, 420, 1.15, alt ? '#0a5e56' : '#63353a')
    + palm(980, 460, 1.0, alt ? '#0d7066' : '#592e36')
    + R(0, 1020, 310, 320, '#f7dfc0') + R(770, 1020, 310, 320, '#f7dfc0')
    + R(0, 1004, 320, 24, '#b85c42') + R(760, 1004, 320, 24, '#b85c42')
    + R(290, 960, 52, 390, '#d48d68') + R(738, 960, 52, 390, '#d48d68')
    + R(0, 1340, 1080, 580, '#d89b6e')
    + P('M0 1340H1080V1380Q540 1410 0 1380Z', '#b87b52');
}

function giftBag(x, y, s = 1) {
  return G(x, y, s,
    E(0, 14, 96, 18, '#4a261f', 'opacity=".3"')
    + P('M-76 -160H76L88 6H-88Z', '#d9453a')
    + P('M30 -160H76L88 6H38Z', '#ab2d28')
    + L('M-34 -160Q-34 -224 0 -224T34 -160', '#ffd267', 11)
    + '<g data-decor="1">' + TXT(0, -68, 'RIYADH', 26, '#ffefb8') + '</g>');
}

function sceneGate(t, o = {}) {
  const pal = o.alt ? P3_B : P3_A;
  const drop = o.drop ?? 0;
  return kannurGateBg(pal, o.alt ? 1 : 0)
    + giftBag(820, 1300, .92)
    + G(285, 865, .78, pradeepKneel(pal, { drop, say: o.pSay || 0, brow: -.9, mouth: -7, look: [7, 2] }))
    + G(680, 760, .68, `<g transform="scale(-1 1)">${divyaStand(pal, { say: o.dSay || 0, brow: -.4 })}</g>`)
    + G(585, 1040, .62, `<g transform="scale(-1 1)">${aadi(pal, { say: o.aSay || 0, brow: -1, mouth: -8, look: [5, -1] })}</g>`);
}

function scenePhoneSplit(t, o = {}) {
  const pal = o.alt ? P3_B : P3_A;
  return kannurGateBg(pal, o.alt ? 1 : 0)
    + R(0, 0, 1080, 1920, '#18142b', 0, 'opacity=".42"')
    + R(90, 470, 380, 670, '#131b3d', 42, 'stroke="#7e8eb8" stroke-width="6"')
    + R(110, 512, 340, 586, '#26345c', 28)
    + `<clipPath id="pl1"><rect x="110" y="512" width="340" height="586" rx="28"/></clipPath>`
    + `<g clip-path="url(#pl1)">${G(280, 745, .84, pradeep(pal, { lid: .25, mouth: -2 }))}</g>`
    + R(148, 1010, 264, 62, '#131b3d', 16) + TXT(280, 1053, 'മുഖം മാത്രം', 30, '#ff9f94')
    + R(520, 470, 380, 670, '#131b3d', 42, 'stroke="#ffd267" stroke-width="8"')
    + R(540, 512, 340, 586, '#234f6e', 28)
    + `<clipPath id="pl2"><rect x="540" y="512" width="340" height="586" rx="28"/></clipPath>`
    + `<g clip-path="url(#pl2)">${G(710, 745, .84, pradeep(pal, { smile: 1, brow: .7, nod: Math.sin(t * 4) * 5 }))}</g>`
    + R(578, 1010, 264, 62, '#ffcb47', 16) + TXT(710, 1053, 'കൂടെ കളി!', 30, '#131b3d');
}

const SHOTS = [
  ['h_01', 'gift_bag', (t, c, lip, u) => sceneGate(t, { drop: 0, pSay: lip('h_01') })],
  ['h_02', 'hides', (t, c, lip, u) => sceneGate(t, { drop: 0.25, pSay: lip('h_02') })],
  ['d_01', 'divya_says', (t, c, lip, u) => sceneGate(t, { drop: 0.4, dSay: lip('d_01') })],
  ['d_02', 'father_phone', (t, c, lip, u) => sceneGate(t, { drop: K.S(u, 0, .8), aSay: lip('d_02') })],
  ['t_01', 'not_face_only', (t, c, lip, u) => scenePhoneSplit(t, {})],
  ['t_02', 'play_matters', (t, c, lip, u) => scenePhoneSplit(t, {})],
  ['t_03', 'night_hallway', (t, c, lip, u) => sceneGate(t, { drop: 1.0, pSay: lip('t_03') })],
  ['e_01', 'maman_leave', (t, c, lip, u) => sceneGate(t, { drop: 1.0, aSay: lip('e_01') }) + R(115, 310, 740, 106, '#fff2d2', 24) + TXT(485, 378, '“ആ മാമനോട് പോവാൻ പറ.”', 40, '#241838')],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => sceneGate(1.2, { drop: 0.5 })),
  A_turn: wrapScene('A_turn', () => scenePhoneSplit(1.2, {})),
  B_hook: wrapScene('B_hook', () => sceneGate(1.2, { alt: 1, drop: 0.5 })),
  B_turn: wrapScene('B_turn', () => scenePhoneSplit(1.2, { alt: 1 })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
