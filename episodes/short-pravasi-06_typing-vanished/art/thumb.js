// Covers for short-pravasi-06_typing-vanished: a-phone-screen-only (NO dark bottom fade!)
const COVERS = {
  A: () => nsIds('covA',
    defs(P6_A)
    + R(0, 0, 1080, 1920, '#0e1630')
    + C(540, 960, 620, 'url(#glow)', 'opacity=".42"')
    + R(155, 290, 770, 1340, '#131d3d', 74, 'stroke="#5a82c9" stroke-width="10"')
    + R(188, 340, 704, 1240, '#111b36', 48)
    + R(188, 340, 704, 150, '#1a2f56', 36)
    + TXT(540, 412, '1:00 AM', 70, '#ffe39a')
    + C(458, 456, 10, '#4be39b') + TXT(556, 468, 'online', 34, '#7bf0b8')
    + R(238, 600, 604, 210, '#233a66', 30)
    + TXT(540, 690, 'ഞാൻ ഉറങ്ങാൻ പോവുകയാ.', 42, '#f0f6ff')
    + TXT(540, 756, 'നാളെ വിളിക്കാം.  •  10:30 PM', 28, '#9fb6de')
    + R(238, 920, 420, 128, '#1b3f4a', 60, 'stroke="#4be39b" stroke-width="5"')
    + TXT(410, 1002, 'typing…', 54, '#7bf0b8')
    + TXT(540, 1280, 'പിന്നെ ആരോടാ', 64, '#fff7e0')
    + TXT(540, 1365, 'ഈ സംസാരം?', 74, '#ff9f94')
  ),
  B: () => nsIds('covB',
    screenCornerScene(1.2, { typing: true })
    + TXT(540, 390, '1:00 AM • typing…', 72, '#7bf0b8', 'stroke="#0e1630" stroke-width="16" paint-order="stroke"')
  ),
};
