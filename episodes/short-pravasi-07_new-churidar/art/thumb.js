// Covers for short-pravasi-07_new-churidar: one-object-close-up (NO dark bottom fade!)
const COVERS = {
  A: () => nsIds('covA',
    defs(P7_A)
    + R(0, 0, 1080, 1920, '#2a1d2e')
    + R(70, 260, 940, 1400, '#3e2c3d', 24)
    + R(100, 300, 880, 1320, '#221826', 16)
    + C(540, 960, 480, '#ffc93a', 'opacity=".14"')
    + foldedChuridar(540, 1000, 1.55)
    // Bright paper price/question tag pinned to the marigold churidar
    + G(540, 560, 1,
        R(-390, -110, 780, 220, '#fff7e0', 28, 'stroke="#d92f7c" stroke-width="8"')
        + TXT(0, 28, 'ആരെ കാണിക്കാനാ?', 82, '#1b1d36'))
    + L('M540 670V760', '#ffd267', 8)
    + TXT(540, 1460, 'വാങ്ങിക്കൊടുത്തത് ആരാ?', 48, '#ffd267')
  ),
  B: () => nsIds('covB',
    sceneLane(1.2, {})
    + TXT(540, 420, 'ആരെ കാണിക്കാനാ?', 94, '#1b1d36', 'stroke="#fff6de" stroke-width="18" paint-order="stroke"')
  ),
};
