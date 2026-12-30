// Covers for short-general-22_thumb-over-send: two-hands (NO dark bottom fade!)
const COVERS = {
  A: () => nsIds('covA',
    sendDeskScene(1.2, { draft: 'എനിക്ക് കിട്ടിയെടീ!' })
    + TXT(540, 410, 'അയക്കണോ?', 118, '#fff7e8', 'stroke="#23163b" stroke-width="20" paint-order="stroke"')
    + TXT(540, 490, 'എക്സിന്റെ ചാറ്റിൽ…', 44, '#ffd27a')
  ),
  B: () => nsIds('covB',
    defs(G22_B)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    + C(540, 860, 560, 'url(#glow)', 'opacity=".45"')
    + G(540, 960, 1.45, vivek(G22_B, { brow: -.75, mouth: -5, look: [5, 5], nod: 6 }))
    + TXT(540, 420, 'അയക്കണോ?', 122, '#ffd27a', 'stroke="#1a1430" stroke-width="20" paint-order="stroke"')
  ),
};
