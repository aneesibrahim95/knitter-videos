// Covers for short-pravasi-05_when-going-back: wide-empty-place-small-figure (NO dark fade!)
const COVERS = {
  A: () => nsIds('covA',
    almirahRoom(1.2, {})
    + TXT(540, 395, 'എന്നാ പോവുന്നത്?', 98, '#fff7e0', 'stroke="#1a122e" stroke-width="18" paint-order="stroke"')
    + TXT(540, 470, '18 വർഷം കഴിഞ്ഞ്…', 44, '#ffcb47')
  ),
  B: () => nsIds('covB',
    topDownDinner(1.2, { pushed: 1.2 })
    + TXT(540, 345, 'എന്നാ പോവുന്നത്?', 92, '#fff7e0', 'stroke="#1a122e" stroke-width="18" paint-order="stroke"')
  ),
};
