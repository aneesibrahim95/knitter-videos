// Covers for short-pravasi-01_one-minute-forty: a-phone-screen-only (NO dark bottom fade!)
const COVERS = {
  A: () => nsIds('covA',
    defs(P1_A)
    + R(0, 0, 1080, 1920, '#10152b')
    + C(540, 960, 660, 'url(#glow)', 'opacity=".4"')
    + R(175, 290, 730, 1320, '#1e2748', 72, 'stroke="#6278b0" stroke-width="10"')
    + R(206, 344, 668, 1212, '#131a34', 48)
    + TXT(540, 560, '01:40', 142, '#ff9c8e')
    + TXT(540, 636, 'പിന്നെന്താ? ഒന്നുമില്ല.', 42, '#fff5db')
    + `<clipPath id="cR"><rect x="255" y="705" width="266" height="320" rx="28"/></clipPath>`
    + R(255, 705, 266, 320, '#2a4173', 28)
    + `<g clip-path="url(#cR)">${G(388, 845, .62, reena(P1_A, { brow: -.85, nod: 10 }))}</g>`
    + `<clipPath id="cS"><rect x="559" y="705" width="266" height="320" rx="28"/></clipPath>`
    + R(559, 705, 266, 320, '#1f335c', 28)
    + `<g clip-path="url(#cS)">${G(692, 845, .62, saji(P1_A, { brow: -.85, nod: 6 }))}</g>`
    + R(255, 1085, 570, 150, '#233159', 26, 'stroke="#ff9c8e" stroke-width="4" stroke-dasharray="14 10"')
    + TXT(540, 1175, 'രണ്ടുപേരും മറച്ചതെന്ത്?', 38, '#ffe9a8')
    + C(540, 1410, 58, '#d94848')
    + L('M508 1418Q540 1396 572 1418', '#ffffff', 12)
  ),
  B: () => nsIds('covB',
    splitDoorRoom(1.2, { ended: true })
    + R(235, 310, 610, 108, '#131b3d', 26, 'stroke="#ffd267" stroke-width="4"')
    + TXT(540, 382, 'വഴക്കില്ല. പക്ഷേ…', 48, '#ffe9a8')
  ),
};
