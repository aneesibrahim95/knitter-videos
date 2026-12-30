// short-general-22_thumb-over-send: one-unbroken-shot golden-evening shop desk
// Caption: higher-up-above-phone (y: 390) | Cover: two-hands (thumb hovering over Send!)
const TAIL = 1.6;

function sendDeskScene(t, o = {}) {
  const pal = o.alt ? G22_B : G22_A;
  const hover = Math.sin(t * 5) * 6;
  const draft = o.draft ?? 'എനിക്ക് കിട്ടിയെടീ!';
  const sendX = 720, sendY = 1230;
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#sky)')
    + R(0, 620, 1080, 1300, 'url(#wall)')
    // Shop window dusk glow
    + C(540, 620, 560, 'url(#glow)', 'style="mix-blend-mode:screen"')
    // Vivek peeking gently behind the phone in dusk light
    + G(225, 650, .74, vivek(pal, { brow: -.7, mouth: -5, look: [6, 5], nod: 6 }))
    // Giant crisp smartphone held steady by two brown hands
    + R(155, 540, 680, 880, '#141a33', 56, 'stroke="#7868a6" stroke-width="8"')
    + R(182, 582, 626, 796, '#1a243d', 36)
    // Header: Neethu (chat)
    + R(182, 582, 626, 104, '#243459', 28)
    + `<clipPath id="nh"><circle cx="250" cy="634" r="34"/></clipPath>`
    + `<g clip-path="url(#nh)">${G(250, 646, .22, neethu(pal, { smile: 1 }))}</g>`
    + TXT(395, 646, 'നീതു', 38, '#fff7e8')
    + TXT(685, 644, '8 മാസം മുമ്പ്', 22, '#aab8dc')
    // Optional railway station flashback inset
    + (o.flashback
      ? R(220, 720, 550, 320, '#3a2d5c', 26)
        + TXT(495, 818, 'തൃശ്ശൂർ സ്റ്റേഷൻ • 8 മാസം മുമ്പ്', 28, '#ffd27a')
        + TXT(495, 902, '“എനിക്ക് കുഴപ്പമൊന്നുമില്ല.”', 38, '#fff7e8')
        + TXT(495, 976, 'അവൾ കരഞ്ഞു. അവൻ ചിരിച്ചു.', 28, '#d5c8f0')
      : R(220, 825, 550, 170, '#2a3c63', 24)
        + TXT(495, 916, 'PSC റാങ്ക് ലിസ്റ്റ്: പേരുണ്ട്!', 32, '#ffd27a'))
    // Draft message box + green Send button
    + R(214, 1170, 440, 120, '#f7f4eb', 60)
    + TXT(425, 1246, draft, 40, '#1a243d')
    + C(sendX, sendY, 56, '#27b875')
    + P(`M${sendX - 18} ${sendY - 16}L${sendX + 24} ${sendY}L${sendX - 18} ${sendY + 16}L${sendX - 8} ${sendY}Z`, '#ffffff')
    // Hovering trembling thumb right above Send
    + L(`M960 1560Q850 1380 ${sendX + 8} ${sendY + 34 + hover}`, '#bd7850', 96)
    + C(sendX + 2, sendY + 26 + hover, 48, '#bd7850')
    + E(sendX - 4, sendY + 14 + hover, 22, 16, '#df9a72', 'opacity=".5"');
}

function oneBondScene(t, o = {}) {
  const pal = o.alt ? G22_B : G22_A;
  return defs(pal)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    + R(85, 480, 820, 860, '#1a1f40', 34)
    + TXT(495, 590, 'ഏറ്റവും അടുപ്പമുള്ള ആൾ ആരാ?', 38, '#ffd27a')
    // 10 silhouettes -> 8 amber partner bonds vs 2 other
    + rep(10, i => {
      const cx = 195 + (i % 5) * 150, cy = 770 + Math.floor(i / 5) * 210;
      const partner = i < 8;
      return C(cx, cy - 36, 30, partner ? '#ffcb47' : '#586996')
        + P(`M${cx - 42} ${cy + 64}Q${cx} ${cy - 4} ${cx + 42} ${cy + 64}Z`, partner ? '#f2a52a' : '#3a4a7a');
    })
    + TXT(495, 1185, '78–81% പുരുഷന്മാരും', 52, '#ffcb47')
    + TXT(495, 1255, 'ഭാര്യ / കാമുകി മാത്രം (UK Study)', 32, '#e6eef8');
}

const SHOTS = [
  ['s_01', 'draft_ready_0', (t, c, lip, u) => sendDeskScene(t, { draft: 'എനിക്ക് കിട്ടിയെടീ!' })],
  ['s_02', 'draft_ready_1', (t, c, lip, u) => sendDeskScene(t, { draft: 'എനിക്ക് കിട്ടിയെടീ!' })],
  ['s_03', 'thumb_freezes_2', (t, c, lip, u) => sendDeskScene(t, { draft: 'എനിക്ക് കിട്ടിയെടീ!' })],
  ['s_04', 'station_memory_3', (t, c, lip, u) => sendDeskScene(t, { flashback: true })],
  ['s_05', 'why_stuck_4', (t, c, lip, u) => sendDeskScene(t, { flashback: false })],
  ['s_06', 'why_stuck_5', (t, c, lip, u) => sendDeskScene(t, { flashback: false })],
  ['s_07', 'uk_study_6', (t, c, lip, u) => oneBondScene(t, {})],
  ['s_08', 'erase_one_7', (t, c, lip, u) => sendDeskScene(t, { draft: 'എനിക്ക് കിട്ടി…' })],
  ['s_09', 'open_end_8', (t, c, lip, u) => sendDeskScene(t, { draft: 'എനിക്ക് കി' })],
];

const BOARDS = {
  A_hook: wrapScene('A_hook', () => sendDeskScene(1.2, {})),
  A_turn: wrapScene('A_turn', () => oneBondScene(1.2, {})),
  B_hook: wrapScene('B_hook', () => sendDeskScene(1.2, { alt: 1 })),
  B_turn: wrapScene('B_turn', () => oneBondScene(1.2, { alt: 1 })),
};
BOARDS.comparison = makeComparison(['A_hook', 'A_turn', 'B_hook', 'B_turn']);
