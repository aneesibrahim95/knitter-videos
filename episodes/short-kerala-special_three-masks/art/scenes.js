// short-kerala-special_three-masks: hot-noon-cream Kerala tea-shop veranda
// Format: viewer-guesses-then-answer | Cover: one-word-very-large
const TAIL = 1.6;

function maskShape(x, y, s, color, accent, smile, label) {
  return G(x, y, s,
    E(0, 6, 70, 84, '#131b3d', 'opacity=".14"')
    + P('M-64 -58Q0 -96 64 -58Q76 18 46 66Q0 92 -46 66Q-76 18 -64 -58Z', color)
    + P('M-64 -58Q0 -96 0 -72V82Q-46 66 -64 -58Z', accent, 'opacity=".25"')
    + E(-26, -12, 11, 14, '#131b3d') + E(26, -12, 11, 14, '#131b3d')
    + L(smile ? 'M-24 28Q0 50 24 28' : 'M-22 36Q0 22 22 36', '#131b3d', 6)
    + (label ? TXT(0, 116, label, 24, '#131b3d') : '')
  );
}

function teaShopBg(t, warmShift = 0) {
  return defs(t)
    + R(0, 0, 1080, 1920, 'url(#sky)')
    + C(860, 290, 92, '#fff5cf')
    + C(860, 290, 140, '#fff5cf', 'opacity=".28"')
    + P('M0 890Q240 760 520 840T1080 800V1220H0Z', warmShift ? '#e0a97a' : '#85cba4')
    + P('M0 980Q300 880 620 960T1080 910V1320H0Z', warmShift ? '#ba7a52' : '#1b857a')
    + palm(100, 360, 1.25, '#0b5a55') + palm(1010, 420, 1.1, '#0d6f67')
    + R(0, 960, 1080, 520, warmShift ? '#ffeed2' : '#fff7e5')
    + P('M-20 970L70 790H1010L1100 970Z', '#d95338')
    + rep(11, i => L(`M${50 + i * 95} 790L${20 + i * 102} 970`, '#b23b2a', 6))
    + R(0, 960, 1080, 22, '#7d3026')
    + R(100, 1010, 260, 230, '#0f5c5c', 8)
    + R(118, 1028, 224, 96, '#ffe09b')
    + rep(4, i => C(152 + i * 52, 1094, 18, ['#e0533f', '#f4b53e', '#5ca65a', '#e0533f'][i]))
    + R(0, 1340, 1080, 580, '#8d5336')
    + R(0, 1326, 1080, 24, '#6b3b24')
    + G(820, 1296, 1.05,
        P('M-34 -74H34L26 26H-26Z', '#eef6f8', 'opacity=".86"')
        + P('M-28 -28H28L23 22H-23Z', '#b86c36')
        + R(-34, -74, 68, 8, '#ffffff', 4, 'opacity=".7"'));
}

function drawHundredGrid(x0, y0, lit, t) {
  const show = K.S(t, 0, 1.0);
  const count = Math.round(lit * show);
  return R(x0 - 30, y0 - 36, 620, 620, '#131b3d', 28, 'opacity=".92"')
    + rep(100, i => {
      const col = i % 10, row = Math.floor(i / 10);
      const on = i < count;
      return C(x0 + 28 + col * 56, y0 + 20 + row * 56, on ? 19 : 14, on ? '#ffcb47' : '#3a4a7a');
    });
}

function sceneHook(t, o = {}) {
  const pal = o.alt ? SH_B : SH_A;
  const bob = Math.sin(t * 2.1) * 7;
  const spread = o.spread ?? 1;
  return teaShopBg(pal, o.alt ? 1 : 0)
    + G(495, 760 + bob, 1.08, shajir(pal, { say: o.say || 0, brow: o.brow ?? .2, smile: o.smile, look: o.look || [5, 2] }))
    + maskShape(225, 595 - spread * 25 + Math.sin(t * 1.7) * 9, .95, '#ffdf9a', '#e0983b', true, 'കൂട്ടുകാർ')
    + maskShape(775, 595 - spread * 25 + Math.sin(t * 1.9 + 1) * 9, .95, '#d5ecff', '#4b82b8', false, 'പുറത്ത്')
    + maskShape(495, 420 - spread * 10 + Math.sin(t * 1.5 + 2) * 8, .92, '#ffd4c8', '#c95c48', false, 'വീട്ടിൽ')
    + (o.questionTag ? R(190, 250, 610, 88, '#131b3d', 22) + TXT(495, 310, o.questionTag, 40, '#ffe89c') : '');
}

function sceneGuess(t, o = {}) {
  const pal = o.alt ? SH_B : SH_A;
  const reveal = o.reveal ? 87 : 0;
  return teaShopBg(pal, o.alt ? 1 : 0)
    + R(0, 0, 1080, 1920, '#0f1c33', 0, 'opacity=".22"')
    + drawHundredGrid(220, 460, reveal || 50, o.reveal ? t : 0.4)
    + (o.reveal
      ? R(210, 255, 570, 130, '#ffcb47', 24)
        + TXT(495, 338, '87 / 100', 68, '#131b3d')
        + TXT(495, 376, 'രഹസ്യമായി സമ്മതിച്ചു', 26, '#131b3d')
      : R(210, 265, 570, 106, '#fff6e0', 22)
        + TXT(495, 333, '30?  50?  80?', 54, '#131b3d'))
    + G(195, 1130, .72, shopUncle(pal, { look: [7, -2] }))
    + G(820, 1140, .76, `<g transform="scale(-1 1)">${shajir(pal, { smile: o.reveal ? 1 : 0, brow: o.reveal ? .6 : 0 })}</g>`);
}

function sceneCrowd(t, o = {}) {
  const pal = o.alt ? SH_B : SH_A;
  return teaShopBg(pal, o.alt ? 1 : 0)
    + G(495, 790, 1.08, shajir(pal, { brow: -.1, smile: 1, look: [4, 2] }))
    + G(225, 965, .64, shopUncle(pal, { cloth: '#e9f2f7', clothS: '#b5c6d6', smile: 1 }))
    + G(785, 965, .64, `<g transform="scale(-1 1)">${shopUncle(pal, { cloth: '#f5e4d2', clothS: '#d2b494', smile: 1 })}</g>`)
    + R(165, 290, 660, 118, '#131b3d', 24) + TXT(495, 366, '4-ൽ 3 പേരും കുറച്ചു ഊഹിച്ചു', 38, '#ffe89c');
}

const SHOTS = [
  ['s_01', 'hook_0', (t, c, lip, u) => sceneHook(t, { say: lip('s_01'), questionTag: 'മൂന്ന് മുഖംമൂടി?' })],
  ['s_02', 'hook_1', (t, c, lip, u) => sceneHook(t, { say: lip('s_02'), questionTag: 'രഹസ്യ ചോദ്യം?' })],
  ['s_03', 'shajir_masks_2', (t, c, lip, u) => sceneHook(t, { say: lip('s_03'), spread: 1.2 })],
  ['s_04', 'three_beats_3', (t, c, lip, u) => sceneHook(t, { say: lip('s_04'), spread: 1.6, brow: -.3 })],
  ['s_05', 'three_beats_4', (t, c, lip, u) => sceneHook(t, { say: lip('s_05'), spread: 1.6, brow: -.3 })],
  ['s_06', 'guess_prompt_5', (t, c, lip, u) => sceneGuess(u, { reveal: false })],
  ['s_07', 'reveal_87_6', (t, c, lip, u) => sceneGuess(u, { reveal: true })],
  ['s_08', 'reveal_87_7', (t, c, lip, u) => sceneGuess(u, { reveal: true })],
  ['s_09', 'three_in_four_8', (t, c, lip, u) => sceneCrowd(t, {})],
  ['s_10', 'mask_realize_9', (t, c, lip, u) => sceneHook(t, { say: lip('s_10'), spread: 0.4, brow: -.2, look: [4, 4] })],
  ['s_11', 'mask_realize_10', (t, c, lip, u) => sceneHook(t, { say: lip('s_11'), spread: 0.4, brow: -.2, look: [4, 4] })],
  ['s_12', 'end_question_11', (t, c, lip, u) => sceneHook(t, { say: lip('s_12'), spread: 0.1, smile: 1, brow: .5 })],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => sceneHook(1.2, { spread: 1.2, questionTag: 'മൂന്ന് മുഖംമൂടി?' })),
  A_turn: wrapScene('A_turn', () => sceneGuess(1.2, { reveal: true })),
  B_hook: wrapScene('B_hook', () => sceneHook(1.2, { alt: 1, spread: 1.2, questionTag: 'മൂന്ന് മുഖംമൂടി?' })),
  B_turn: wrapScene('B_turn', () => sceneGuess(1.2, { alt: 1, reveal: true })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
