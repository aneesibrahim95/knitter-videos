// short-kerala-04_forty-thousand: one-number-made-visible, Vadakara morning ATM mist
// Caption: on-an-object-in-scene (drawn right on the ATM receipt / calendar sheet!)
const TAIL = 1.6;

function atmReceipt(x, y, s, topText, bigText, botText) {
  return G(x, y, s,
    R(-210, -20, 420, 380, '#f7f9f5', 10, 'stroke="#b8c9c2" stroke-width="4"')
    + rep(7, i => P(`M${-210 + i * 60} 360l30 24l30 -24Z`, '#f7f9f5'))
    + TXT(0, 56, topText, 28, '#2b4a4a')
    + L('M-168 88H168', '#a0b8b0', 3, 'stroke-dasharray="10 8"')
    + TXT(0, 182, bigText, 76, '#b82e2e')
    + L('M-168 220H168', '#a0b8b0', 3, 'stroke-dasharray="10 8"')
    + TXT(0, 290, botText, 30, '#1c3336'));
}

function atmScene(t, o = {}) {
  const pal = o.alt ? K4_B : K4_A;
  const printOut = o.printOut ?? 1;
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    // ATM kiosk glass & misty Vadakara morning outside
    + R(50, 200, 980, 1340, o.alt ? '#edd2ba' : '#163847', 26)
    + R(105, 255, 870, 310, 'url(#sky)', 16)
    + R(105, 450, 870, 115, '#ffffff', 0, 'opacity=".14"')
    // ATM machine body
    + R(120, 620, 460, 740, '#c6d6da', 28)
    + R(165, 680, 370, 240, '#1e4a5e', 16)
    + TXT(350, 780, 'BAL INQUIRY', 32, '#8ef0e2')
    + TXT(350, 845, '₹40,000', 54, '#ffffff')
    // Receipt slot & printed slip
    + R(200, 980, 300, 22, '#13242c', 6)
    + `<clipPath id="rc"><rect x="130" y="998" width="440" height="${Math.round(390 * printOut)}"/></clipPath>`
    + `<g clip-path="url(#rc)">${atmReceipt(350, 998, 0.96, '23 വർഷം • SHARJAH', '₹40,000', o.note || 'ബാക്കി തുക')}</g>`
    // Ashokan & Babu inside the misty booth
    + G(740, 760, .78, `<g transform="scale(-1 1)">${ash(pal, { age: 2, say: o.aSay || 0, brow: -.75, mouth: -5, look: [5, 3] })}</g>`)
    + (o.babu
      ? G(215, 1160, .72, babu(pal, { smile: 1, say: o.bSay || 0, brow: .6 }))
        + R(310, 1160, 430, 88, '#fff7e0', 22) + TXT(525, 1218, '₹50,000 കടം തരുമോ?', 30, '#131b3d')
      : '');
}

function calendarScene(t, o = {}) {
  const pal = o.alt ? K4_B : K4_A;
  const coins = o.coins ?? 5;
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    // One iron nail holding 23 stacked Sharjah calendars
    + C(495, 330, 18, '#b8c4ce') + R(489, 330, 12, 60, '#7a8a98')
    + rep(10, i => R(245 + i * 7, 390 + i * 8, 490, 500, i === 9 ? '#fff6e0' : '#dce2eb', 14, 'stroke="#8a96a8" stroke-width="2"'))
    + R(310, 464, 490, 110, '#c23a3a', 12)
    + TXT(555, 538, '23 കലണ്ടറുകൾ', 52, '#fff7e0')
    + TXT(555, 690, '1998 → 2021', 74, '#131b3d')
    + TXT(555, 790, o.mid || '“ഒരു വർഷം കൂടി…”', 44, '#9e2626')
    // 100 dots -> fewer than 5 reached their goal!
    + R(125, 1045, 740, 380, '#131b3d', 28)
    + TXT(495, 1118, 'ലക്ഷ്യം നേടി മടങ്ങിയവർ', 34, '#e6eef8')
    + rep(20, i => C(188 + (i % 10) * 68, 1200 + Math.floor(i / 10) * 64, i < 1 ? 22 : 16, i < 1 ? '#ffcb47' : '#3a4a7a'))
    + TXT(495, 1375, 'നൂറിൽ 5 പേർ പോലുമില്ല (KMS 2023)', 32, '#ffcb47');
}

const SHOTS = [
  ['s_01', 'atm_slip_0', (t, c, lip, u) => atmScene(t, { printOut: K.S(u, 0, .9), aSay: lip('s_01'), note: 'BAL: ₹40,000' })],
  ['s_02', 'atm_slip_1', (t, c, lip, u) => atmScene(t, { printOut: K.S(u, 0, .9), aSay: lip('s_02'), note: 'BAL: ₹40,000' })],
  ['s_03', 'babu_calls_2', (t, c, lip, u) => atmScene(t, { printOut: 1, babu: true, aSay: lip('s_03'), note: 'വടകര ATM' })],
  ['s_04', 'fifty_ask_3', (t, c, lip, u) => atmScene(t, { printOut: 1, babu: true, bSay: lip('s_04') })],
  ['s_05', 'fold_slip_4', (t, c, lip, u) => atmScene(t, { printOut: 0.35, aSay: lip('s_05'), note: 'നോക്കട്ടെ ബാബൂ.' })],
  ['s_06', 'kms_stat_5', (t, c, lip, u) => calendarScene(t, { mid: '100-ൽ 5 പോലുമില്ല' })],
  ['s_07', 'one_more_yr_6', (t, c, lip, u) => calendarScene(t, { mid: '“ഒരു വർഷം കൂടി…”' })],
  ['s_08', 'where_money_7', (t, c, lip, u) => calendarScene(t, { mid: 'ആ പണം എവിടെപ്പോയി?' })],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => atmScene(1.2, { printOut: 1, babu: true })),
  A_turn: wrapScene('A_turn', () => calendarScene(1.2, {})),
  B_hook: wrapScene('B_hook', () => atmScene(1.2, { alt: 1, printOut: 1, babu: true })),
  B_turn: wrapScene('B_turn', () => calendarScene(1.2, { alt: 1 })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
