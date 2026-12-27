// General 05 short 2: the joke at the family feast that is not a joke. Suresh, Priya, a table full of relatives.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, child, door, clock, stars, moon, windowBox, bulb, low, cam, clamp, cup, palm } = K;
  const suresh = { skin: '#d08a5c', sh: '#9a5240', hair: '#1e1824', hi: '#443a4e', blush: '#c5614a', cut: 'crop', beard: 'mous', wear: 'shirt', top: ['#fff3dd', '#e0c08c'], shade: '#c9a068', trim: '#d9a441', legs: '#f6ead0', leg2: '#d9a441', foot: '#8c4a34' };
  const priya = { skin: '#eda06e', sh: '#bb604c', hair: '#2a1822', hi: '#5a3244', blush: '#ea6c5c', cut: 'bun', wear: 'saree', top: ['#138a7c', '#0b5a5c'], shade: '#0d5458', drape: '#1fb39a', drape2: '#0f7a70', trim: '#ffd166', legs: '#0f7a70', leg2: '#ffd166', lips: '#a3294b', bangle: '#ffd166', stud: '#ffd166' };
  const aunt = { skin: '#e39a66', sh: '#ad5f48', hair: '#77718a', hi: '#a8a2b8', brow: '#5b5568', blush: '#dd7258', cut: 'bun', wear: 'saree', top: ['#b5446e', '#7a2650'], shade: '#6b2148', drape: '#e07a5f', drape2: '#b5446e', trim: '#ffe1a6', lips: '#8d2348' };
  const uncle = { skin: '#c47a50', sh: '#8c4838', hair: '#8f8a9c', hi: '#c9c4d2', brow: '#77718a', blush: '#b8573f', cut: 'bald', beard: 'mous', mous: '#c9c4d2', wear: 'shirt', top: ['#8fb7d9', '#5a82ad'], shade: '#4f749c', trim: '#dff0ff', specs: '#3a2f45' };
  const cousin = { skin: '#d9895a', sh: '#a2533f', hair: '#231a2c', hi: '#473752', blush: '#cf6450', cut: 'curly', wear: 'tee', top: ['#f0a04b', '#c46a2c'], shade: '#b05c26', trim: '#ffe1a6' };
  const gold = '#ffd166';

  const marigold = (y, sag, k = 11) => rep(k, i => { const u = i / (k - 1); return o(u * 1080, y + Math.sin(u * Math.PI) * sag, 27, i % 2 ? '#ff9f1c' : '#ffc53d') + o(u * 1080, y + Math.sin(u * Math.PI) * sag, 13, i % 2 ? '#ffb84d' : '#ffe08a'); });
  const feast = (t, dim = 0) => r(0, 0, 1080, 1920, grad('#7a1f35', '#c2473a')) + glow(495, 420, 760, '#ffcf87', .5) + rep(6, i => p(`${90 + i * 180} 0V${1300}`, '#8a2a3c', 5)) + marigold(150, 130) + marigold(90, 60) + bulb(180, 0, 230, '#ffe1a6', .3) + bulb(820, 0, 190, '#ffe1a6', .3) + op(dim, r(0, 0, 1080, 1920, '#22081c'));
  const leaf = (x, y, k) => at(x, y, k, p('-170 0Q-120 -44 60 -40Q170 -34 186 0Q170 34 60 40Q-120 44 -170 0Z', '#4f9a4a') + p('-160 0H180', '#8fcf6a', 5) + e(-20, 6, 62, 20, '#fffdf2') + e(80, -12, 24, 12, '#ffb347') + e(-104, -10, 18, 10, '#d8553d') + e(120, 14, 20, 10, '#e8d36a') + e(-84, 16, 16, 8, '#8c4a34'));
  const table = (y = 1190) => r(0, y, 1080, 1920 - y, grad('#fff3dd', '#e0b98a')) + r(0, y, 1080, 20, '#ffffff') + rep(7, i => p(`${i * 180} ${y + 20}q90 70 180 0`, '#d9a441', 8)) + rep(3, i => leaf(180 + i * 330, y + 6, .82));

  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    // 1. The eye-roll, the little laugh, the line
    if (t < c.k3_03.start - .15) {
      const roll = hump(t, .15, 1.35, .3), jab = S(t, 2.65, 3), hurt = S(t, 4.1, 4.8);
      return cam(1.04, 520, 870, feast(t) + person(t, { look: priya, x: 815, y: 800, k: 1.85, flip: 1, mood: hurt > .4 ? 'hurt' : t < 1.5 ? 'soft' : 'worry', gaze: .1 + .5 * hurt, seed: 1 }) +
        person(t, { look: suresh, x: 320, y: 730, k: 2.05, mood: t > 1.4 && t < 2.6 ? 'laugh' : 'happy', gaze: -.55 * roll - .1, tilt: -8 * roll + (t > 1.4 && t < 2.8 ? 2 * Math.sin(t * 16) : 0), lip: t > 2.6 ? lip(t) : 0, near: { x: mix(20, 134, jab), y: mix(330, 172, jab), pose: 'open', turn: -20 } }) + table(1260)) + low(.42, '#3a0c1c');
    }
    // 2. Its name
    if (t < c.k3_04.start - .15) {
      const a = c.k3_03.start, hit = S(t, a + 1.45, a + 1.7), sh = hit < 1 ? 0 : 7 * Math.exp(-(t - a - 1.7) * 5) * Math.sin(t * 60);
      const w = 'കുത്തുവാക്ക്';
      return r(0, 0, 1080, 1920, grad('#2a0c22', '#7a1f35')) + glow(495, 860, 700, '#e8603c', .35) + at(495 + sh, 960, 2.35, person(t, { look: priya, x: 0, y: 0, k: 1, mood: hit > .5 ? 'hurt' : 'listen', gaze: hit * .5, tilt: hit * 4, near: { x: mix(20, 36, hit), y: mix(330, 212, hit), pose: 'open', turn: -40 } })) +
        g(`translate(${mix(-700, -50, hit)} 0)`, p('130 470L820 430L842 520L150 560Z', gold) + p('800 384L960 476L820 566Z', gold) + rot(-3.3, 480, 500, text(480, 524, w, 92, '#5a1230', { max: 600 }))) + low(.45, '#1a0616');
    }
    // 3. Everyone laughs. She does too, for one second.
    if (t < c.k3_05.start - .15) {
      const a = c.k3_04.start, fall = S(t, a + 6.4, a + 7.1), big = t > a + 5.9;
      if (big) return cam(1.5, 690, 860, feast(t, .25 * fall) + person(t, { look: cousin, x: 330, y: 690, k: 1.3, mood: 'laugh', tilt: 3 * Math.sin(t * 14) }) + person(t, { look: priya, x: 690, y: 760, k: 1.5, flip: 1, mood: fall > .5 ? 'hurt' : 'happy', gaze: .6 * fall, tear: S(t, a + 7, a + 8) * .6 }) + table(1190)) + low(.42, '#3a0c1c');
      const L = i => ({ mood: 'laugh', tilt: 4 * Math.sin(t * 13 + i * 2), lean: 2 * Math.sin(t * 6.5 + i) });
      const line = S(t, a + .2, a + .7);
      return feast(t) + person(t, { look: uncle, x: 200, y: 560, k: 1.18, ...(t > a + 2.4 ? L(0) : { mood: 'listen' }) }) + person(t, { look: cousin, x: 520, y: 530, k: 1.18, ...(t > a + 2.7 ? L(1) : { mood: 'soft' }) }) + person(t, { look: aunt, x: 860, y: 560, k: 1.18, flip: 1, ...(t > a + 2.5 ? L(2) : { mood: 'listen' }) }) +
        person(t, { look: suresh, x: 290, y: 800, k: 1.46, mood: 'laugh', near: { x: mix(20, 126, line), y: mix(330, 200, line), pose: 'open' } }) + person(t, { look: priya, x: 770, y: 810, k: 1.44, flip: 1, mood: 'happy', gaze: .3, seed: 1 }) + table(1230) + low(.42, '#3a0c1c');
    }
    // 4. What the joke really says: I stand above you
    if (t < c.k3_07.start - .15) {
      const a = c.k3_05.start, up = S(t, a + 3.9, a + 5.6);
      return r(0, 0, 1080, 1920, grad('#4a1430', '#b5443c')) + glow(330, 380, 760, '#ffcf87', .4) + rep(8, i => r(130, mix(1290, 890, up) + i * 78, 400, 70, i % 2 ? '#d9a441' : '#e9bd62', 6)) + r(100, mix(1290, 890, up) - 24, 460, 30, '#ffe1a6', 10) + r(0, 1300, 1080, 620, grad('#5a1a30', '#2a0c22')) + r(0, 1300, 1080, 14, '#e8603c') +
        person(t, { look: suresh, x: 320, y: mix(700, 300, up), k: 1.5, legs: 'stand', mood: 'happy', gaze: .35 * up, tilt: -6, near: { x: -52, y: 300, pose: 'fist', bend: 1 } }).replace('', '') + person(t, { look: priya, x: 800, y: mix(700, 860, up), k: mix(1.5, 1.05, up), flip: 1, legs: null, mood: up > .4 ? 'sad' : 'listen', gaze: -.3 + .5 * up, seed: 1 }) + r(620, 1300, 460, 620, '#2a0c22') + r(620, 1300, 460, 14, '#e8603c') + low(.42, '#1a0616');
    }
    // 5. A complaint is about a spilt glass. Contempt is about her.
    if (t < c.a_07.start - .3) {
      const a = c.k3_07.start, sw = a + 2.15, fade = S(t, sw + .5, sw + 2.6);
      if (t < sw) { const tip = S(t, a + .5, a + .9); return feast(t, .1) + person(t, { look: suresh, x: 300, y: 580, k: 1.55, mood: 'defend', gaze: .4, near: { x: 146, y: 290, pose: 'point', turn: 20 } }) + person(t, { look: priya, x: 800, y: 590, k: 1.5, flip: 1, mood: 'worry', gaze: .4, seed: 1 }) + table(1080) + g('translate(0 -100)', e(590, 1262, 150 * tip, 30 * tip, '#7cc7e8') + rot(84 * tip, 540, 1226, p('496 1130H584L572 1232H508Z', '#dff4ff') + p('500 1160H580L572 1232H508Z', '#7cc7e8')) + op(tip, `<ellipse cx="575" cy="1245" rx="215" ry="82" fill="none" stroke="${gold}" stroke-width="11"/>`)) + low(.36, '#3a0c1c'); }
      return r(0, 0, 1080, 1920, grad('#2a0c22', '#5a1a30')) + glow(495, 760, 700, '#e8603c', .3 * (1 - fade)) + op(mix(1, .16, fade), at(495, 720, mix(2.3, 2, fade), person(t, { look: priya, x: 0, y: 0, k: 1, flip: 1, mood: 'sad', gaze: .3 + .4 * fade }))) + op(fade, `<g fill="none" stroke="#e9a2a0" stroke-width="7" stroke-dasharray="22 20" opacity=".7"><path d="M330 740Q300 540 495 530Q690 540 670 740Q660 860 600 900Q760 930 760 1090L740 1500H250L240 1090Q240 930 400 900Q330 850 330 740Z"/></g>`) + low(.45, '#1a0616');
    }
    // 6. The antidote is small and daily: he notices, and says it
    if (t < c.a_08.start - .2) {
      const a = c.a_07.start, i = t < a + 3.65 ? 0 : t < a + 6.5 ? 1 : 2, z = [a, a + 3.65, a + 6.5][i], say = S(t, z + .8, z + 1.2);
      const bg = [['#ffd99a', '#f09a6a'], ['#8fd0c4', '#e8c27a'], ['#3b3f78', '#a5577a']][i];
      const lab = ['രാവിലെ', 'ഉച്ചയ്ക്ക്', 'രാത്രി'][i];
      const prop = [cup(0, 0, 1.5, '#fffdf2', t), at(0, 0, 1, r(-62, -84, 124, 88, '#c5cbdc', 14) + r(-62, -62, 124, 9, '#7f86a3') + p('-26 -84V-104H26V-84', '#7f86a3', 9)), at(0, 0, 1, rot(-5, 0, 0, r(-90, -58, 180, 36, '#e8603c', 10) + r(-90, -24, 180, 36, '#fff3dd', 10)))][i];
      return r(0, 0, 1080, 1920, grad(...bg)) + windowBox(330, 320, 330, 320, r(330, 320, 330, 320, [grad('#ffeec2', '#ffc58a'), grad('#bfe9f4', '#eaf6c6'), grad('#141a48', '#4a4f8a')][i]) + (i === 2 ? stars(330, 280, 330, 260, 14, '#fff1c9', t) + moon(560, 380, 34) : o(560, i ? 360 : 470, 48, '#fffbe0')) + palm(420, 460, .9, i === 2 ? '#10143a' : '#5fa06a', 3 * Math.sin(t)), '#7a2e34', 1) +
        r(0, 1200, 1080, 720, grad('#a5473c', '#571d34')) + person(t, { look: priya, x: 780, y: 730, k: 1.58, flip: 1, mood: say > .5 ? 'happy' : 'listen', gaze: mix(.35, 0, say), seed: 1, near: { x: 112, y: 290, pose: 'rest' } }) + person(t, { look: suresh, x: 285, y: 710, k: 1.6, mood: say > .5 ? 'happy' : 'soft', gaze: mix(.45, 0, say), lip: 0, near: { x: mix(40, 116, say), y: mix(326, 280, say), pose: 'open' } }) + r(0, 1200, 1080, 20, '#ffcf87') + at(535, 1200, 1.15, prop) + chip(495, 252, lab, { size: 42, bar: gold, bg: '#4a1430' }) + low(.4, '#3a0c1c');
    }
    // 7. "You took her to the doctor all by yourself today. Thanks."
    const a = c.a_08.start, th = S(t, a + 2.9, a + 3.3);
    return cam(1.1, 515, 870, r(0, 0, 1080, 1920, grad('#2f3570', '#a5577a')) + glow(500, 520, 760, '#ffcf87', .5) + bulb(495, 0, 300, '#ffe1a6', .4) + r(0, 1290, 1080, 630, grad('#571d34', '#2a0c22')) + r(60, 860, 960, 500, '#7a2e50', 90) + r(90, 880, 900, 330, '#99406a', 70) +
      person(t, { look: priya, x: 770, y: 740, k: 1.55, flip: 1, legs: 'sit', mood: th > .5 ? 'happy' : 'tired', gaze: mix(.25, 0, th), tilt: th * -3, seed: 1, near: { x: 96, y: 262, pose: 'rest' } }) + child(700, 950, .98, { top: '#ffd166' }) + person(t, { look: suresh, x: 300, y: 735, k: 1.56, legs: 'sit', mood: 'soft', gaze: .05, lip: on('a_08') && t < a + 3.7 ? lip(t) : 0, near: { x: mix(40, 128, S(t, a + .5, a + 1.2)), y: mix(322, 246, S(t, a + .5, a + 1.2)), pose: 'open' } })) + bubble(395, 420, ['താങ്ക്സ്.'], { size: 60, tail: -1, a: hump(t, a + 2.85, c.a_08.end + .9, .2) }) + low(.42, '#1a0a24');
  });
})();
