// Covers for short-pravasi-03_father-in-phone: two-hands (NO dark bottom fade!)
const COVERS = {
  A: () => nsIds('covA',
    kannurGateBg(P3_A, 0)
    + R(0, 0, 1080, 1920, '#3a1d28', 0, 'opacity=".18"')
    + L('M-40 1480Q190 1240 420 1120', '#bf7650', 110)
    + C(435, 1110, 62, '#bf7650')
    + G(680, 860, 1.08,
        R(-180, -310, 360, 600, '#131b3d', 46, 'stroke="#ffd267" stroke-width="10"')
        + `<clipPath id="phc"><rect x="-158" y="-280" width="316" height="540" rx="32"/></clipPath>`
        + `<g clip-path="url(#phc)">${R(-158, -280, 316, 540, '#2a4a7c')}${G(0, -40, .92, pradeep(P3_A, { smile: 1, brow: .5 }))}</g>`)
    + L('M1120 1320Q920 1240 770 1140', '#d68a60', 76)
    + C(760, 1135, 42, '#d68a60')
    + TXT(540, 415, 'ഫോണിലെ അച്ഛൻ', 88, '#fff7e0', 'stroke="#2e1824" stroke-width="18" paint-order="stroke"')
  ),
  B: () => nsIds('covB',
    sceneGate(1.2, { drop: 0.9 })
    + TXT(540, 420, 'അല്ല, ഫോണിലാ!', 88, '#ffe9a8', 'stroke="#2e1824" stroke-width="18" paint-order="stroke"')
  ),
};
