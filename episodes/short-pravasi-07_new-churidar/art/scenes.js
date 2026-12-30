// short-pravasi-07_new-churidar: one-long-street Alappuzha morning lane
// Cover: one-object-close-up (folded marigold-yellow churidar in dark cupboard!)
const TAIL = 1.6;

function laneBg(pal, scroll = 0, alt = 0) {
  const dx = ((scroll * 140) % 1080);
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#sky)')
    + C(860, 295, 76, '#fff3c4')
    + P('M0 870Q260 760 540 830T1080 790V1220H0Z', alt ? '#cf9066' : '#7ecba0')
    + palm(140 - dx * .2, 380, 1.1, alt ? '#66383b' : '#0a6158')
    + palm(960 - dx * .2, 410, 1.0, alt ? '#542c33' : '#0f7a6c')
    // Compound wall + red tiled roof houses scrolling past
    + R(0, 990, 1080, 320, alt ? '#f5d4b2' : '#fff0d6')
    + R(0, 976, 1080, 24, '#b8503c')
    + rep(3, i => {
      const hx = ((i * 420 - dx) % 1260 + 1260) % 1260 - 120;
      return R(hx, 820, 270, 170, '#ffe8cb') + P(`M${hx - 20} 830L${hx + 20} 730H${hx + 250}L${hx + 290} 830Z`, '#d95338');
    })
    // Sunlit red-earth Kerala lane
    + R(0, 1300, 1080, 620, '#d89b6e')
    + P('M0 1300H1080V1340Q540 1370 0 1340Z', '#b87b52');
}

function sceneLane(t, o = {}) {
  const pal = o.alt ? P7_B : P7_A;
  const walk = Math.sin(t * 5) * 6;
  return laneBg(pal, t * (o.moving ? 0.8 : 0), o.alt ? 1 : 0)
    // Two neighbours pausing mid-gossip at compound gate
    + G(225, 845, .64, nbr1(pal, { say: o.nSay || 0, brow: .5, smile: 1, look: [7, 2] }))
    + G(365, 860, .60, nbr2(pal, { brow: .3, smile: 1, look: [6, 2] }))
    // Ramya walking tall in her marigold-yellow & magenta churidar
    + G(690, 745 + walk, .72, remyaStand(pal, { brow: -.5, mouth: -4, look: [5, 2], nod: 5 }))
    + (o.rumour
      ? R(105, 305, 760, 104, '#fff6de', 22, 'stroke="#d92f7c" stroke-width="4"')
        + TXT(485, 372, o.rumour, 36, '#1b1d36')
      : '');
}

function foldedChuridar(x, y, s = 1) {
  return G(x, y, s,
    R(-230, -155, 460, 310, '#ffc93a', 32)
    + R(-230, 15, 460, 140, '#f2a51f', 26)
    + R(-210, -130, 420, 48, '#d92f7c', 18)
    + rep(5, i => C(-150 + i * 75, -18, 12, '#d92f7c') + C(-150 + i * 75, -18, 5, '#fffdf4'))
    + R(-230, -155, 460, 310, 'none', 32, 'stroke="#b87114" stroke-width="6"'));
}

function sceneCupboardReveal(t, o = {}) {
  const pal = o.alt ? P7_B : P7_A;
  return defs(pal)
    + R(0, 0, 1080, 1920, '#2c1f2e')
    // Dark wooden almirah shelves
    + R(75, 260, 930, 1340, '#3e2c3d', 20)
    + R(95, 280, 890, 480, '#291d2b', 12)
    + R(95, 790, 890, 440, '#291d2b', 12)
    + R(95, 1260, 890, 310, '#291d2b', 12)
    // Folded bright marigold churidar pushed to the bottom shelf
    + foldedChuridar(525, 1030, 1.05)
    // Glowing Sharjah video-call memory inset on top shelf showing Anil!
    + (o.showAnil
      ? R(260, 325, 470, 390, '#131b3d', 30, 'stroke="#ffd267" stroke-width="7"')
        + `<clipPath id="an"><rect x="278" y="343" width="434" height="354" rx="20"/></clipPath>`
        + `<g clip-path="url(#an)">${R(278, 343, 434, 354, '#2a4a7c')}${G(495, 515, .72, anil(pal, { smile: 1, brow: .5 }))}</g>`
        + R(305, 635, 380, 56, '#ffcb47', 14)
        + TXT(495, 673, 'കളർ തിരഞ്ഞെടുത്തത് അനിൽ!', 26, '#131b3d')
      : R(190, 425, 610, 120, '#131b3d', 22)
        + TXT(495, 502, '1 ഓട്ടോ യാത്ര → ഷാർജയിലെത്തി', 32, '#ffe9a8'));
}

const SHOTS = [
  ['s_01', 'lane_whisper_0', (t, c, lip, u) => sceneLane(t, { nSay: lip('s_01'), rumour: '“പിന്നെ ആരെ കാണിക്കാനാ?”' })],
  ['s_02', 'lane_whisper_1', (t, c, lip, u) => sceneLane(t, { nSay: lip('s_02'), rumour: '“പിന്നെ ആരെ കാണിക്കാനാ?”' })],
  ['s_03', 'puts_away_2', (t, c, lip, u) => sceneLane(t, { moving: true, rumour: 'ആ ചുരിദാർ അലമാരയിലായി.' })],
  ['s_04', 'gossip_sharjah_3', (t, c, lip, u) => sceneCupboardReveal(t, { showAnil: false })],
  ['s_05', 'who_picked_4', (t, c, lip, u) => sceneCupboardReveal(t, { showAnil: false })],
  ['s_06', 'who_picked_5', (t, c, lip, u) => sceneCupboardReveal(t, { showAnil: false })],
  ['s_07', 'anil_reveal_6', (t, c, lip, u) => sceneCupboardReveal(t, { showAnil: true })],
  ['s_08', 'nobody_asked_7', (t, c, lip, u) => sceneCupboardReveal(t, { showAnil: true })],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => sceneLane(1.2, { rumour: '“ആരെ കാണിക്കാനാ?”' })),
  A_turn: wrapScene('A_turn', () => sceneCupboardReveal(1.2, { showAnil: true })),
  B_hook: wrapScene('B_hook', () => sceneLane(1.2, { alt: 1, rumour: '“ആരെ കാണിക്കാനാ?”' })),
  B_turn: wrapScene('B_turn', () => sceneCupboardReveal(1.2, { alt: 1, showAnil: true })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
