// Covers for short-kerala-04_forty-thousand: a-question-inside-the-scene (NO dark fade!)
const COVERS = {
  A: () => nsIds('covA',
    defs(K4_A)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    + R(150, 310, 780, 220, '#132a36', 28)
    + TXT(540, 442, 'ATM RECEIPT', 56, '#8ef0e2')
    + R(190, 500, 700, 36, '#0d1b24', 12)
    // Giant receipt emerging straight down from the ATM slot
    + atmReceipt(540, 536, 1.88, '23 വർഷം • SHARJAH', '₹40,000', 'കടം ചോദിച്ചത്: ₹50,000')
    + TXT(540, 1465, 'പണം എവിടെപ്പോയി?', 78, '#ffe9a8', 'stroke="#102530" stroke-width="16" paint-order="stroke"')
  ),
  B: () => nsIds('covB',
    calendarScene(1.2, { mid: '23 വർഷം → ₹40,000' })
  ),
};
