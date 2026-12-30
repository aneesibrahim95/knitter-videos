// Covers for short-kerala-special_three-masks: one-word-very-large (NO dark bottom fade!)
const COVERS = {
  A: () => nsIds('covA',
    teaShopBg(SH_A, 0)
    + TXT(540, 495, 'നാട്ടുകാർ?', 148, '#131b3d', 'stroke="#fff7e5" stroke-width="22" stroke-linejoin="round" paint-order="stroke"')
    + R(180, 535, 720, 14, '#d95338', 7)
    + G(540, 880, 1.32, shajir(SH_A, { brow: -.1, smile: 0, look: [4, 1], mouth: -2 }))
    + maskShape(255, 865, 1.15, '#ffdf9a', '#e0983b', true)
    + maskShape(835, 885, 1.12, '#d5ecff', '#4b82b8', false)
    + maskShape(545, 1295, 1.18, '#ffd4c8', '#c95c48', false)
  ),
  B: () => nsIds('covB',
    teaShopBg(SH_B, 1)
    + R(110, 290, 860, 220, '#131b3d', 30)
    + TXT(540, 442, '87 / 100', 132, '#ffcb47')
    + G(540, 850, 1.3, shajir(SH_B, { smile: 1, brow: .5 }))
    + TXT(540, 1590, 'നാട്ടുകാർ?', 118, '#fff7e5', 'stroke="#131b3d" stroke-width="18" paint-order="stroke"')
  ),
};
