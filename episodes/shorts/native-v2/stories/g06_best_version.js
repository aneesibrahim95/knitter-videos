// General 06 short: each of them hides the hard part, so each sees only the best version of the other.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, front, clock, palm, stars, moon, windowBox, phone, bulb, low, cam, width } = K;
  const sajna = { skin: '#f7a673', sh: '#c9614f', hair: '#2a1b33', hi: '#4a2f55', blush: '#f0705c', cut: 'thattam', scarf: ['#f2b24c', '#c97d2e'], wear: 'kurta', top: ['#2f9e8f', '#17605f'], shade: '#1c6f6b', trim: '#ffe0a0', legs: '#1b5d5b', leg2: '#ffe0a0', sleeve: 'long', lips: '#a3294b' };
  const faisal = { skin: '#d98a5b', sh: '#a4553f', hair: '#1d1a2c', hi: '#3c3757', blush: '#cf6450', cut: 'short', beard: 'stubble', wear: 'tee', top: ['#e8edf5', '#a9b9d6'], shade: '#8397bd', trim: '#5f78a8', legs: '#33456f', leg2: '#4c619a' };
  const warm = '#ffca78';

  // Sajna's verandah: tall pillar, tiled eave, the well and the coconut palms
  const home = (t, who, extra = '') => r(0, 0, 1080, 1920, grad('#1c2350', '#7a4a6e')) + stars(0, 180, 1080, 480, 34, '#ffe9bd', t) + moon(820, 420, 58, '#fff1c9') +
    p('0 900Q300 780 620 880T1080 830V1300H0Z', '#2b2a56') + palm(170, 520, 1.45, '#1a1c41', 3 * Math.sin(t * .8)) + palm(985, 640, 1.05, '#1f2149', 3 * Math.sin(t * .8 + 1)) +
    p('0 0H1080V160L0 236Z', '#5a2d35') + rep(15, i => p(`${i * 76 - 10} ${232 - i * 5}q34 40 68 -4V${150 - i * 5}h-68Z`, i % 2 ? '#a24b3c' : '#b85a45')) +
    r(930, 210, 74, 1180, grad('#f2d2a4', '#b98362', 1)) + r(914, 1350, 106, 60, '#8c5a48') +
    r(0, 1300, 1080, 620, grad('#a4543f', '#5a2f3a')) + r(0, 1300, 1080, 16, '#d98a5b') + rep(4, i => p(`0 ${1430 + i * 130}H1080`, '#8a4438', 4)) + rep(5, i => p(`${i * 270} 1316L${i * 330 - 120} 1920`, '#8a4438', 4)) +
    bulb(330, 190, 120, warm, .55) + who + extra;

  // Six-man room in Dubai: three-tier bunks fill the height of the frame
  const bunks = (t, who, extra = '') => r(0, 0, 1080, 1920, grad('#16294f', '#24476e')) + windowBox(640, 250, 300, 470,
      r(640, 250, 300, 470, grad('#101b45', '#46639b')) + stars(640, 250, 300, 160, 9, '#cfe6ff', t) + rep(6, i => r(636 + i * 54, [470, 400, 520, 330, 450, 500][i], 50, 400, i % 2 ? '#1a2c5c' : '#223a70') + rep(10, j => K.rnd(i * 9 + j) > .42 ? r(646 + i * 54 + (j % 2) * 18, [470, 400, 520, 330, 450, 500][i] + 18 + Math.floor(j / 2) * 40, 10, 15, '#ffd98f') : '')) + p('806 330V262', '#223a70', 6), '#0d1a38', 1) +
    r(690, 800, 210, 74, '#dfe9f5', 14) + r(706, 846, 178, 10, '#93a9c9', 5) + o(874, 824, 5, '#54edcf') +
    rep(3, i => { const y = 330 + i * 430; return r(-20, y, 590, 34, '#0d1a38') + r(-20, y - 44, 580, 48, i === 1 ? '#3c5f8d' : '#355681', 20) + (i < 2 ? p(`40 ${y - 44}Q70 ${y - 130} 190 ${y - 116}T430 ${y - 88}Q520 ${y - 80} 540 ${y - 44}Z`, i ? '#6c86ab' : '#55759f') + o(80, y - 84, 33, '#14203f') : ''); }) +
    r(560, 200, 30, 1200, '#0d1a38') + rep(6, i => r(588, 420 + i * 150, 76, 14, '#0d1a38')) + r(660, 260, 0, 0, '') +
    r(0, 1390, 1080, 530, grad('#2b4a72', '#182c4e')) + r(700, 1330, 230, 170, '#7c4b5a', 20) + r(770, 1304, 90, 34, '#5a3445', 12) + r(700, 1398, 230, 12, '#a86a6f') +
    who + extra;

  const bill = a => op(a, rot(-8, 0, 0, r(-58, -96, 116, 150, '#fffdf2', 6) + r(-42, -78, 60, 10, '#d45357', 4) + rep(4, i => r(-42, -54 + i * 20, 84 - i * 9, 7, '#a9a3c4', 3)) + text(20, 42, '₹', 34, '#d45357')));

  // The phone fills the frame: this is what a vertical video call really looks like
  function call(t, who, m, small, sm, o2 = {}) {
    const isS = who === sajna;
    return r(0, 0, 1080, 1920, isS ? grad('#6d3b46', '#d0885d') : grad('#274a7a', '#6d93bd')) + (isS ? glow(260, 420, 620, '#ffe0a0', .5) + stars(500, 150, 560, 300, 14, '#fff1c9', t) : r(620, 180, 330, 520, '#1c3560', 16) + rep(5, i => r(650 + i * 58, 330 + (i * 97) % 160, 46, 360, '#31558c')) + glow(300, 400, 560, '#cfe6ff', .4)) +
      p('150 1920Q150 1330 430 1270H650Q930 1330 930 1920Z', grad(...who.top)) + (isS ? p('60 1920Q210 1470 540 1450Q870 1470 1020 1920Z', who.scarf[1]) : p('430 1270Q540 1400 650 1270', who.trim, 22)) +
      at(540, 880 + 5 * Math.sin(t * 2.2), 2.9, rot(3 * Math.sin(t * 1.6), 0, 100, front(t, who, m, { lip: o2.lip, lookY: .2 }))) +
      g('translate(715 270)', r(-8, -8, 206, 296, '#ffffff', 34) + clip('<rect width="190" height="280" rx="28"/>', r(0, 0, 190, 280, isS ? grad('#274a7a', '#6d93bd') : grad('#6d3b46', '#d0885d')) + r(20, 218, 150, 90, small.top[0], 40) + at(95, 138, .74, front(t + 1, small, sm, {})))) +
      '';
  }
  const callBar = a => op(a, r(330, 1560, 420, 130, '#120b30', 65) + o(425, 1625, 44, '#4a4270') + o(655, 1625, 44, '#ff4d5e') + p('634 1632q21 -18 42 0', '#fff', 11) + p('412 1610h26v30h-26z', '#fff', 5));

  K.mount(DATA, (t, c, lip) => {
    const a = c.s_07.start;
    // 1. She hides the bill before he can see it
    if (t < c.s_08.start - .15) {
      const hide = S(t, a + .5, a + 1.3), drop = S(t, a + 3.2, a + 4), smile = hide > .6 && drop < .4;
      return cam(1.12, 500, 880, home(t, person(t, { look: sajna, x: 440, y: 800, k: 1.75, legs: 'sit', mood: smile ? 'happy' : 'worry', gaze: smile ? -.1 : mix(.75, .85, drop) * (drop > .3 ? 1 : 1 - hide),
        far: { x: 176, y: mix(150, 262, drop), pose: 'rest' }, farFront: 1, heldFar: at(4, -28, 1, phone(1.12, '#d7ecff')),
        near: { x: mix(66, -150, hide), y: mix(236, 330, hide), pose: 'rest' }, heldNear: bill(1) }))) + chip(255, 330, 'നാട്', { size: 44, bar: warm }) + low(.36, '#2a1024');
    }
    // 2. He does the same, for the same reason
    if (t < c.o_05.start - .15) {
      const b = c.s_08.start, drop = 1 - S(t, b + 1.5, b + 2.2) + S(t, b + 3.6, b + 4.4), up = 1 - Math.min(1, drop);
      return cam(1.08, 500, 900, bunks(t, person(t, { look: faisal, x: 420, y: 872, k: 1.62, legs: 'sit', mood: up > .5 ? 'happy' : 'tired', gaze: mix(.85, -.05, up), lean: mix(5, 0, up),
        far: { x: 170, y: mix(272, 152, up), pose: 'rest' }, farFront: 1, heldFar: at(4, -28, 1, phone(1.12, '#ffe7bd')), near: { x: 36, y: 326, pose: 'rest' } }))) + chip(255, 330, 'ദുബായ്', { size: 44, bar: '#8fd0ff' }) + low(.36, '#0a1530');
    }
    // 3. Money goes through. The other message gets deleted.
    if (t < c.s_09.start - .15) {
      const b = c.o_05.start, full = 'ഇന്ന് വല്ലാതെ ഒറ്റയ്ക്കായ|പോലെ തോന്നി', sent = S(t, b + 1.4, b + 1.8);
      const segs = [...new Intl.Segmenter('ml', { granularity: 'grapheme' }).segment(full)].map(x => x.segment);
      const typed = S(t, b + 2.2, b + 3.3), gone = S(t, b + 3.7, b + 4.6), count = Math.round(segs.length * K.clamp((t - b - 2.2) / 1.1) * (1 - K.clamp((t - b - 3.6) / .8)));
      const lines = segs.slice(0, count).join('').split('|'), caret = Math.floor(t * 2.5) % 2;
      const thumb = Math.abs(Math.sin(t * 9)) * (typed > 0 && gone < 1 ? 1 : 0);
      return r(0, 0, 1080, 1920, grad('#16294f', '#24476e')) + glow(500, 700, 900, '#8fc2ff', .25) +
        r(96, 190, 810, 1500, '#0a1228', 84) + r(120, 214, 762, 1452, grad('#e9eefb', '#d5def2'), 64) + r(120, 214, 762, 150, '#2f9e8f', 64) + r(120, 300, 762, 70, '#2f9e8f') +
        o(220, 296, 46, '#f7d9a8') + clip('<circle cx="220" cy="296" r="46"/>', at(220, 296, .36, front(t, sajna, 'happy'))) + text(292, 312, 'സജ്ന', 46, '#ffffff', { anchor: 'start' }) +
        op(sent, at(600, 510 + 30 * (1 - sent), 1, r(-240, -110, 480, 220, '#bdf0cf', 36) + o(-160, 0, 48, '#1f9d62') + p('-182 2l16 18l30 -36', '#ffffff', 11) + text(-86, -2, '₹25,000', 60, INK, { anchor: 'start' }) + text(-86, 58, 'അയച്ചു', 38, '#1f6e4a', { anchor: 'start' }))) +
        r(156, 700, 690, 210, '#ffffff', 46) + lines.map((l, i) => text(200, 784 + i * 74, l + (caret && i === lines.length - 1 ? '|' : ''), 46, '#3a4368', { anchor: 'start', w: 700 })).join('') +
        rep(3, i => rep(8 - i, j => r(166 + i * 40 + j * 84, 950 + i * 72, 72, 58, '#ffffff', 12))) +
        r(760, 1094, 90, 58, gone > 0 && gone < 1 ? '#ff8b8b' : '#c4cfe8', 12) + p('786 1123l16 -14h30v28h-30Z', '#3a4368', 5) +
        at(960 - 20 * thumb, 1390 - 36 * thumb, 1.5, rot(-128, 0, 0, r(-40, -44, 250, 88, faisal.skin, 44) + r(160, -26, 44, 50, '#f0b083', 20))) + low(.3, '#0a1530');
    }
    // 4. What each of them gets to see
    if (t < c.w_03.start - .75) {
      const b = c.s_09.start, swap = b + 2.15;
      return t < swap ? call(t, sajna, 'laugh', faisal, 'happy') + callBar(1) + low(.3, '#2a1024') : call(t, faisal, 'laugh', sajna, 'happy') + callBar(1) + low(.3, '#0a1530');
    }
    if (t < c.w_03.start + 1.55) { // the call is over: his face, one beat too long
      const d = S(t, c.w_03.start - .7, c.w_03.start - .1), up = S(t, c.w_03.start + .3, c.w_03.start + 1);
      return cam(1.45, 470, 1010, bunks(t, person(t, { look: faisal, x: 420, y: 872, k: 1.62, legs: 'sit', mood: up > .5 ? 'worry' : 'tired', gaze: .8 * d * (1 - up), lip: up > .6 ? lip(t) * .8 : 0, lean: 5 * d * (1 - up),
        far: { x: 170, y: mix(280, 156, up), pose: 'rest' }, farFront: 1, heldFar: at(4, -28, 1, phone(1.12, up > .3 ? '#ffe7bd' : '#33456f')), near: { x: 36, y: 326, pose: 'rest' } }))) + low(.36, '#0a1530');
    }
    // 5. This time the small true things get said
    const w = c.w_03.start;
    if (t < w + 4.2) {
      const show = S(t, w + 1.7, w + 2.4), giggle = t > w + 3.05;
      return cam(1.16, 500, 900, home(t, person(t, { look: sajna, x: 440, y: 800, k: 1.75, legs: 'sit', mood: giggle ? 'laugh' : 'worry', gaze: giggle ? .05 : .1, tilt: giggle ? -4 + 2 * Math.sin(t * 9) : 3, lip: giggle ? 0 : lip(t) * .8,
        far: { x: 176, y: 150, pose: 'rest' }, farFront: 1, heldFar: at(4, -28, 1, phone(1.12, '#d7ecff')),
        near: { x: mix(-120, 58, show), y: mix(330, 226, show), pose: 'rest' }, heldNear: bill(1) }))) + low(.36, '#2a1024');
    }
    if (t < w + 6.55) return call(t, faisal, t < w + 5.3 ? 'worry' : 'soft', sajna, 'soft', { lip: t < w + 5.3 ? lip(t) * .7 : 0 }) + callBar(1) + low(.3, '#0a1530');
    if (t < c.e_05.start - .15) return call(t, sajna, 'tired', faisal, 'soft') + callBar(1) + low(.3, '#2a1024');
    // 6. One moon over both of them
    const z = c.e_05.start, move = S(t, z + 1.75, z + 2.95);
    const sky = r(0, -1000, 1080, 3920, grad('#0f1740', '#6a4a78')) + stars(0, -200, 1080, 1100, 70, '#ffe9bd', t) + moon(540, 520, 92, '#fff1c9');
    return g(`translate(${-1080 * move} 0)`, sky + rep(8, i => r(-20 + i * 142, [980, 860, 1040, 720, 930, 1010, 840, 960][i], 128, 1000, i % 2 ? '#17264f' : '#1f3364') + rep(16, j => K.rnd(i * 17 + j) > .5 ? r(6 + i * 142 + (j % 4) * 28, [980, 860, 1040, 720, 930, 1010, 840, 960][i] + 34 + Math.floor(j / 4) * 74, 14, 24, '#ffd98f') : '')) + p('470 720V590', '#1f3364', 14) +
        r(0, 1290, 1080, 640, '#33507d') + r(0, 1260, 1080, 44, '#54739f') +
        person(t, { look: faisal, x: 430, y: 860, k: 1.6, legs: 'stand', mood: 'soft', gaze: -.45, tilt: -6, near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.95, '#ffe7bd', '#8fa6cc')) })) +
      g(`translate(${1080 - 1080 * move} 0)`, sky + p('0 1010Q300 890 620 990T1080 940V1500H0Z', '#241f4d') + palm(890, 640, 1.6, '#17183b', 3 * Math.sin(t * .8)) + palm(110, 800, 1.1, '#1b1c43', 2 * Math.sin(t * .8)) +
        r(0, 1300, 1080, 620, grad('#a4543f', '#5a2f3a')) + r(0, 1300, 1080, 16, '#d98a5b') + glow(260, 1100, 520, warm, .28) +
        person(t, { look: sajna, x: 600, y: 860, k: 1.6, flip: 1, legs: 'stand', mood: t > c.e_05.start + 4.2 ? 'happy' : 'soft', gaze: -.4, tilt: -6, near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.95, '#ffe7bd', '#e8b9a0')) })) + low(.4, '#120b30');
  });
})();
