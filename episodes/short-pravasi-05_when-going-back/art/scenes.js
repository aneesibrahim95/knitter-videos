// short-pravasi-05_when-going-back: top-down-table + wide empty almirah doorway
const TAIL = 1.6;
const suitcase = (x, y, k = 1) => G(x, y, k, L('M-24 -128V-172H24V-128', '#131b3d', 8) + R(-56, -130, 112, 130, '#174a8c', 12) + rep(3, i => R(-34 + i * 28, -114, 9, 98, '#0f3568', 4)) + C(-36, 4, 9, '#131b3d') + C(36, 4, 9, '#131b3d') + R(-56, -76, 112, 10, '#ffcc79'));

function bubbleTop(x, y, s, bg = '#fff5dc', fg = '#241838') {
  const w = Math.max(250, K.width(s, 42) + 74);
  const bx = Math.max(76, Math.min(912 - w, x - w / 2));
  return R(bx, y, w, 82, bg, 40) + TXT(bx + w / 2, y + 55, s, 40, fg);
}

function topDownDinner(t, o = {}) {
  const pal = o.alt ? P5_B : P5_A;
  const pushed = o.pushed ?? 0;
  return defs(pal)
    + R(0, 0, 1080, 1920, o.alt ? '#e3c09c' : '#261b3a')
    // Round wooden dining table seen from straight overhead
    + C(540, 960, 440, '#5a3628') + C(540, 960, 412, '#8c553b')
    + rep(6, i => L(`M${220 + i * 120} 620V1300`, '#70412c', 3, 'opacity=".4"'))
    // Lissy's steel plate (top)
    + G(540, 740, 1,
        C(0, 0, 118, '#c7d2de') + C(0, 0, 102, '#e6eef5')
        + E(-10, -4, 58, 44, '#fffaf0') + C(48, 22, 26, '#c4512f') + C(-48, 34, 18, '#4d9a4f'))
    // Jose's steel plate (bottom — half-eaten, pushed away!)
    + G(540, 1180 + pushed * 55, 1,
        C(0, 0, 118, '#c7d2de') + C(0, 0, 102, '#e6eef5')
        + E(-6, 8, 44, 34, '#fffaf0') + C(42, 16, 16, '#c4512f'))
    // Overhead hands/shoulders hinting both people facing each other
    + G(540, 420, .82, `<g transform="scale(-1 1)">${lisy(pal, { say: o.lSay || 0, brow: -.6, look: [4, 7] })}</g>`)
    + G(540, 1460, .8, jose(pal, { brow: -.9, look: [4, 4], mouth: -8 }))
    // Steel water jug in center
    + C(345, 960, 48, '#b6c6d6') + C(345, 960, 32, '#eaf4fc');
}

function almirahRoom(t, o = {}) {
  const pal = o.alt ? P5_B : P5_A;
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    + R(0, 1340, 1080, 580, pal.floor)
    // Bright doorway beam on far left
    + R(60, 540, 210, 800, '#ffcf78', 8)
    + P('M270 540L640 1340H270Z', '#ffcf78', 'opacity=".14"')
    // Tall dark wooden almirah holding the old Bahrain suitcase on top
    + R(620, 620, 310, 720, '#3d2a3d', 12) + R(636, 636, 136, 688, '#4f3850', 6) + R(778, 636, 136, 688, '#4a334b', 6)
    + C(758, 970, 9, '#ffd267') + C(792, 970, 9, '#ffd267')
    + suitcase(775, 620, 1.35)
    // Jose standing small in the room
    + G(430, 760, .64, joseStand(pal, { mundu: 1, brow: -.85, look: [7, -4], near: [[-180, 430], [-140, 560]], far: [[190, 380], [280, 220]] }))
    + (o.smsCard
      ? R(115, 290, 760, 172, '#131b3d', 24, 'stroke="#ff9f94" stroke-width="5"')
        + TXT(495, 358, '5-ാം തീയതി • ബാങ്ക് SMS ഇല്ല', 38, '#ff9f94')
        + TXT(495, 420, 'കഴിഞ്ഞ 18 വർഷത്തിൽ ആദ്യമായി.', 30, '#e8eef8')
      : '');
}

const SHOTS = [
  ['s_01', 'neighbour_q_0', (t, c, lip, u) => defs(P5_A) + R(0, 0, 1080, 1920, 'url(#sky)') + R(0, 1180, 1080, 740, '#c2835b') + G(495, 760, 1.15, mathai(P5_A, { say: lip('s_01'), smile: 1 })) + bubbleTop(490, 320, 'ജോസേ, ഇനി എന്നാ തിരിച്ചു പോകുന്നത്?', '#fff5dc')],
  ['s_02', 'neighbour_q_1', (t, c, lip, u) => defs(P5_A) + R(0, 0, 1080, 1920, 'url(#sky)') + R(0, 1180, 1080, 740, '#c2835b') + G(495, 760, 1.15, mathai(P5_A, { say: lip('s_02'), smile: 1 })) + bubbleTop(490, 320, 'ജോസേ, ഇനി എന്നാ തിരിച്ചു പോകുന്നത്?', '#fff5dc')],
  ['s_03', 'two_months_2', (t, c, lip, u) => topDownDinner(t, { pushed: 0 })],
  ['s_04', 'lissy_turn_3', (t, c, lip, u) => topDownDinner(t, { pushed: 0.2 })],
  ['s_05', 'lissy_asks_4', (t, c, lip, u) => topDownDinner(t, { pushed: 1.0, lSay: lip('s_05') }) + bubbleTop(495, 265, 'ജോസേട്ടൻ ഇനി എന്നാ പോകുന്നത്?', '#ffebd2')],
  ['s_06', 'lissy_asks_5', (t, c, lip, u) => topDownDinner(t, { pushed: 1.0, lSay: lip('s_06') }) + bubbleTop(495, 265, 'ജോസേട്ടൻ ഇനി എന്നാ പോകുന്നത്?', '#ffebd2')],
  ['s_07', 'suitcase_6', (t, c, lip, u) => almirahRoom(t, {})],
  ['s_08', 'no_sms_7', (t, c, lip, u) => almirahRoom(t, { smsCard: true })],
  ['s_09', 'open_end_8', (t, c, lip, u) => almirahRoom(t, { smsCard: true }) + bubbleTop(495, 1400, '18 വർഷം കാത്തിരുന്ന അവൾ ചോദിച്ചതെന്താ?', '#ffcb47', '#131b3d')],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => topDownDinner(1.2, { pushed: 1.0 }) + bubbleTop(495, 265, 'എന്നാ തിരിച്ചു പോകുന്നത്?', '#ffebd2')),
  A_turn: wrapScene('A_turn', () => almirahRoom(1.2, { smsCard: true })),
  B_hook: wrapScene('B_hook', () => topDownDinner(1.2, { alt: 1, pushed: 1.0 }) + bubbleTop(495, 265, 'എന്നാ തിരിച്ചു പോകുന്നത്?', '#ffebd2')),
  B_turn: wrapScene('B_turn', () => almirahRoom(1.2, { alt: 1, smsCard: true })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
