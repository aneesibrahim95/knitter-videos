// Mind Toolkit 01 second short: at 1:45 every worry is a door, and every door opens on more doors.
(() => {
  const { S, hump, mix, rnd, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, front, clock, palm, stars, moon, windowBox, low, cam, hand, clamp, n } = K;
  const bindu = { skin: '#e79a68', sh: '#b4604a', hair: '#2b2138', hi: '#4b3d5c', streak: '#b9b2c6', blush: '#dd6f5b', cut: 'braid', wear: 'nightie', top: ['#f0a45c', '#c06a48'], shade: '#a65840', trim: '#ffe6bd', legs: '#cc7a50', leg2: '#ffd9a0', lips: '#a3294b', bangle: '#ffca55', bindi: '#ad254c' };
  const guard = { skin: '#c4835a', sh: '#8c4d3c', hair: '#d5d0de', hi: '#ffffff', brow: '#b3adc0', blush: '#b85f48', cut: 'short', beard: 'mous', mous: '#d5d0de', wear: 'shirt', sleeve: 'long', top: ['#5f7a5a', '#3c5640'], shade: '#344c39', trim: '#d9c98a', legs: '#33463a', leg2: '#50685a' };
  const lamp = '#ffd27a', cols = ['#3f6f9c', '#8a4a6a', '#4f7f6a', '#7a5a9c', '#a8604a'];

  // Icons behind the doors (origin centre, about 200 units)
  const loan = () => p('-84 4L0 -72L84 4Z', '#d9604a') + r(-62, 4, 124, 84, '#f6dcae') + text(0, 66, '₹', 66, '#3a2a55');
  const fees = () => p('-88 -40Q-40 -62 0 -34Q40 -62 88 -40V54Q40 34 0 60Q-40 34 -88 54Z', '#fffdf2') + p('0 -34V60', '#8a86a8', 6) + p('-66 -18Q-40 -28 -20 -14M-66 6Q-40 -4 -20 10M22 -14Q44 -28 68 -18M22 10Q44 -4 68 6', '#a9a3c4', 6);
  const plane = () => rot(-14, 0, 0, p('-104 6Q-90 -20 -40 -18H60Q104 -14 108 4Q104 20 60 22H-60Q-96 22 -104 6Z', '#f2f6ff') + p('-10 -12L-54 -82H-24L40 -12ZM-10 16L-54 78H-24L40 16Z', '#a9bde0') + p('-92 0L-120 -44H-98L-66 -6Z', '#d8405e'));
  const paper = () => r(-62, -84, 124, 168, '#fffdf2', 6) + rep(4, i => r(-42, -60 + i * 24, 84 - i * 10, 9, '#a9a3c4', 4)) + p('-60 -86L64 86M64 -86L-60 86', '#d8405e', 13);
  const job = () => r(-80, -30, 160, 104, '#a8704a', 12) + p('-30 -30V-56H30V-30', '#7a4a34', 13) + r(-80, 12, 160, 10, '#7a4a34') + text(0, 64, '?', 62, '#fff3dc');
  const heartb = () => p('0 74C-128 -10 -72 -100 0 -46C72 -100 128 -10 0 74Z', '#e4475a') + p('-86 6H-34L-16 -30L10 36L28 6H86', '#fff', 9);

  const doorway = (x, y, w, h, c, open, icon) => r(x - 16, y - 16, w + 32, h + 16, '#120f33', 6) + r(x, y, w, h, grad('#ffe6a6', '#f0a65e')) + op(S(open, .25, .8), at(x + w / 2, y + h * .4, w / 250, icon ? icon() : '')) + p(`${x} ${y}L${n(x + w * (1 - open * .84))} ${n(y + open * h * .05)}V${n(y + h - open * h * .03)}L${x} ${y + h}Z`, c) + (open < .8 ? o(x + w * (1 - open * .84) - w * .09, y + h * .53, w * .035, '#ffca55') : '');
  // Corridor: floor and ceiling run to a small end wall
  const hallway = (t, end = '') => r(-300, -300, 1700, 2600, '#171440') + p('-100 -100H1180L690 560H390Z', '#211d55') + p('-100 1980H1180L690 1120H390Z', grad('#4a3c84', '#2a2360')) + p('-100 -100L390 560V1120L-100 1980Z', '#2a2566') + p('1180 -100L690 560V1120L1180 1980Z', '#2f2a70') + r(390, 560, 300, 560, '#1d194c') + p('440 1120H640L820 1980H260Z', '#8a3f62') + end;

  const bedroom = (t, s) => r(0, 0, 1080, 1920, grad('#1c1a4c', '#3f3576')) + windowBox(660, 270, 280, 380, r(660, 270, 280, 380, grad('#101640', '#33488c')) + stars(660, 270, 280, 240, 12, '#fff1c9', t) + moon(840, 380, 36) + palm(740, 520, .8, '#0d1136', 2 * Math.sin(t)), INK, 1) + s;

  K.mount(DATA, (t, c, lip) => {
    // 1. Awake, and the clock says 1:45
    if (t < c.s_06.start - .3) {
      const look = S(t, 1.0, 1.7), z = S(t, 1.6, 3.0);
      return cam(mix(1, 1.18, z), mix(540, 470, z), mix(860, 800, z), bedroom(t, K.clock(290, 470, 1.5, 1, 45, { face: '#e9f3ff', rim: '#0d0b30', sec: Math.floor(t * 1) * 6 / 6 }) + r(-60, 1020, 1200, 90, '#6d5ab8', 40) + r(640, 930, 380, 150, '#a4abea', 60) +
        person(t, { look: bindu, x: 640, y: 760, k: 1.62, flip: 1, mood: 'tired', gaze: mix(.5, -.35, look), near: { x: 60, y: 318 } }) + p('-60 1240Q300 1130 560 1190T1140 1180V1960H-60Z', grad('#7a6ad0', '#40378c')) + p('-60 1262Q300 1150 560 1212T1140 1204', '#b3a6f5', 20)) + r(-100, -100, 1300, 2200, 'rgba(10,10,58,.2)')) + low(.42, '#0c0a30');
    }
    // 2. Three doors, three questions
    if (t < c.s_07.start - .15) {
      const a = c.s_06.start, st = [a - .1, a + 1.65, a + 4.4], op1 = i => S(t, st[i], st[i] + .45);
      const near = i => hump(t, st[i], [st[1], st[2], 99][i] + .2, .4), fo = [215, 540, 850];
      const fx = mix(mix(330, 540, S(t, st[1] - .2, st[1] + .4)), 700, S(t, st[2] - .2, st[2] + .4));
      return cam(1.05, fx * .25 + 405, 860, r(-300, -300, 1700, 2600, grad('#1c1a50', '#3a2f74')) + r(-300, 1240, 1700, 900, grad('#463a80', '#251f58')) + r(-300, 1236, 1700, 12, '#6a5ab0') +
        [0, 1, 2].map(i => op1(i) > 0 ? glow(fo[i], 780, 420, lamp, .5 * op1(i)) : '').join('') + [0, 1, 2].map(i => doorway(fo[i] - 125, 440, 250, 800, cols[i], op1(i), [loan, fees, plane][i])).join('') +
        person(t, { look: bindu, x: fx, y: 930, k: 1.12, legs: 'stand', mood: 'worry', gaze: -.35, lip: 0, near: { x: 58, y: 236, pose: 'open' }, seed: 1 })) + low(.45, '#0c0a30');
    }
    // 3. One door opens on the next, and the next
    if (t < c.s_08.start - .2) {
      const a = c.s_07.start, st = [a - .1, a + 1.55, a + 3.85, a + 5.02], i = t < st[1] ? 0 : t < st[2] ? 1 : t < st[3] ? 2 : 3, b = st[i], len = [1.65, 2.3, 1.17, 1.6][i], z = S(t, b + len * .55, b + len), ic = [plane, paper, job, heartb][i];
      const o1 = S(t, b + .1, b + .5), k = mix(1, 3.4, z * z);
      return g(`translate(540 760) scale(${k.toFixed(3)}) translate(-540 -760)`, hallway(t, doorway(430, 600, 220, 520, cols[(i + 2) % 5], o1, ic)) + glow(540, 800, 420, lamp, .45 * o1) + rep(3, j => { const d = [.16, .42, .7][j]; const x = mix(-100, 390, d), y1 = mix(-100, 560, d) + 420 * (1 - d), y2 = mix(1980, 1120, d), w = 150 * (1 - d) + 26; return p(`${x - w * .3} ${y1}L${x + w * .7} ${y1 + w * .9}V${y2 - w * 1.2}L${x - w * .3} ${y2}Z`, cols[(j + i) % 5]) + p(`${1080 - x + w * .3} ${y1}L${1080 - x - w * .7} ${y1 + w * .9}V${y2 - w * 1.2}L${1080 - x + w * .3} ${y2}Z`, cols[(j + i + 3) % 5]); })) +
        op(1 - S(z, .5, 1), person(t, { look: bindu, x: 300, y: 940, k: 1.16, legs: 'stand', mood: i > 1 ? 'shock' : 'worry', gaze: -.3, near: { x: 100, y: 200, pose: 'open' }, seed: 1 })) + op(S(z, .7, 1), r(0, 0, 1080, 1920, '#f7c983')) + low(.42, '#0c0a30');
    }
    // 4. No answers, only more doors
    if (t < c.w_05.start - .4) {
      const a = c.s_08.start, out = S(t, a, a + 3.6), z = mix(1.5, .42, out);
      return r(0, 0, 1080, 1920, grad('#141140', '#2f2768')) + g(`translate(${540 - 540 * z} ${800 - 1010 * z}) scale(${z.toFixed(3)})`, rep(13 * 11, i => { const cx = i % 13 - 6, cy = Math.floor(i / 13) - 5; if (Math.abs(cx) < 1 && Math.abs(cy) < 1) return ''; const d = Math.hypot(cx, cy), show = S(t, a + d * .34 - .5, a + d * .34 - .2); return show <= 0 ? '' : op(show, rot((rnd(i) - .5) * 16, 540 + cx * 300, 1010 + cy * 440, r(540 + cx * 300 - 98, 1010 + cy * 440 - 176, 196, 352, '#0d0a30', 8) + r(540 + cx * 300 - 86, 1010 + cy * 440 - 164, 172, 340, cols[(i * 7) % 5], 4) + text(540 + cx * 300, 1010 + cy * 440 + 34, '?', 120, '#ffe6a6'))); }) + glow(540, 1010, 330, lamp, .5) + person(t, { look: bindu, x: 540, y: 820, k: .62, legs: 'stand', mood: 'tired', gaze: .4, near: { x: 6, y: 24, pose: 'open' }, seed: 1 })) + low(.55, '#0c0a30');
    }
    // 5. The one knocking is a night watchman, not an enemy
    const corridor = s => r(0, 0, 1080, 1920, grad('#25215c', '#4a3c80')) + r(0, 1330, 1080, 590, grad('#4a3a7a', '#241d50')) + r(0, 1324, 1080, 14, '#7a68b8') + s;
    if (t < c.e_06.start - .35) {
      const a = c.w_05.start, turn = S(t, a + 1.5, a + 2.1), give = S(t, a + 3, a + 3.6);
      return corridor(p(`${n(430 + 10 * give)} 1128L-60 ${n(420 + 200 * turn)}V${n(1500 + 100 * turn)}Z`, 'rgba(255,226,150,.26)') + doorway(420, 420, 250, 910, cols[1], .0) + glow(760, 760, 560, lamp, .35 * turn) +
        person(t, { look: guard, x: 790, y: 690, k: 1.55, flip: 1, legs: 'stand', mood: turn > .5 ? 'soft' : 'listen', gaze: .1, lip: t > a + 3.1 ? lip(t) * .7 : 0, near: { x: mix(110, 158, give), y: mix(290, 216, give), pose: 'rest' }, heldNear: give > .05 ? op(give, at(52, -6, 1, rot(5, 0, 0, r(-34, -52, 120, 92, '#fff3dc', 6) + p('-14 -26H64M-14 -4H64M-14 18H30', '#8a86a8', 8)))) : at(20, 0, 1, r(0, -17, 76, 34, '#c9ccda', 8) + p('76 -28H104V28H76Z', '#e2b04a')), far: { x: 20, y: 330 } }) + at(790, 690, 1.55, flip(0, 0, .61, p('-104 -64Q-96 -140 0 -142Q100 -138 104 -66Z', '#3c5640') + p('60 -76Q150 -78 168 -50Q110 -58 56 -56Z', '#2a3f30') + r(-104, -78, 208, 20, '#d9c98a', 6))) +
        person(t, { look: bindu, x: 270, y: 740, k: 1.45, legs: 'stand', mood: turn < .5 ? 'worry' : give > .5 ? 'soft' : 'listen', gaze: 0, seed: 1, near: { x: mix(56, 130, give), y: mix(250, 262, give), pose: give > .3 ? 'rest' : 'open' } })) + low(.42, '#0c0a30');
    }
    // 6. The worry gets its own time on the door, and the corridor goes quiet
    const a = c.e_06.start, pin = S(t, a + 2.5, a + 3.1), sleep = a + 4.5;
    if (t < sleep) return corridor(doorway(480, 330, 400, 1000, cols[0], .0) + r(530, 390, 300, 250, 'rgba(255,255,255,.08)', 10) + [0, 1, 2].map(i => op(1 - S(t, a + .5 + i * .5, a + .9 + i * .5), doorway([40, 940, 940][i], [420, 380, 380][i], 110, 910, cols[i + 2], 0))).join('') +
      op(pin, at(680, 720, mix(1.6, 1.25, pin), r(-140, -130, 280, 330, '#fff3dc', 10) + o(0, -108, 11, '#e4475a') + K.clock(0, 0, .95, 6, 0) + text(0, 160, 'വൈകുന്നേരം 6', 42, INK, { max: 236 }))) + person(t, { look: bindu, x: 270, y: 720, k: 1.5, legs: 'stand', mood: pin > .5 ? 'soft' : 'listen', gaze: -.1, seed: 1, near: { x: mix(60, 174, S(t, a + 2, a + 2.6)), y: mix(300, 150, S(t, a + 2, a + 2.6)), pose: 'open' } })) + low(.42, '#0c0a30');
    return bedroom(t, K.clock(290, 470, 1.3, 2, 5, { face: '#e9f3ff', rim: '#0d0b30' }) + r(-60, 960, 1200, 200, '#6d5ab8', 60) + r(250, 850, 580, 260, '#a4abea', 90) + at(540, 940, 1.55, rot(-7, 0, 60, front(t, bindu, 'closed'))) + p('-60 1190Q300 1110 540 1150T1140 1140V1960H-60Z', grad('#7a6ad0', '#40378c')) + p('-60 1212Q300 1130 540 1172T1140 1162', '#b3a6f5', 20)) + r(0, 0, 1080, 1920, 'rgba(10,10,58,.18)') + low(.4, '#0c0a30');
  });
})();
