// Covers for short-pravasi-02_tap-running: one-object-close-up (NO dark bottom fade!)
const COVERS = {
  A: () => nsIds('covA',
    defs(P2_A)
    + R(0, 0, 1080, 1920, 'url(#wall)')
    + rep(14, r => rep(7, c => R(c * 158, r * 112, 150, 104, (r + c) % 3 ? '#244b78' : '#1b3a5f', 6, 'opacity=".55"')))
    + C(540, 860, 560, 'url(#glow)', 'opacity=".45"')
    + R(430, 580, 220, 320, '#b5c7d9', 48)
    + P('M430 620Q540 440 720 530L760 660H430Z', '#e4eff7')
    + R(260, 520, 190, 54, '#f0f7fc', 24)
    + P('M640 660Q656 1050 618 1480H726Q748 1050 718 660Z', '#bdeaff', 'opacity=".92"')
    + rep(8, i => C(650 + (i % 3 - 1) * 58, 1465 - (i % 4) * 32, 16, '#e8f9ff', 'opacity=".85"'))
    + TXT(540, 392, 'സോപ്പ് പോയതാ…', 92, '#ffffff', 'stroke="#0f1f3d" stroke-width="18" paint-order="stroke"')
    + G(250, 1180, 1.0,
        R(-120, -200, 240, 360, '#131b3d', 34, 'stroke="#88d3ff" stroke-width="7"')
        + `<clipPath id="cmv"><rect x="-104" y="-182" width="208" height="324" rx="22"/></clipPath>`
        + `<g clip-path="url(#cmv)">${R(-104, -182, 208, 324, '#214d63')}${G(0, -18, .55, vinod(P2_A, { smile: 1 }))}</g>`)
  ),
  B: () => nsIds('covB',
    bathMirrorScene(1.2, { cry: 1.0, phone: true })
    + TXT(540, 392, 'കണ്ണെന്താ ചുവന്നത്?', 78, '#ffefb8', 'stroke="#0f1f3d" stroke-width="16" paint-order="stroke"')
  ),
};
