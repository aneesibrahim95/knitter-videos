// film-love-01 full episode animation: 83 lines / 116 clips, EVERY shot tied dynamically to narration IDs.
// Pure functions of local time u, shot length d, and v(id) = [start, end] in local time.
// Stable blocking (no perpetual zooms/drifts). Zero film stills, zero actor likenesses, zero chapter slides/badges.
// Right half of the final shot (z_03 + 6.3 s hold) is kept open for YouTube's end screen.

const HOLD_FL = 6.3;
const flCl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const flSm = x => { x = flCl(x); return x * x * (3 - 2 * x); };
const flLerp = (a, b, p) => a + (b - a) * flCl(p);
const flTalk = (u, ids, v) => ids.some(id => { const p = v(id); return p && u >= p[0] && u <= p[1]; }) ? .28 + .22 * Math.abs(Math.sin(u * 13)) : 0;
const flBlink = u => (u % 4.1) > 3.96 ? .88 : 0;
const flRainMove = (x, y, w, h, n, u, op = .26) => rep(n, i => {
  const rx = x + ((i * 73) % w);
  const ry = y + (((i * 47) + u * (110 + (i % 3) * 35)) % h);
  const len = 20 + (i % 3) * 12;
  return L(`M${rx} ${ry}l-6 ${len}`, '#b9dcf2', 2.2, `opacity="${op}"`);
});

// Subtle unobtrusive time/place/step label (never a chapter announcement slide or series badge)
const flLabel = (x, y, s, w, bg = '#0f1c2b', fg = '#f2f5fa', bd = '#7b99bd') =>
  R(x, y, w, 40, bg, 9, `fill-opacity=".82" stroke="${bd}" stroke-width="1.5" stroke-opacity=".5"`) +
  FL_TXT(x + w / 2, y + 26, s, 17, fg);

// Clean floating spoken quote (borderless/softly backed, positioned clear of faces)
const flQuote = (u, p, x, y, s, w, fg = '#f6f3ec', bg = '#0b1824') => {
  if (!p || u < p[0] - .1 || u > p[1] + .35) return '';
  const op = flCl(Math.min((u - p[0] + .1) / .2, (p[1] + .35 - u) / .25));
  return `<g opacity="${op}">` + R(x - w / 2, y, w, 62, bg, 14, `fill-opacity=".88" stroke="#99b6d4" stroke-width="1.5" stroke-opacity=".45"`) +
    FL_TXT(x, y + 40, s, 26, fg) + `</g>`;
};

// Simple crisp SVG badge/step marker (only for the 4 viewer guide steps — no slides)
const flStepTag = (num, title, w = 440) =>
  R(42, 34, w, 50, '#27434a', 12, 'fill-opacity=".92" stroke="#f2d49b" stroke-width="2"') +
  C(74, 59, 17, '#f2d49b') + FL_TXT(74, 65, String(num), 20, '#1e3136') +
  FL_TXT(104, 66, title, 20, '#fff9ee', 'start');

// Clean wrap for SVG without relying on foreignObject
const flKeyWord = (u, t0, s, y = 626, w = 620, fg = '#fff7e6', bg = '#101f30') => {
  const op = flCl((u - t0) / .3);
  if (op <= 0) return '';
  return `<g opacity="${op}">` + R(640 - w / 2, y - 38, w, 58, bg, 14, 'fill-opacity=".88" stroke="#ffbe55" stroke-width="1.5" stroke-opacity=".55"') +
    FL_TXT(640, y, s, 24, fg) + `</g>`;
};

// Reusable Night Car backdrop (Chennai rain)
function flCarScene(t, u, o = {}) {
  const jTalk = o.jTalk ?? 0;
  const rLook = o.rLook || [4, 2];
  const jLook = o.jLook || [4, 2];
  const jBrow = o.jBrow ?? -1.0;
  const rBrow = o.rBrow ?? -.6;
  const jPhone = o.jPhone ?? false;
  const clock = o.clock || '10:48';
  return R(0, 0, 1280, 720, 'url(#fl_sky)')
    + bokeh([[130, 150, 48, .22], [280, 190, 34, .18], [440, 140, 62, .16], [680, 175, 38, .20], [920, 145, 56, .18], [1090, 185, 42, .22], [1180, 130, 28, .16]], '#ffbb52')
    + bokeh([[210, 240, 26, .16], [540, 225, 22, .14], [810, 235, 28, .15], [1010, 250, 24, .14]], '#d85f5f')
    + P('M0 320Q240 270 540 300T1280 280V440H0Z', '#091822')
    + R(0, 330, 1280, 120, '#0f212e')
    + P('M0 0H1280V108Q640 72 0 108Z', '#081119')
    + P('M0 0L84 0L132 456L0 456Z', '#0b1620')
    + P('M1280 0L1196 0L1148 456L1280 456Z', '#0b1620')
    + P('M628 70L652 70L648 128L632 128Z', '#0e1b26')
    + R(566, 118, 148, 38, '#0d1924', 10, 'stroke="#263f52" stroke-width="3"')
    + flRainMove(120, 88, 1040, 360, 36, u, .28)
    + L(`M240 516L${430 + 34 * Math.sin(u * 2.1)} 368`, '#09121a', 9)
    + L(`M700 516L${890 + 34 * Math.sin(u * 2.1)} 362`, '#09121a', 9)
    + R(180, 232, 310, 340, '#172936', 44) + R(228, 158, 214, 90, '#1e3342', 28)
    + R(740, 232, 310, 340, '#172936', 44) + R(788, 158, 214, 90, '#1e3342', 28)
    + C(180, 270, 320, 'url(#fl_warm)', 'style="mix-blend-mode:screen"')
    + (jPhone ? C(900, 320, 250, 'url(#fl_pg)', 'style="mix-blend-mode:screen"') : '')
    // RAM & JAANU raised cleanly so shirts, shoulders & saree read clearly ABOVE the dashboard
    + G(340, 276, .90, flRam(t, { look: rLook, lid: Math.max(.26, flBlink(u)), brow: rBrow, mouth: o.rMouth ?? -4, nod: o.rNod ?? 4, say: o.rTalk ?? 0 }))
    + L('M216 424L448 630', '#18242e', 20, 'opacity=".78"')
    + G(895, 272, .92, flipX(flJaanu(t, { look: jLook, lid: Math.max(.22, flBlink(u + 1.3)), brow: jBrow, mouth: o.jMouth ?? -4, say: jTalk, nod: o.jNod ?? 6, smile: o.jSmile })))
    + L('M1004 420L772 630', '#18242e', 20, 'opacity=".72"')
    // Steering wheel arms gripping wheel behind/along dashboard
    + flArm([212, 476], [248, 554], [308, 540], t.shirt[0], t.sskin, { ws: 64, wf: 38, cut: .64 })
    + flArm([468, 472], [446, 550], [404, 540], t.shirtS, t.sskinS, { ws: 60, wf: 36, cut: .64 })
    // Lower dashboard deck (below shirts!) + clock + steering wheel
    + P('M0 518Q640 494 1280 518V720H0Z', '#0d1822')
    + L('M0 524Q640 500 1280 524', '#243c4e', 4)
    + R(574, 544, 132, 52, '#070f17', 10, 'stroke="#264052" stroke-width="2"')
    + FL_TXT(640, 580, clock, 28, '#ffbc5e')
    + `<ellipse cx="355" cy="576" rx="116" ry="70" fill="none" stroke="#182530" stroke-width="20"/>`
    + L('M246 580H464M355 580V646', '#141f28', 15) + C(355, 580, 26, '#1b2a36')
    + (jPhone
      ? flArm([1032, 480], [1038, 396], [964, 316], t.trim, t.skin, { ws: 56, wf: 32, h: 22, cut: .48 })
        + G(948, 304, 1, R(-16, -40, 32, 74, '#121926', 8) + R(-11, -34, 22, 60, '#7ec0f5', 5), 16)
        + C(958, 320, 14, t.skin)
      : '')
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

// Reusable Restaurant booth (96)
function flCafeScene(t, u, o = {}) {
  return R(0, 0, 1280, 720, '#2e1f1c')
    + R(0, 0, 1280, 450, '#3b2824') + R(0, 450, 1280, 270, '#241715')
    + rep(8, i => L(`M${i * 180} 0V450`, '#4b332d', 3, 'opacity=".4"'))
    + R(370, 74, 540, 280, '#171110', 10)
    + R(386, 90, 508, 248, 'url(#fl_sky)', 4)
    + bokeh([[450, 180, 38, .28], [610, 160, 46, .22], [770, 195, 34, .25], [840, 145, 28, .20]], '#ffbb52')
    + flRainMove(390, 94, 500, 240, 22, u, .28)
    + L('M640 90V338', '#281b18', 12)
    + L('M280 0V92M960 0V92', '#1a1210', 5)
    + P('M232 134Q240 90 280 90T328 134Z', '#d8a04b') + C(280, 220, 250, 'url(#fl_warm)', 'style="mix-blend-mode:screen"')
    + P('M912 134Q920 90 960 90T1008 134Z', '#d8a04b') + C(960, 220, 260, 'url(#fl_warm)', 'style="mix-blend-mode:screen"')
    + R(20, 330, 440, 250, '#59382e', 18) + R(800, 330, 460, 250, '#59382e', 18)
    + (o.students === false ? '' :
      G(175, 332, .66, flStuGirl(t, { look: [8, 1], smile: 1, brow: .7, nod: -2, say: o.sTalk ?? 0 })) +
      G(360, 336, .68, flStuBoy(t, { look: [8, 1], smile: 1, brow: .6, nod: -1 })))
    + G(1065, 310, .70, flipX(flRam(t, { look: [8, 2], lid: Math.max(.26, flBlink(u + .7)), brow: o.rBrow ?? -.4, mouth: o.rMouth ?? 1, nod: 3, say: o.rTalk ?? 0 })))
    + G(858, 312, .76, flipX(flJaanu(t, { look: [7, 4], lid: Math.max(.28, flBlink(u + 2)), brow: o.jBrow ?? -.8, mouth: o.jMouth ?? 2, say: o.jTalk ?? 0, nod: o.jNod ?? 7, smile: o.jSmile })))
    + R(-10, 548, 1300, 190, '#4f2f23') + R(-10, 540, 1300, 18, '#784c3a')
    + P('M590 482H634L644 548H580Z', '#b9d9e8', 'opacity=".65"') + R(594, 462, 36, 22, '#d4ebf5', 4, 'opacity=".7"')
    + R(430, 502, 38, 48, '#dce6ec', 4) + R(430, 508, 38, 8, '#ffffff', 0, 'opacity=".5"')
    + R(750, 504, 44, 44, '#efe9df', 6) + L('M794 514Q812 522 794 534', '#efe9df', 6)
    + R(690, 508, 42, 40, '#efe9df', 6) + L('M732 518Q748 524 732 534', '#efe9df', 6)
    + L(`M772 496q${-7 * Math.sin(u * 1.5)} -16 0 -30M711 500q${7 * Math.cos(u * 1.3)} -14 0 -28`, '#f5ebe0', 3, 'opacity=".35"')
    + flArm([948, 444], [926, 530], [822, 544], t.trim, t.skin, { ws: 46, wf: 28, h: 19, cut: .48 })
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

// Reusable imagined Singapore home scene
function flSingaporeScene(t, u, o = {}) {
  return R(0, 0, 1280, 720, 'url(#fl_wall)')
    + R(0, 582, 1280, 138, t.floor) + R(0, 572, 1280, 10, '#323c5c')
    + R(780, 72, 410, 330, '#1b2338', 10) + R(796, 88, 378, 298, 'url(#fl_sky)', 4)
    + C(1090, 148, 26, t.moon, 'opacity=".85"')
    + rep(8, i => { const bx = 810 + i * 46, bh = [120, 175, 95, 210, 140, 185, 110, 160][i], by = 386 - bh;
      return R(bx, by, 38, bh, t.city) + rep(4, j => R(bx + 8 + (j % 2) * 14, by + 18 + Math.floor(j / 2) * 26, 7, 9, t.cityL, 1, `opacity="${(i + j) % 3 ? .7 : .15}"`)); })
    + P('M766 64H828Q812 240 832 426H766Z', '#4e5c82', 'opacity=".55"')
    + P('M1142 64H1204V426H1140Q1162 240 1142 64Z', '#4e5c82', 'opacity=".55"')
    + R(118, 128, 136, 162, '#465173', 6) + R(130, 140, 112, 138, '#2c354f', 3)
    + C(166, 196, 16, '#8fa3cc', 'opacity=".45"') + C(206, 204, 13, '#8fa3cc', 'opacity=".4"')
    + P('M146 254Q166 218 186 254Z', '#6d80a8', 'opacity=".45"') + P('M190 254Q206 226 222 254Z', '#6d80a8', 'opacity=".4"')
    + C(1010, 486, 290, 'url(#fl_glow)', 'style="mix-blend-mode:screen"')
    + R(86, 396, 680, 192, '#364060', 14) + R(64, 344, 34, 264, '#2b334f', 10) + R(100, 478, 660, 126, '#4b587d', 18)
    + R(124, 438, 166, 64, '#c9d4ea', 22)
    + G(216, 442, .68, flChildSleep(t))
    // Husband standing softly beside bed BEHIND the duvet lip, with continuous shoulder-to-hand arm
    + G(520, 268, .78, flipX(flHus(t, { look: o.look || [7, 6], lid: Math.max(.30, flBlink(u)), brow: o.brow ?? .2, mouth: 2, smile: o.smile ?? 1, nod: o.nod ?? 10 })))
    + flArm([418, 424], [386, 490], [298, 488 + 3 * Math.sin(u * 1.4)], t.shirtS, t.sskinS, { ws: 44, wf: 28, h: 19, cut: .44 })
    // Soft duvet covers child + lower edge of husband cleanly (no floating torso!)
    + P('M240 468Q420 434 756 472V600H202Q210 510 240 468Z', '#7d90b8')
    + P('M240 468Q420 440 756 476Q600 500 240 508Z', '#9badcf', 'opacity=".65"')
    + C(318, 452, 20, '#5d739e') + E(302, 448, 14, 18, '#788db5')
    + R(850, 486, 270, 152, '#343c58', 10) + R(842, 478, 286, 18, '#4a5578', 6)
    + R(874, 518, 222, 52, '#282f48', 6) + C(985, 544, 7, '#a6b6d8')
    + R(1038, 434, 12, 48, '#606d91', 4) + P('M1012 396H1076L1088 438H1000Z', '#ffdca0')
    // Smaller realistic phone resting on nightstand surface (NOT giant standing tablet)
    + G(924, 462, .72, flPhoneFlat(0, 0, 74, 108, o.clock || '11:42', '', false), -10)
    + R(20, 20, 1240, 680, 'none', 18, 'stroke="#9fb2d8" stroke-width="2.5" stroke-dasharray="10 10" stroke-opacity=".42"')
    + imaginedTag(42, 40);
}

// Reusable Past Lives NYC bar scene
function flBarScene(t, u, o = {}) {
  return R(0, 0, 1280, 720, 'url(#fl_wall)')
    + R(64, 74, 360, 290, '#1e1211', 8) + R(78, 88, 332, 262, 'url(#fl_sky)', 4)
    + bokeh([[130, 210, 28, .24], [250, 185, 36, .20], [340, 220, 24, .22]], '#ffd07b')
    + flRainMove(84, 92, 320, 250, 16, u, .24)
    + R(510, 96, 700, 250, '#1c100f', 8)
    + rep(3, r => R(528, 158 + r * 66, 664, 8, '#4f3028')
      + rep(11, b => R(542 + b * 58, 118 + r * 66 + (b % 2) * 8, 22, 40 - (b % 2) * 8, ['#704436', '#5a3e30', '#3c5148', '#6b3c44'][(r + b) % 4], 4, 'opacity=".85"')))
    + rep(3, i => { const px = 260 + i * 380; return L(`M${px} 0V112`, '#170d0c', 4) + E(px, 124, 14, 20, '#ffd07b') + C(px, 160, 220, 'url(#fl_glow)', 'style="mix-blend-mode:screen"'); })
    + R(0, 430, 1280, 290, '#1a0f0e')
    + G(248, 308, .76, flHae(t, { look: [8, 1], lid: Math.max(.18, flBlink(u + .4)), brow: .3, mouth: 2, say: o.hTalk ?? 0, nod: 4 }))
    + G(588, 300, .78, flipX(flNora(t, { look: [7, 2], lid: Math.max(.18, flBlink(u + 1.5)), brow: .3, mouth: 3, say: o.nTalk ?? 0, nod: 3 })))
    + G(1038, 312, .76, flipX(flArthur(t, { look: [7, 2], lid: Math.max(.30, flBlink(u + 2.4)), brow: o.aBrow ?? -.7, mouth: 0, nod: 6 })))
    + E(640, 636, 700, 140, '#452822') + E(640, 626, 690, 130, '#5d382e') + R(0, 636, 1280, 100, '#3b221d')
    + P('M360 510H400L392 558H368Z', '#d8e6f2', 'opacity=".55"') + R(366, 532, 28, 22, '#e0a44c', 2, 'opacity=".85"')
    + P('M618 476H658L638 524Z', '#e6eef5', 'opacity=".55"') + L('M638 524V566M620 566H656', '#d0dae6', 4)
    + P('M894 512H936L928 560H902Z', '#d8e6f2', 'opacity=".55"') + R(900, 536, 30, 20, '#c46d42', 2, 'opacity=".85"')
    + R(740, 522, 30, 34, '#ffd580', 6, 'opacity=".85"') + C(755, 520, 52 + 4 * Math.sin(u * 5), 'url(#fl_glow)', 'style="mix-blend-mode:screen"')
    + flArm([1120, 480], [1076, 562], [944, 540], '#3e635a', t.askin, { ws: 46, wf: 27, h: 19, cut: .56 })
    + flArm([500, 482], [476, 548], [442, 540], '#262832', t.skin, { ws: 42, wf: 25, h: 18, cut: .52 })
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

// Reusable Kerala daylight kitchen (Viewer Guide)
function flKitchenScene(t, u, o = {}) {
  return R(0, 0, 1280, 720, 'url(#fl_wall)')
    + R(0, 410, 1280, 190, '#e8e2d8') + rep(10, i => L(`M${i * 140} 410V600`, '#d6cec0', 2))
    + R(480, 82, 320, 248, t.frame, 8)
    + `<clipPath id="fl_kw"><rect x="496" y="98" width="288" height="216" rx="4"/></clipPath>`
    + `<g clip-path="url(#fl_kw)">` + R(496, 98, 288, 216, 'url(#fl_sky)', 4) + palm(590, 170, .7, t.palm) + C(720, 148, 28, t.moon) + `</g>`
    + L('M640 98V314', t.frame, 8)
    + (o.only === 'right' ? '' : G(340, 298, .92, flGuideWife(t, { look: [8, 2], smile: o.wSmile ?? 0, brow: o.wBrow ?? .3, mouth: o.wMouth ?? 1, say: o.wTalk ?? 0, nod: o.wNod ?? 2 })))
    + (o.only === 'left' ? '' : G(940, 298, .92, flipX(flGuideHus(t, { look: [8, 2], smile: o.hSmile ?? 0, brow: o.hBrow ?? .2, mouth: o.hMouth ?? 1, say: o.hTalk ?? 0, nod: o.hNod ?? 3 }))))
    + R(-10, 582, 1300, 150, '#a67554') + R(-10, 572, 1300, 16, '#c49472')
    + R(510, 528, 44, 44, '#fffaf0', 6) + R(726, 528, 44, 44, '#fffaf0', 6)
    + R(612, 556, 64, 14, '#222c3c', 4);
}

// Reusable School Classroom / Reunion Hall / College Lane / Wedding Room / Apartment / Ending
function flSchoolScene(t, u, emptySeat = false) {
  return R(0, 0, 1280, 720, '#2a3d42')
    + R(0, 520, 1280, 200, '#1e2c30')
    + R(240, 80, 800, 260, '#1c3b32', 8, 'stroke="#6f533e" stroke-width="14"')
    + rep(3, i => L(`M300 ${145 + i * 56}H${780 - i * 90}`, '#cbd9d1', 3, 'opacity=".25"'))
    // Wooden school benches
    + R(210, 470, 340, 24, '#7a543c', 4) + R(230, 494, 24, 140, '#5a3d2b') + R(506, 494, 24, 140, '#5a3d2b')
    + R(730, 470, 340, 24, '#7a543c', 4) + R(750, 494, 24, 140, '#5a3d2b') + R(1026, 494, 24, 140, '#5a3d2b')
    // Jaanu seated right-bench side
    + G(880, 326, .74, flipX(flJaanu(t, { look: [8, 2], lid: Math.max(.2, flBlink(u)), brow: emptySeat ? -1.1 : .5, mouth: emptySeat ? -4 : 3, smile: emptySeat ? 0 : 1, nod: emptySeat ? 8 : 2 })))
    // Ram seated left bench OR empty seat!
    + (emptySeat
      ? R(330, 444, 100, 26, '#e6e0d4', 4, 'opacity=".65"') + L('M342 456H418', '#9c8b78', 3, 'opacity=".5"')
      : G(390, 326, .74, flRam(t, { look: [8, 1], lid: Math.max(.2, flBlink(u + 1)), brow: .4, mouth: 3, smile: 1, nod: 2 })))
    + flLabel(40, 34, 'സ്കൂൾ കാലം', 180, '#16282e', '#eef5f7', '#6c9c99')
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

function flReunionHall(t, u, o = {}) {
  return R(0, 0, 1280, 720, '#222b38')
    + R(0, 520, 1280, 200, '#18202b')
    + rep(5, i => R(120 + i * 240, 90, 120, 240, '#172230', 6) + C(180 + i * 240, 180, 68, 'url(#fl_warm)', 'style="mix-blend-mode:screen"'))
    + R(250, 76, 780, 66, '#362c28', 8, 'stroke="#c99c58" stroke-width="2"')
    + FL_TXT(640, 118, o.banner || 'സ്കൂൾ റീയൂണിയൻ • 22 വർഷത്തിന് ശേഷം', 26, '#f6dfb0')
    // Soft background guests (distinct positions & clothes, never clones)
    + G(150, 380, .48, C(0, -10, 48, '#a06a4e') + P('M-80 200V70Q-60 20 0 20Q60 20 80 70V200Z', '#4d6580'))
    + G(1130, 385, .48, C(0, -10, 48, '#b57b5b') + P('M-80 200V70Q-60 20 0 20Q60 20 80 70V200Z', '#8a5060'))
    + G(430, 316, .84, flRam(t, { look: [8, 2], lid: Math.max(.2, flBlink(u)), brow: o.rBrow ?? .1, mouth: 2, smile: o.rSmile ?? 0, nod: 2, say: o.rTalk ?? 0 }))
    + G(850, 314, .84, flipX(flJaanu(t, { look: [8, 2], lid: Math.max(.22, flBlink(u + 1.2)), brow: o.jBrow ?? -.2, mouth: 2, smile: o.jSmile ?? 0, nod: 3, say: o.jTalk ?? 0 })))
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

function flCollegeLane(t, u, o = {}) {
  return R(0, 0, 1280, 720, 'url(#fl_sky)')
    + R(0, 460, 1280, 260, '#101c28')
    + P('M0 460H1280L1000 720H280Z', '#192a3b')
    // Evening streetlamps receding
    + rep(3, i => { const lx = 260 + i * 330, ly = 130 + i * 26;
      return R(lx, ly, 12, 360 - i * 20, '#0f1722') + C(lx + 6, ly, 20 - i * 3, '#ffd285') + C(lx + 6, ly + 10, 140 - i * 25, 'url(#fl_warm)', 'style="mix-blend-mode:screen"'); })
    // Woman walking right foreground looking nervously back over her shoulder
    + G(820, 312, .80, flipX(flJaanu(t, { look: [-7, 2], lid: .16, brow: -1.1, mouth: -5, nod: 4 })))
    // Distant figure STANDING solidly on the street with trousers, shoes & subtle shadow
    + E(340, 624, 58, 12, '#09111a', 'opacity=".6"')
    + R(304, 498, 32, 122, '#1e2736', 8) + R(344, 498, 32, 122, '#19212e', 8)
    + E(320, 620, 22, 9, '#11161f') + E(360, 620, 22, 9, '#11161f')
    + G(340, 320, .38, flRam(t, { look: [8, 0], lid: .25, brow: -.3, mouth: -2, nod: 2 }))
    + flLabel(40, 34, o.tag || 'കോളേജ് കാലം • അറിയാതെ പിന്നാലെ', 450, '#162436', '#e9eff7', '#8ca4c4')
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

function flHonestTalk(t, u, o = {}) {
  return R(0, 0, 1280, 720, '#3b2b27') + R(0, 480, 1280, 240, '#291e1b')
    + R(490, 82, 300, 260, '#1f1715', 8) + R(506, 98, 268, 228, 'url(#fl_sky)', 4)
    + C(640, 260, 340, 'url(#fl_glow)', 'style="mix-blend-mode:screen"')
    + L('M640 0V82', '#1b1311', 5) + P('M588 122Q600 82 640 82T692 122Z', '#ffd98a')
    + G(360, 300, .92, flNora(t, { look: [7, 2], lid: Math.max(.24, flBlink(u)), brow: o.nBrow ?? -.6, mouth: -2, say: o.nTalk ?? 0, nod: 5 }))
    + G(920, 302, .92, flipX(flArthur(t, { look: [7, 3], lid: Math.max(.28, flBlink(u + 1.5)), brow: o.aBrow ?? -.8, mouth: -3, say: o.aTalk ?? 0, nod: 6 })))
    + R(-10, 590, 1300, 150, '#54372d') + R(-10, 582, 1300, 16, '#7a5446')
    + R(590, 536, 42, 46, '#ece5dc', 6) + R(668, 538, 42, 44, '#ece5dc', 6)
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

function flStoopHug(t, u) {
  return R(0, 0, 1280, 720, 'url(#fl_sky)')
    + R(110, 40, 620, 680, '#2c2224') + R(180, 130, 180, 220, '#1a2436', 6) + R(430, 130, 180, 220, '#3b2b1e', 6)
    + R(442, 142, 156, 196, '#ffd380', 4, 'opacity=".35"')
    + C(380, 260, 330, 'url(#fl_glow)', 'style="mix-blend-mode:screen"')
    + R(0, 590, 1280, 130, '#1c202c')
    + R(1060, 120, 16, 520, '#141924') + C(1068, 120, 32, '#ffdf9e') + C(1068, 140, 210, 'url(#fl_glow)', 'style="mix-blend-mode:screen"')
    + G(520, 286, .94, flArthur(t, { look: [4, 5], lid: .75, brow: -.5, mouth: -1, nod: 10 }))
    + G(690, 326, .88, flipX(flNora(t, { look: [2, 6], lid: .88, brow: -.9, mouth: -3, nod: 16, cry: .4 })))
    + flArm([412, 444], [486, 540], [624, 494], '#3e635a', t.askin, { ws: 52, wf: 32, h: 22, cut: .46 })
    + R(0, 0, 1280, 720, 'url(#fl_vign)');
}

function flEndingWindow(t, u) {
  return R(0, 0, 1280, 720, 'url(#fl_sky)')
    + C(1040, 150, 36, t.moon, 'opacity=".80"')
    + rep(14, i => { const bx = i * 96, bh = [150, 210, 120, 180, 90, 130, 85, 110, 95, 70, 115, 80, 100, 135][i];
      return R(bx, 720 - bh, 82, bh, '#1b243d', 0, 'opacity="' + (i < 7 ? .95 : .55) + '"')
        + rep(3, j => R(bx + 14 + (j % 2) * 24, 740 - bh + j * 24, 8, 10, t.cityL, 1, `opacity="${(i + j) % 3 ? .35 : .1}"`)); })
    + R(0, 0, 610, 720, 'url(#fl_wall)') + R(594, 0, 22, 720, '#394568')
    + R(74, 90, 462, 380, '#172038', 10) + R(90, 106, 430, 348, 'url(#fl_sky)', 4)
    + P('M64 80H148Q126 280 156 490H64Z', '#4b597d', 'opacity=".58"')
    + C(160, 520, 250, 'url(#fl_glow)', 'style="mix-blend-mode:screen"')
    + R(0, 596, 310, 124, '#4d5c82', 20) + R(0, 564, 132, 56, '#c5d1e8', 18)
    + G(348, 300, .84, flHus(t, { look: [7, 0], lid: Math.max(.26, flBlink(u)), brow: -.1, mouth: 1, nod: 3 }))
    + flArm([248, 448], [282, 548], [386, 526], t.shirt[0], t.sskin, { ws: 48, wf: 28, h: 20, cut: .48 })
    + G(406, 514, .62, flPhoneFlat(0, 0, 58, 92, '11:42', '', false))
    + imaginedTag(38, 32)
    + R(0, 0, 1280, 720, 'url(#fl_vign)', 0, 'opacity=".5"');
}

function flDialCard(u, digits, title) {
  return R(0, 0, 1280, 720, '#142430')
    + C(640, 340, 360, 'url(#fl_glow)', 'style="mix-blend-mode:screen"')
    + R(470, 120, 340, 480, '#0f1924', 32, 'stroke="#5a809c" stroke-width="5"')
    + R(492, 156, 296, 408, '#1a3040', 18)
    + FL_TXT(640, 240, title, 34, '#ffdc96')
    + FL_TXT(640, 340, digits, 78, '#ffffff')
    + C(640, 466, 46, '#2f9e6b')
    + FL_TXT(640, 478, '24×7', 22, '#ffffff')
    + flKeyWord(u, .2, 'സ്വന്തം സുരക്ഷയാണ് ആദ്യം', 654, 480, '#fff7e6', '#10212e');
}

// ---------- Shot dictionary ----------
const SFL = {
  hookLie: (u, d, v) => flCarScene(FL_CN, u, { jPhone: true, jTalk: flTalk(u, ['h_01'], v), jBrow: -1.0 }) + flQuote(u, v('h_01'), 896, 606, '“ഞാൻ എന്റെ റൂമിലുണ്ട്.”', 430),
  hookReveal: (u, d, v) => flCarScene(FL_CN, u, { jPhone: true, jBrow: -1.1, rBrow: -.8, rLook: [6, 2] }) + flKeyWord(u, .25, 'പക്ഷേ അവൾ ഇരുന്നത് റാമിന്റെ കാറിലാണ്', 636, 650),
  hookViewers: (u, d, v) => flCarScene(FL_CN, u, { jPhone: true, jBrow: -.7, rBrow: -.4 }) + flKeyWord(u, .3, '96-ൽ നമ്മൾ ശ്രദ്ധിക്കാതെ പോയ ഒരു കള്ളം', 636, 780),
  hookHus: (u, d, v) => flSingaporeScene(FL_SG, u, { smile: 1, nod: 9 }),
  hookQ: (u, d, v) => flCarScene(FL_CN, u, { jPhone: false, jBrow: -.9, rBrow: -.6 }) + flKeyWord(u, .2, 'ശാരീരിക ബന്ധമില്ല — പിന്നെ എവിടെയാണ് തെറ്റ്?', 636, 740),

  schoolLove: (u, d, v) => flSchoolScene(FL_CN, u, false),
  schoolEmpty: (u, d, v) => flSchoolScene(FL_CN, u, true),
  weddingFix: (u, d, v) => R(0, 0, 1280, 720, '#3a2424') + R(0, 540, 1280, 180, '#291818')
    + C(640, 220, 320, 'url(#fl_warm)', 'style="mix-blend-mode:screen"')
    + G(640, 310, .92, flJaanu(FL_CN, { look: [4, 6], lid: .34, brow: -1.1, mouth: -5, nod: 10 }))
    + flLabel(40, 34, 'വർഷങ്ങൾ കഴിഞ്ഞ്', 220, '#281718', '#f7ebe2', '#c48f78') + R(0, 0, 1280, 720, 'url(#fl_vign)'),
  reunionMeet: (u, d, v) => flReunionHall(FL_CN, u, { rSmile: 1, jSmile: 1 }),
  reunionNight: (u, d, v) => flCarScene(FL_CN, u, { jPhone: false, jBrow: -.2, rBrow: -.2, jSmile: 0 }),
  whichMoment: (u, d, v) => flCarScene(FL_CN, u, { jPhone: false, jBrow: -.5, rBrow: -.4 }) + flKeyWord(u, .2, 'ഏത് നിമിഷത്തിലാണ് ഇത് തെറ്റായി മാറിയത്?', 636, 680),

  notWrongOpen: (u, d, v) => flReunionHall(FL_CN, u, { banner: 'ആദ്യം: തെറ്റല്ലാത്ത കാര്യങ്ങൾ', rSmile: 1, jSmile: 1 }),
  notWrongMem: (u, d, v) => flCafeScene(FL_CN, u, { students: false, rBrow: -.2, jBrow: -.3, jSmile: 1 }) + flKeyWord(u, .2, 'പഴയ ഓർമ്മ വരുന്നത് തെറ്റല്ല', 636, 480),
  koreaStudy: (u, d, v) => R(0, 0, 1280, 720, '#ebe5dc') + R(0, 560, 1280, 160, '#b58d70')
    + R(480, 70, 320, 220, '#8ca8c4', 8) + flLabel(40, 34, 'കൊറിയ • പഠനം', 210, '#27384a', '#f2f6fa', '#7b99bd')
    + G(640, 292, .86, flGuideWife(FL_DAY, { look: [4, 7], brow: .1, mouth: 1, nod: 8 }))
    + R(470, 558, 340, 100, '#fffdf7', 8) + L('M500 594H780M500 624H720', '#9ab0c9', 4)
    + flKeyWord(u, .2, 'ഇപ്പോഴത്തെ ബന്ധത്തിലെ സന്തോഷം കുറഞ്ഞില്ല', 648, 690, '#fff8eb', '#26384a'),
  notCheating: (u, d, v) => flCafeScene(FL_CN, u, { students: false, jBrow: -.3, rBrow: -.1 }) + flKeyWord(u, .2, 'ഓർത്തുപോയതുകൊണ്ട് മാത്രം ചതിയാവുന്നില്ല', 636, 680),
  honestClosure: (u, d, v) => flCafeScene(FL_CN, u, { students: false, jBrow: -.4, rBrow: -.3, rTalk: flTalk(u, ['b_07'], v), jNod: 6 }) + flLabel(40, 34, '20 വർഷങ്ങൾക്ക് ശേഷം തുറന്ന സംസാരം', 450, '#231715', '#f5ebd8', '#c99c58'),

  wrongStart: (u, d, v) => flCarScene(FL_CN, u, { jPhone: true, jBrow: -.9 }) + flLabel(40, 34, '1. ആ ഫോൺ കോൾ', 210, '#101f2d', '#ffdc96', '#ffbe55'),
  friendCall: (u, d, v) => flCarScene(FL_CN, u, { jPhone: true, jBrow: -.8 }) + flQuote(u, v('c_03'), 360, 606, '“എടീ, നീ എവിടെയാ?”', 360, '#dcebfa', '#102438'),
  jaanuLie: (u, d, v) => flCarScene(FL_CN, u, { jPhone: true, jTalk: flTalk(u, ['c_04a', 'c_04b'], v), jBrow: -1.3 }) + flQuote(u, v('c_04a'), 896, 606, '“ഞാൻ... ഞാൻ റൂമിലുണ്ട്.”', 448),
  ramLie: (u, d, v) => flCarScene(FL_CN, u, { jPhone: true, rTalk: flTalk(u, ['c_05'], v), rBrow: -1.0, jLook: [2, 5] }) + flKeyWord(u, .2, 'റാമിനും ഇതേ കള്ളം പറയേണ്ടി വന്നു', 636, 600),
  whyHide: (u, d, v) => flCarScene(FL_CN, u, { jPhone: false, jBrow: -1.0, rBrow: -.9 }) + flKeyWord(u, .2, 'തെറ്റില്ലെങ്കിൽ എന്തിന് മറച്ചുവെക്കണം?', 636, 620),
  openFilm: (u, d, v) => flSingaporeScene(FL_SG, u, { smile: 0, brow: -.3, nod: 6 }) + flKeyWord(u, .2, 'ഭർത്താവിനോട് പറഞ്ഞോ? സിനിമ കാണിക്കുന്നില്ല', 642, 700, '#f2f6ff', '#1b243d'),
  newlywedStudy: (u, d, v) => R(0, 0, 1280, 720, '#2a3342') + R(0, 560, 1280, 160, '#1e2430')
    + R(628, 120, 24, 440, '#161b24')
    + G(340, 310, .86, flGuideHus(FL_DAY, { look: [6, 3], brow: -.8, mouth: -4, nod: 5 }))
    + G(940, 310, .86, flipX(flGuideWife(FL_DAY, { look: [6, 4], brow: -.8, mouth: -4, nod: 6 })))
    + flLabel(40, 34, 'പുതുതായി കല്യാണം കഴിഞ്ഞ ദമ്പതികൾ • പഠനം', 560, '#192230', '#edf2fa', '#7f99bd')
    + flKeyWord(u, .2, 'മറച്ചുവെക്കുമ്പോൾ “എന്നെ പുറത്തുനിർത്തി” എന്ന് തോന്നും', 642, 1020, '#fff7e8', '#151f2d'),

  restScene: (u, d, v) => flCafeScene(FL_CN, u, { sTalk: flTalk(u, ['d_02'], v) }) + flLabel(40, 34, '2. റെസ്റ്റോറന്റിലെ സീൻ', 310, '#261715', '#ffdc96', '#d8a04b'),
  restLie: (u, d, v) => flCafeScene(FL_CN, u, { jTalk: flTalk(u, ['d_03a', 'd_03b'], v), jBrow: -.9, jSmile: 0 }),
  restNowToo: (u, d, v) => flCafeScene(FL_CN, u, { jTalk: flTalk(u, ['d_04a', 'd_04b'], v), jBrow: -1.1, jNod: 9 }) + flQuote(u, v('d_04b'), 860, 608, '“ഇപ്പോഴും അങ്ങനെത്തന്നെ.”', 440),
  restMissing: (u, d, v) => flCafeScene(FL_CN, u, { students: false, jBrow: -1.0, rBrow: -.5 }) + flKeyWord(u, .2, 'ആ കഥയിൽ അവളുടെ ഭർത്താവ് ഇല്ല', 636, 560),

  husPraise: (u, d, v) => flCafeScene(FL_CN, u, { students: false, jTalk: flTalk(u, ['e_03a', 'e_03b'], v), jBrow: .2, jSmile: 1 }) + flQuote(u, v('e_03a'), 860, 608, '“അദ്ദേഹം ഒരുപാട് നല്ല മനുഷ്യനാണ്.”', 520),
  sgHome: (u, d, v) => flSingaporeScene(FL_SG, u, { smile: 1, nod: 10 }),
  sgUnseen: (u, d, v) => flSingaporeScene(FL_SG, u, { smile: 0, brow: -.3, nod: 8 }) + flKeyWord(u, .2, 'കാണാത്തതുകൊണ്ട് നമ്മൾ ആ വേദന അറിയുന്നില്ല', 642, 710, '#eef3ff', '#1b243d'),
  usSurvey: (u, d, v) => flKitchenScene(FL_DAY, u, { wBrow: -.6, hBrow: -.7 }) + flLabel(40, 34, 'അമേരിക്ക • സർവേ (അഭിപ്രായം)', 330, '#223344', '#f2f6fa', '#7b99bd')
    + flKeyWord(u, .2, 'ശരീരം മാത്രമല്ല, രഹസ്യം കൊണ്ടും വേദനിപ്പിക്കാം', 638, 720, '#fff7e6', '#1c2b3a'),

  ramFollow: (u, d, v) => flCollegeLane(FL_CN, u, {}),
  ramFear: (u, d, v) => flCollegeLane(FL_CN, u, { tag: 'സിനിമയിൽ ഭംഗി • ജീവിതത്തിൽ പേടി' }) + flKeyWord(u, .2, 'അറിയാതെ പിന്നാലെ നടന്നാൽ പേടിയാണ് തോന്നുക', 638, 820),

  plIntro: (u, d, v) => flBarScene(FL_NY, u, {}) + flLabel(40, 34, 'Past Lives • ന്യൂയോർക്ക്', 320, '#231514', '#ffe2ab', '#c99c58'),
  plTalk: (u, d, v) => flHonestTalk(FL_NY, u, { nTalk: flTalk(u, ['p_04', 'p_05a', 'p_05b', 'p_06b'], v), aTalk: flTalk(u, ['p_06a'], v) }),
  plVillain: (u, d, v) => flHonestTalk(FL_NY, u, { aTalk: flTalk(u, ['p_08'], v), aBrow: -1.1 }) + flQuote(u, v('p_08'), 880, 608, '“ഈ കഥയിലെ വില്ലൻ ഞാനാണല്ലോ.”', 520, '#ffe8c2', '#261816'),
  plBar: (u, d, v) => flBarScene(FL_NY, u, { hTalk: flTalk(u, ['p_09a', 'p_09b'], v), nTalk: flTalk(u, ['p_09b'], v) }),
  plHeKnows: (u, d, v) => flBarScene(FL_NY, u, { aBrow: -.5 }) + flKeyWord(u, .2, 'ആർതറിന് എല്ലാം അറിയാം — നോറ ഒളിച്ചുവെച്ചില്ല', 638, 720, '#ffe8c2', '#241413'),
  plHug: (u, d, v) => flStoopHug(FL_NY, u),
  plCompare: (u, d, v) => flSingaporeScene(FL_SG, u, { smile: 0, brow: -.4, nod: 6 }) + flKeyWord(u, .2, 'ജാനുവിന് വീട്ടിൽ ചെന്ന് ഇങ്ങനെ കരയാൻ പറ്റുമോ?', 638, 920, '#f2f6ff', '#1b243d'),

  verdict: (u, d, v) => flHonestTalk(FL_NY, u, { nBrow: -.2, aBrow: -.2 }) + flLabel(40, 34, 'ഞങ്ങളുടെ അഭിപ്രായം (പഠന വിധിയല്ല)', 450, '#222b38', '#ffe4b0', '#ffbe55')
    + flKeyWord(u, .2, 'കണ്ടത് തെറ്റല്ല — മറച്ചുവെച്ചെങ്കിൽ അവിടെയാണ് തെറ്റ്', 638, 940),
  genderEqual: (u, d, v) => flKitchenScene(FL_DAY, u, { wBrow: -.6, hBrow: -.6 }) + flKeyWord(u, .2, 'ഭർത്താവ് മറച്ചുവെച്ചാലും തെറ്റ് തെറ്റുതന്നെ', 638, 690, '#fff8eb', '#233242'),
  truthLimit: (u, d, v) => flBarScene(FL_NY, u, { aBrow: -.9 }) + flKeyWord(u, .2, 'സത്യം പറഞ്ഞതുകൊണ്ട് മാത്രം എല്ലാം ശരിയാവില്ല', 638, 730, '#ffe8c2', '#241413'),

  guideOpen: (u, d, v) => flKitchenScene(FL_DAY, u, { wSmile: 1, hSmile: 1 }),
  guide1: (u, d, v) => flKitchenScene(FL_DAY, u, { wTalk: flTalk(u, ['g_03a', 'g_03b'], v), wSmile: 0, hBrow: -.2 }) + flStepTag(1, 'പോവുന്നതിന് മുമ്പ് പറയുക', 450),
  guide2: (u, d, v) => flKitchenScene(FL_DAY, u, { wBrow: -.2, hBrow: -.2 }) + flStepTag(2, 'പങ്കാളി അടുത്തിരുന്നാൽ ഇത് പറയുമോ?', 590) + flKeyWord(u, .25, 'ഇല്ലെങ്കിൽ ഫോൺ മാറ്റിവെച്ച് ഇറങ്ങുക', 642, 680, '#fff7e6', '#243a40'),
  guide3: (u, d, v) => flKitchenScene(FL_DAY, u, { hTalk: flTalk(u, ['g_08a', 'g_08b'], v), hBrow: -.5, wBrow: -.2 }) + flStepTag(3, 'കേൾക്കുമ്പോൾ പൊട്ടിത്തെറിക്കരുത്', 550) + flQuote(u, v('g_08a'), 640, 606, '“വിഷമം തോന്നി, പക്ഷേ പറഞ്ഞത് നന്നായി.”', 760, '#f5faf5', '#213638'),
  guide4: (u, d, v) => flKitchenScene(FL_DAY, u, { hTalk: flTalk(u, ['g_11a', 'g_11b'], v), hBrow: -.7, wBrow: -.5 }) + flStepTag(4, 'രഹസ്യം നിർത്തി സത്യം പറയുക', 480),
  guideSafety: (u, d, v) => flDialCard(u, '181', 'മിത്ര ഹെൽപ്‌ലൈൻ (കേരളം)'),

  end96: (u, d, v) => flCarScene(FL_CN, u, { jPhone: false, jBrow: -.3, rBrow: -.2 }),
  endLast: (u, d, v) => flEndingWindow(FL_SG, u),
};

// Every single section and turning cue mapped dynamically to its narration line ID.
const SH_FL = [
  ['h_02', 'hookReveal', FL_CN, .2, 0],
  ['h_03', 'hookViewers', FL_CN, .2, 0],
  ['h_04', 'hookHus', FL_SG, .3, .4],
  ['h_06', 'hookQ', FL_CN, .25, .3],

  ['a_01', 'schoolLove', FL_CN, .5, .5],
  ['a_02', 'schoolEmpty', FL_CN, .2, .3],
  ['a_03a', 'weddingFix', FL_CN, .3, .4],
  ['a_04', 'reunionMeet', FL_CN, .4, .5],
  ['a_05', 'reunionNight', FL_CN, .3, .4],
  ['a_07', 'whichMoment', FL_CN, .2, 0],

  ['b_01', 'notWrongOpen', FL_CN, .4, .4],
  ['b_03', 'notWrongMem', FL_CN, .3, .3],
  ['b_05a', 'koreaStudy', FL_DAY, .3, .4],
  ['b_06', 'notCheating', FL_CN, .3, .3],
  ['b_07', 'honestClosure', FL_CN, .3, .3],

  ['c_01', 'wrongStart', FL_CN, .4, .4],
  ['c_03', 'friendCall', FL_CN, .2, 0],
  ['c_04a', 'jaanuLie', FL_CN, .15, 0],
  ['c_05', 'ramLie', FL_CN, .2, 0],
  ['c_06', 'whyHide', FL_CN, .2, 0],
  ['c_07', 'openFilm', FL_SG, .3, .4],
  ['c_09a', 'newlywedStudy', FL_DAY, .3, .4],

  ['d_01', 'restScene', FL_CN, .4, .4],
  ['d_03a', 'restLie', FL_CN, .2, 0],
  ['d_04a', 'restNowToo', FL_CN, .2, 0],
  ['d_05', 'restMissing', FL_CN, .2, 0],

  ['e_01', 'husPraise', FL_CN, .4, .4],
  ['e_04', 'sgHome', FL_SG, .4, .5],
  ['e_05', 'sgUnseen', FL_SG, .2, 0],
  ['e_06', 'usSurvey', FL_DAY, .3, .4],

  ['f_01', 'ramFollow', FL_CN, .4, .4],
  ['f_03a', 'ramFear', FL_CN, .2, 0],

  ['p_01', 'plIntro', FL_NY, .5, .5],
  ['p_04', 'plTalk', FL_NY, .3, .4],
  ['p_08', 'plVillain', FL_NY, .2, 0],
  ['p_09a', 'plBar', FL_NY, .3, .4],
  ['p_11a', 'plHeKnows', FL_NY, .2, 0],
  ['p_12a', 'plHug', FL_NY, .4, .5],
  ['p_13', 'plCompare', FL_SG, .4, .5],

  ['q_01', 'verdict', FL_NY, .4, .4],
  ['q_04a', 'genderEqual', FL_DAY, .3, .4],
  ['q_05', 'truthLimit', FL_NY, .3, .4],

  ['g_01a', 'guideOpen', FL_DAY, .4, .5],
  ['g_02a', 'guide1', FL_DAY, .25, 0],
  ['g_05a', 'guide2', FL_DAY, .25, 0],
  ['g_07a', 'guide3', FL_DAY, .25, 0],
  ['g_10a', 'guide4', FL_DAY, .25, 0],
  ['g_13a', 'guideSafety', FL_SG, .3, .4],

  ['z_01', 'end96', FL_CN, .4, .5],
  ['z_02', 'endLast', FL_SG, .4, .5],
];

let PLAN_FL;
const planK = q => PLAN_FL || (PLAN_FL = [
  { a: 0, t: FL_CN, dis: 0, f: SFL.hookLie, id: 'h_01' },
  ...SH_FL.map(([id, fn, t = FL_CN, lead = .3, dis = 0]) => ({ a: q[id][0] - lead, t, dis, f: SFL[fn], id }))
].map((s, i, all) => ({ ...s, b: all[i + 1]?.a ?? (q.z_03[1] + HOLD_FL) })));

function frameK(T, q) {
  const all = planK(q);
  const i = Math.max(0, all.findLastIndex(s => s.a <= T));
  const s = all[i];
  const at = (x, TT) => x.f(TT - x.a, x.b - x.a, id => q[id] ? [q[id][0] - x.a, q[id][1] - x.a] : null);
  const now = flDefs(s.t) + at(s, T);
  const p = s.dis && i > 0 ? (T - s.a) / s.dis : 1;
  return p >= 1 ? now : `${flDefs(all[i - 1].t)}<g opacity="1">${at(all[i - 1], T)}</g><g opacity="${flSm(flCl(p))}">${now}</g>`;
}
