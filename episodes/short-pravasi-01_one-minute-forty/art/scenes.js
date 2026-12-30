// short-pravasi-01_one-minute-forty: seen-through-door vertical split (NO blur bars!)
const TAIL = 1.6;

function bubbleML(x, y, textStr, side, bg = '#fff7e0', fg = '#131b3d', a = 1) {
  const w = Math.max(240, K.width(textStr, 46) + 74);
  const bx = Math.max(78, Math.min(912 - w, x - w / 2));
  const tail = side === 'left'
    ? P(`M${bx + 54} ${y + 72}L${bx + 26} ${y + 112}L${bx + 92} ${y + 72}Z`, bg)
    : P(`M${bx + w - 92} ${y + 72}L${bx + w - 26} ${y + 112}L${bx + w - 54} ${y + 72}Z`, bg);
  return `<g opacity="${a}">`
    + R(bx, y, w, 78, bg, 38) + tail
    + TXT(bx + w / 2, y + 53, textStr, 44, fg) + '</g>';
}

function splitDoorRoom(t, o = {}) {
  const pal = o.alt ? P1_B : P1_A;
  const sec = o.sec ?? 78;
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  const ended = !!o.ended;
  return defs(pal)
    + R(0, 0, 1080, 1920, '#0f1328')
    + `<clipPath id="topDoor"><rect x="64" y="64" width="952" height="840" rx="28"/></clipPath>`
    + `<g clip-path="url(#topDoor)">`
    + R(64, 64, 952, 840, 'url(#wall)')
    + R(690, 180, 220, 240, pal.frame, 8)
    + R(706, 196, 188, 208, 'url(#sky)') + C(830, 252, 26, pal.moon) + palm(750, 260, .48, pal.palm)
    + C(190, 440, 280, 'url(#glow)', 'style="mix-blend-mode:screen"')
    + R(140, 480, 74, 14, pal.wood2, 4) + P('M124 390H230L256 480H98Z', pal.shade)
    + P('M64 730Q520 675 1016 745V904H64Z', pal.sheet)
    + G(460, 420, 1.02, reena(pal, { say: o.rSay || 0, brow: -.85, mouth: -7, look: [4, 7], nod: o.ended ? 14 : 8 }) + armR(pal, o.ended ? .95 : .08))
    + R(64, 64, 952, 840, 'none', 28, 'stroke="#5c362e" stroke-width="24"')
    + `</g>`
    + `<clipPath id="botDoor"><rect x="64" y="1016" width="952" height="840" rx="28"/></clipPath>`
    + `<g clip-path="url(#botDoor)">`
    + R(64, 1016, 952, 840, 'url(#wall)')
    + R(64, 1690, 952, 166, pal.floor)
    + R(130, 1110, 220, 180, pal.frame, 8)
    + R(144, 1124, 192, 152, 'url(#sky)') + rep(4, i => R(156 + i * 44, 1210 - (i % 2) * 34, 34, 76 + (i % 2) * 34, pal.city))
    + R(575, 1430, 390, 18, pal.steelS, 4) + R(585, 1384, 370, 48, pal.mat, 12) + R(855, 1358, 90, 32, pal.pillow2, 10)
    + R(575, 1260, 14, 310, pal.steel, 4) + R(951, 1310, 14, 260, pal.steelS, 4)
    + L('M582 1280H958', pal.steel, 10)
    + G(365, 1305, .98, saji(pal, { say: o.sSay || 0, brow: -.8, look: [6, 3], nod: o.ended ? 10 : 4 }))
    + R(64, 1016, 952, 840, 'none', 28, 'stroke="#2b3d66" stroke-width="24"')
    + `</g>`
    + R(260, 914, 560, 92, '#131b3d', 46, 'stroke="#ffd267" stroke-width="4"')
    + C(332, 960, 14, ended ? '#e04f4f' : '#3bd186')
    + TXT(560, 978, ended ? 'ENDED  01:40' : `${mm}:${ss}`, 44, ended ? '#ff9f94' : '#fff7e0');
}

function scenePhoneReveal(t, o = {}) {
  const pal = o.alt ? P1_B : P1_A;
  return defs(pal)
    + R(0, 0, 1080, 1920, '#10152b')
    + C(540, 880, 620, 'url(#glow)', 'opacity=".35"')
    + R(225, 290, 630, 1220, '#1c2340', 64, 'stroke="#586ea6" stroke-width="8"')
    + R(252, 342, 576, 1110, '#141a33', 44)
    + TXT(540, 520, '01:40', 112, '#ff9c8e')
    + TXT(540, 592, 'കോൾ അവസാനിച്ചു', 38, '#cdd6ee')
    + R(295, 665, 232, 260, '#2a4173', 24)
    + `<clipPath id="miniR"><rect x="295" y="665" width="232" height="260" rx="24"/></clipPath>`
    + `<g clip-path="url(#miniR)">${G(412, 775, .52, reena(pal, { brow: -.8, nod: 10 }))}</g>`
    + R(553, 665, 232, 260, '#1f335c', 24)
    + `<clipPath id="miniS"><rect x="553" y="665" width="232" height="260" rx="24"/></clipPath>`
    + `<g clip-path="url(#miniS)">${G(668, 775, .52, saji(pal, { brow: -.8, nod: 6 }))}</g>`
    + R(295, 975, 490, 145, '#ffebd2', 24)
    + TXT(540, 1036, o.topLine || 'സ്കൂട്ടർ ആദ്യമായി ഓടിച്ചു', 32, '#131b3d')
    + TXT(540, 1084, 'പറഞ്ഞത്: ഒന്നുമില്ല', 28, '#c23a3a')
    + R(295, 1148, 490, 145, '#dbe7ff', 24)
    + TXT(540, 1209, o.botLine || 'ബിജു പോയി, കട്ടിൽ കാലി', 32, '#131b3d')
    + TXT(540, 1257, 'പറഞ്ഞത്: ഒന്നുമില്ല', 28, '#c23a3a');
}

const SHOTS = [
  ['h_01', 'call_q1', (t, c, lip, u) => splitDoorRoom(t, { sec: 78 + Math.floor(u * 2), sSay: lip('h_01') }) + bubbleML(480, 1120, 'പിന്നെന്താ?', 'left')],
  ['h_02', 'call_a1', (t, c, lip, u) => splitDoorRoom(t, { sec: 82 + Math.floor(u * 2), rSay: lip('h_02') }) + bubbleML(520, 270, 'ഒന്നുമില്ല.', 'right')],
  ['h_03', 'call_q2', (t, c, lip, u) => splitDoorRoom(t, { sec: 87 + Math.floor(u * 2), sSay: lip('h_03') }) + bubbleML(480, 1120, 'വേറെന്താ?', 'left')],
  ['h_04', 'call_a2', (t, c, lip, u) => splitDoorRoom(t, { sec: 92 + Math.floor(u * 2), rSay: lip('h_04') }) + bubbleML(520, 270, 'ഒന്നുമില്ല.', 'right')],
  ['h_05', 'hangup', (t, c, lip, u) => splitDoorRoom(t, { sec: 98, sSay: lip('h_05') }) + bubbleML(480, 1120, 'എന്നാ ശരി, വെക്കട്ടെ.', 'left')],
  ['t_01', 'ended_140', (t, c, lip, u) => splitDoorRoom(t, { ended: true })],
  ['t_02a', 'reena_day', (t, c, lip, u) => scenePhoneReveal(t, { topLine: 'ആദ്യമായി സ്കൂട്ടർ ഓടിച്ചു', botLine: 'ഒരു വഴക്കുമില്ല' })],
  ['t_03', 'saji_bunk', (t, c, lip, u) => scenePhoneReveal(t, { topLine: 'ആദ്യമായി സ്കൂട്ടർ ഓടിച്ചു', botLine: 'അടുത്ത കട്ടിൽ കാലി' })],
  ['e_01', 'saji_thought', (t, c, lip, u) => splitDoorRoom(t, { ended: true }) + bubbleML(500, 1110, 'അവളെ വിഷമിപ്പിക്കണ്ട', 'left', '#dbe7ff')],
  ['e_02', 'reena_thought', (t, c, lip, u) => splitDoorRoom(t, { ended: true }) + bubbleML(500, 260, 'ക്ഷീണിച്ചയാളോട് പറയണ്ട', 'right', '#ffebd2')],
  ['e_03', 'open_end', (t, c, lip, u) => splitDoorRoom(t, { ended: true }) + R(120, 745, 760, 108, '#131b3d', 24) + TXT(500, 814, 'പറയാൻ ഉണ്ടായിരുന്ന ആ കാര്യം?', 36, '#ffe89c')],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => splitDoorRoom(1.2, { sec: 84 }) + bubbleML(520, 270, 'ഒന്നുമില്ല.', 'right') + bubbleML(480, 1120, 'പിന്നെന്താ?', 'left')),
  A_turn: wrapScene('A_turn', () => scenePhoneReveal(1.2, {})),
  B_hook: wrapScene('B_hook', () => splitDoorRoom(1.2, { alt: 1, sec: 84 }) + bubbleML(520, 270, 'ഒന്നുമില്ല.', 'right') + bubbleML(480, 1120, 'പിന്നെന്താ?', 'left')),
  B_turn: wrapScene('B_turn', () => scenePhoneReveal(1.2, { alt: 1 })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
