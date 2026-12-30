// short-pravasi-04_last-page-notebook: backwards, very-close-on-hands
// Caption: on-an-object-in-scene (drawn right on the ruled notebook margin!)
const TAIL = 1.6;

function notebookScene(t, o = {}) {
  const pal = o.alt ? P4_B : P4_A;
  const open = o.open ?? 1;
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    // Kitchen counter / wooden shelf top view
    + R(0, 1180, 1080, 740, o.alt ? '#2b3148' : '#b8825b')
    + R(0, 1168, 1080, 18, o.alt ? '#1b2033' : '#8a5d3e')
    + (pal.glow ? C(540, 620, 580, 'url(#glow)', 'style="mix-blend-mode:screen"') : '')
    // Blue ruled notebook opened by hands
    + G(500, 760, 1,
        R(-375, -455, 760, 920, '#3a221c', 26, 'opacity=".22"')
        + R(-380, -470, 760, 920, '#2a4d8f', 24)
        + R(-356, -446, 712, 872, '#fff9eb', 14)
        + rep(15, i => L(`M-330 ${-360 + i * 52}H330`, '#bdd4eb', 2.5))
        + L('M-265 -446V426', '#e07a7a', 3.5)
        + TXT(-12, -372, 'കണക്ക് — അവസാന പേജ്', 36, '#2a4d8f')
        + (open ? R(-315, -310, 620, 108, '#fff1d0', 12)
          + TXT(-5, -242, 'മിന്നുവിന്റെ മരുന്ന് — ₹300', 38, '#1a243d')
          + (o.reveal
            ? R(-315, -162, 620, 152, '#ffe1dc', 12, 'stroke="#c93e3e" stroke-width="5"')
              + TXT(-5, -102, 'എന്റെ പ്രഷറിന്റെ മരുന്ന്', 38, '#9e2626')
              + TXT(-5, -46, 'അടുത്ത മാസം വാങ്ങാം.', 40, '#9e2626')
            : '') : '')
        + (o.note ? TXT(-5, 290, o.note, 34, '#24304c') : ''))
    // Warm hands gripping left & right notebook edges
    + L('M-40 1240Q110 1050 185 950', '#cb8059', 88) + C(195, 940, 48, '#cb8059')
    + L('M1120 1240Q960 1050 865 950', '#dc9268', 88) + C(855, 940, 48, '#dc9268')
    // Subtle Umma / Nazeera inset portraits at bottom
    + G(225, 1345, .64, umma(pal, { brow: -.4, look: [6, 3], nod: 5 }))
    + G(770, 1345, .64, `<g transform="scale(-1 1)">${nazeera(pal, { brow: -.7, cry: o.reveal ? .6 : 0, look: [6, 3], nod: 6 })}</g>`);
}

function chappalScene(t, o = {}) {
  const pal = o.alt ? P4_B : P4_A;
  return defs(pal)
    + R(0, 0, 1080, 1920, o.alt ? '#3a222a' : '#b85c4a')
    + rep(12, i => L(`M0 ${i * 170}H1080`, o.alt ? '#2b1820' : '#9c4839', 3, 'opacity=".5"'))
    + C(540, 820, 480, '#fff0c8', 'opacity=".14"')
    + chappal(500, 920, 3.1, { strap: 2, c: '#7a4a34', d: '#4d2d24', s: '#c9853f' })
    // Giant silver safety pin holding the snapped strap
    + G(620, 770, 1.35, L('M-80 20L80 -20', '#eef4fa', 16) + L('M-76 20Q0 60 76 -20', '#b8c8d8', 11) + C(-82, 22, 16, '#eef4fa'), -24)
    + R(105, 315, 780, 128, '#fff7e5', 22)
    + TXT(495, 396, o.note || 'മാസം ₹25,000 വരുന്നുണ്ട്…', 44, '#131b3d')
    + R(135, 1185, 720, 108, '#131b3d', 22)
    + TXT(495, 1254, o.bot || 'എന്നിട്ടും ഒരു സേഫ്റ്റി പിൻ!', 38, '#ffe9a8');
}

const SHOTS = [
  ['s_01', 'open_book_0', (t, c, lip, u) => notebookScene(t, { open: 1, reveal: false, note: 'ഉമ്മ എഴുതിയത്…' })],
  ['s_02', 'open_book_1', (t, c, lip, u) => notebookScene(t, { open: 1, reveal: false, note: 'ഉമ്മ എഴുതിയത്…' })],
  ['s_03', 'last_page_2', (t, c, lip, u) => notebookScene(t, { open: 1, reveal: true, note: 'അടുത്ത മാസം വാങ്ങാം' })],
  ['s_04', 'twenty_five_k_3', (t, c, lip, u) => chappalScene(t, { note: 'മാസം ₹25,000 മസ്കറ്റിൽ നിന്ന്', bot: 'അക്കൗണ്ട് ഉമ്മയുടേത്' })],
  ['s_05', 'twenty_five_k_4', (t, c, lip, u) => chappalScene(t, { note: 'മാസം ₹25,000 മസ്കറ്റിൽ നിന്ന്', bot: 'അക്കൗണ്ട് ഉമ്മയുടേത്' })],
  ['s_06', 'safety_pin_5', (t, c, lip, u) => chappalScene(t, { note: 'ചെരുപ്പിന്റെ വാറ് പൊട്ടി', bot: 'ചോദിക്കാൻ മടിച്ച് പിൻ കുത്തി' })],
  ['s_07', 'umma_shy_6', (t, c, lip, u) => notebookScene(t, { open: 1, reveal: true, note: 'അവനോട് ചോദിക്കാൻ ഉമ്മയ്ക്കും മടി' })],
  ['s_08', 'umma_shy_7', (t, c, lip, u) => notebookScene(t, { open: 1, reveal: true, note: 'അവനോട് ചോദിക്കാൻ ഉമ്മയ്ക്കും മടി' })],
  ['s_09', 'silent_three_8', (t, c, lip, u) => notebookScene(t, { open: 1, reveal: true, note: 'മൂന്നുപേരും മിണ്ടാഞ്ഞതെന്തുകൊണ്ട്?' })],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => notebookScene(1.2, { open: 1, reveal: true, note: 'അവസാന പേജ്' })),
  A_turn: wrapScene('A_turn', () => chappalScene(1.2, {})),
  B_hook: wrapScene('B_hook', () => notebookScene(1.2, { alt: 1, open: 1, reveal: true, note: 'അവസാന പേജ്' })),
  B_turn: wrapScene('B_turn', () => chappalScene(1.2, { alt: 1 })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
