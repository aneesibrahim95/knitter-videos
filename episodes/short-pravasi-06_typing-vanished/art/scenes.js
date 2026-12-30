// short-pravasi-06_typing-vanished: screen-story blue-glow-one-room 1:00 AM
// Caption: higher-up-above-phone (y: 390) | Cover: a-phone-screen-only
const TAIL = 1.6;

function screenCornerScene(t, o = {}) {
  const pal = o.alt ? P6_B : P6_A;
  const typing = o.typing ?? true;
  const dot = i => C(395 + i * 28, 1086 + Math.sin(t * 9 - i * 1.1) * 6, 8, '#4be39b');
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    // Sewing machine silhouette in dark violet corner
    + R(0, 1340, 1080, 580, '#141a33')
    + R(40, 1220, 260, 120, '#222b52', 12) + R(60, 1140, 180, 90, '#2a3566', 10)
    // Cool cyan phone glow illuminating Sreeja above the phone
    + C(495, 760, 520, 'url(#glow)', 'style="mix-blend-mode:screen"')
    + G(790, 620, .68, `<g transform="scale(-1 1)">${sreeja(pal, { brow: -.85, look: [5, 5], lid: .25, mouth: -5 })}</g>`)
    // Giant vertical smartphone chat screen
    + R(140, 520, 680, 930, '#0f162e', 52, 'stroke="#5a82c9" stroke-width="8"')
    + R(166, 558, 628, 854, '#111b36', 36)
    // Header bar: 1:00 AM • online
    + R(166, 558, 628, 110, '#182b4f', 30)
    + TXT(310, 616, 'മനോജേട്ടൻ', 34, '#f0f6ff')
    + C(238, 646, 7, '#4be39b') + TXT(315, 654, o.onlineLabel || 'online', 24, '#7bf0b8')
    + TXT(710, 626, '1:00 AM', 30, '#ffe39a')
    // 10:30 PM message bubble from Manoj
    + R(206, 735, 520, 148, '#233a66', 26)
    + TXT(466, 796, 'ഞാൻ ഉറങ്ങാൻ പോവുകയാ.', 34, '#f0f6ff')
    + TXT(466, 846, 'നാളെ വിളിക്കാം.', 34, '#f0f6ff')
    + TXT(665, 870, '10:30 PM', 20, '#9fb6de')
    // Pulsing typing… pill (vanishes on beat)
    + (typing
      ? R(206, 1042, 290, 88, '#1b3f4a', 42, 'stroke="#4be39b" stroke-width="3"')
        + TXT(306, 1098, 'typing', 32, '#7bf0b8') + dot(0) + dot(1) + dot(2)
      : '')
    // Optional myth-bust stamp right inside screen
    + (o.stamp
      ? R(198, 978, 564, 150, '#ffcb47', 24)
        + TXT(480, 1044, 'online ≠ സംസാരം', 48, '#131b3d')
        + TXT(480, 1096, 'ആപ്പ് തുറന്നിരിപ്പുണ്ട് എന്ന് മാത്രം', 26, '#131b3d')
      : '')
    + (o.endPrompt
      ? R(198, 1210, 564, 124, '#2b3e6e', 22, 'stroke="#ffe39a" stroke-width="3"')
        + TXT(480, 1286, 'ടൈപ്പ് ചെയ്ത് മായ്ച്ച വരി?', 34, '#ffe39a')
      : '');
}

const SHOTS = [
  ['s_01', 'online_1am_0', (t, c, lip, u) => screenCornerScene(t, { typing: false })],
  ['s_02', 'online_1am_1', (t, c, lip, u) => screenCornerScene(t, { typing: false })],
  ['s_03', 'prev_msg_2', (t, c, lip, u) => screenCornerScene(t, { typing: false })],
  ['s_04', 'sleep_msg_3', (t, c, lip, u) => screenCornerScene(t, { typing: false })],
  ['s_05', 'sleep_msg_4', (t, c, lip, u) => screenCornerScene(t, { typing: false })],
  ['s_06', 'typing_vanish_5', (t, c, lip, u) => screenCornerScene(t, { typing: u < 2.2 })],
  ['s_07', 'myth_bust_6', (t, c, lip, u) => screenCornerScene(t, { typing: false, stamp: true })],
  ['s_08', 'myth_bust_7', (t, c, lip, u) => screenCornerScene(t, { typing: false, stamp: true })],
  ['s_09', 'fear_writes_8', (t, c, lip, u) => screenCornerScene(t, { typing: false, stamp: true })],
  ['s_10', 'open_end_9', (t, c, lip, u) => screenCornerScene(t, { typing: true, endPrompt: true })],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => screenCornerScene(1.2, { typing: true })),
  A_turn: wrapScene('A_turn', () => screenCornerScene(1.2, { typing: false, stamp: true })),
  B_hook: wrapScene('B_hook', () => screenCornerScene(1.2, { alt: 1, typing: true })),
  B_turn: wrapScene('B_turn', () => screenCornerScene(1.2, { alt: 1, typing: false, stamp: true })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
