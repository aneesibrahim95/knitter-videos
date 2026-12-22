// General 02 short: an umbrella shop where nothing is ever returned. Low returns can mean good umbrellas, or a shop that refuses them.
(() => {
  const { S, hump, mix, rnd, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, bust, child, door, rain, stars, windowBox, bulb, low, cam, clamp } = K;
  const uncle = { skin: '#c98a5e', sh: '#94523f', hair: '#d8d4e0', hi: '#ffffff', brow: '#b8b2c6', blush: '#c0644a', cut: 'bald', beard: 'mous', mous: '#d8d4e0', wear: 'shirt', top: ['#c9dfae', '#8fae78'], shade: '#7c9a68', trim: '#f2f8e2', legs: '#fffaf0', leg2: '#c9a24a', specs: '#3a2f45', foot: '#7a4a3a' };
  const keeper = { skin: '#b97950', sh: '#824536', hair: '#1f1828', hi: '#453750', blush: '#b35a42', cut: 'curly', beard: 'full', wear: 'tee', top: ['#f0a53c', '#c4702b'], shade: '#a95d25', trim: '#fff0c8', legs: '#33406a', leg2: '#55628c' };
  const reena = { skin: '#eaa06c', sh: '#b85f49', hair: '#291a30', hi: '#553652', blush: '#e76a58', cut: 'braid', wear: 'kurta', top: ['#2f8fb0', '#1f5f86'], shade: '#1c5577', trim: '#ffe0a6', legs: '#2a3560', leg2: '#ffd27a', bangle: '#ffd27a', lips: '#a3294b' };
  const boy = { skin: '#d08a5a', sh: '#96503d', hair: '#251b2d', hi: '#4a3b55', blush: '#c6624a', cut: 'crop', beard: 'stubble', wear: 'shirt', top: ['#d9596a', '#99334f'], shade: '#852c46', trim: '#ffd6d0', legs: '#38355c', leg2: '#575380' };
  const lamp = '#ffd27a';
  // Umbrella with its handle at the origin. bad: ribs blown inside out
  const umb = (c1, c2, bad = 0, sh = 0) => rot(sh, 0, 0, bad
    ? p('0 40V-250', '#5a4a5e', 11) + p('-190 -330Q-110 -230 0 -240Q110 -230 176 -352Q120 -300 92 -262L60 -330 24 -256 -20 -326 -52 -254 -96 -318 -118 -262Z', c1) + p('0 -240L-190 -330M0 -240L176 -352M0 -240L-96 -318M0 -240L60 -330', '#5a4a5e', 6) + p('176 -352l26 -30M-190 -330l-20 -34', '#5a4a5e', 5)
    : p('0 40V-300', '#5a4a5e', 11) + p('-236 -196Q-200 -380 0 -388Q200 -380 236 -196Q196 -224 158 -196Q118 -224 79 -196Q40 -224 0 -196Q-40 -224 -79 -196Q-118 -224 -158 -196Q-196 -224 -236 -196Z', c1) + p('-79 -196Q-70 -340 0 -388Q70 -340 79 -196Q40 -224 0 -196Q-40 -224 -79 -196Z', c2) + p('0 -388v-24', '#5a4a5e', 9)) + p('0 36v26q0 24 -22 24t-22 -20', '#5a4a5e', 11);
  const rolled = (x, y, c, a = 0) => at(x, y, 1, rot(a, 0, 0, p('-20 0Q-26 150 0 236Q26 150 20 0Z', c) + p('0 0Q6 120 0 236', 'rgba(30,15,45,.35)', 5) + r(-22, 60, 44, 11, '#fff3dc', 5) + p('0 0v-26q0 -26 24 -26', '#5a4a5e', 9) + p('0 236v18', '#5a4a5e', 6)));
  const cols = ['#e4572e', '#2f8fb0', '#e2b04a', '#7a4a8a', '#3f9a6b', '#d8405e'];
  // Inside the shop: umbrellas on a rail, a counter
  const shop = (t, dim = 0) => r(0, 0, 1080, 1920, grad('#ffd9a0', '#d98a62')) + r(0, 330, 1080, 20, '#7a4238') + rep(9, i => rolled(80 + i * 116, 372, cols[i % 6], 3 * Math.sin(t * 1.3 + i))) + rep(2, j => r(0, 760 + j * 190, 1080, 18, '#a8604a')) + rep(9, i => r(40 + i * 118, 682 + (i % 3) * 14, 84, 78 - (i % 3) * 14, ['#c9785a', '#8f5a78', '#c99a5a'][i % 3], 6)) + rep(8, i => r(60 + i * 128, 880 + (i % 2) * 16, 96, 70 - (i % 2) * 16, ['#b5695a', '#6f6a96', '#caa06a'][(i + 1) % 3], 6)) + bulb(540, 0, 190, lamp, .55) + op(dim, r(0, 0, 1080, 1920, '#241436'));
  const counter = () => r(0, 1180, 1080, 740, grad('#8c4a38', '#4a2430')) + r(-10, 1170, 1100, 34, '#c98058', 8) + rep(5, i => r(40 + i * 210, 1240, 170, 560, 'rgba(255,210,160,.08)', 10));
  // Street seen from the bench outside
  const street = t => r(0, 0, 1080, 1920, grad('#8fc4cc', '#f2d6a0')) + p('0 760Q240 640 520 740T1080 690V1200H0Z', '#7fae84') + K.palm(120, 480, 1.4, '#4c8a6c', 3 * Math.sin(t)) + r(330, 250, 800, 960, grad('#f4dcb4', '#d9a578')) + p('290 330H1120V430H290Z', '#c2453f') + rep(7, i => i % 2 ? p(`${290 + i * 119} 330h119v100q-60 46 -119 0Z`, '#fff3dc') : p(`${290 + i * 119} 330h119v100q-60 46 -119 0Z`, '#c2453f')) + r(420, 520, 600, 640, '#4a2a3a') + r(420, 520, 600, 640, grad('#7a4a48', '#4a2a3a')) + rep(5, i => rolled(480 + i * 120, 560, cols[i], 3 * Math.sin(t * 1.2 + i))) + r(0, 1200, 1080, 720, grad('#a5745a', '#5a3a44')) + r(0, 1200, 1080, 14, '#d9a578');
  const paper = (n = 0) => rot(-6, 0, 0, r(-26, -104, 190, 220, '#f3ecdc', 5) + r(-10, -86, 158, 22, '#4a3a5e', 4) + rep(5, i => r(-10, -48 + i * 28, i % 2 ? 158 : 130, 10, '#a89fb0', 4)));
  const bench = () => r(40, 1130, 700, 46, '#7a4238', 14) + r(90, 1170, 34, 330, '#5b2f30') + r(650, 1170, 34, 330, '#5b2f30');
  const lock = (x, y, k, a, c = '#e2b04a') => op(a, at(x, y, k, p('-34 -4V-40Q-34 -82 0 -82T34 -40V-4', '#c9ccda', 15) + r(-54, -12, 108, 92, c, 16) + r(-54, -12, 108, 16, '#ffe2a0', 8) + o(0, 26, 13, INK) + p('0 30v24', INK, 10)));
  // The front door of a home, its tags and locks. n(i) = how far each lock has arrived
  const tags = ['ആളുകൾ എന്ത് പറയും', 'കുടുംബത്തിന്റെ മാനം', 'സ്വന്തം വരുമാനമില്ല', 'കുട്ടികളുടെ ഭാവി'];

  K.mount(DATA, (t, c, lip) => {
    // 1. A confident opinion on the bench outside an umbrella shop
    if (t < c.s5_08.start - .45) {
      const second = t > 1.7;
      return cam(mix(1.12, 1.01, S(t, 0, 3)), 540, 860, street(t) + bench() +
        person(t, { look: reena, x: 800, y: 640, k: 1.4, flip: 1, legs: 'stand', mood: second ? 'worry' : 'listen', gaze: .3, seed: 1, near: { x: 60, y: 318, pose: 'rest' }, heldNear: at(20, -40, .9, rolled(0, 0, '#2f8fb0', 8)) }) +
        person(t, { look: uncle, x: 340, y: 740, k: 1.52, legs: 'sit', mood: second ? 'happy' : 'soft', lip: lip(t), gaze: second ? -.15 : .1, far: { x: 180, y: 262, pose: 'rest' }, near: { x: 128, y: mix(276, 170, S(t, 1.6, 2.1)), pose: second ? 'point' : 'rest', turn: second ? -30 : 0 }, heldFar: paper() })) + low(.42, '#3a1a2c');
    }
    // 2. A returns counter with nobody at it, all day
    if (t < c.s5_10.start - .25) {
      const a = c.s5_08.start, q = c.s5_09.start - .1, day = S(t, a, q), two = S(t, q, q + .4);
      return shop(t) + K.clock(850, 560, .95, 10 + 8 * day, (day * 480) % 60) + person(t, { look: keeper, x: 420, y: 700, k: 1.55, mood: two > .5 ? 'listen' : 'tired', gaze: two > .5 ? .1 : .3 + .3 * hump(t, a + 1, a + 2.4, .5), near: { x: 118, y: mix(300, 190, two), pose: two > .5 ? 'open' : 'rest' }, far: { x: 20, y: 318 } }) + counter() + at(740, 1172, 1, r(-150, -112, 300, 100, '#fff3dc', 12) + r(-10, -14, 20, 14, '#7a4238') + text(0, -44, 'റിട്ടേൺ', 56, '#c2453f')) + at(300, 1166, 1, p('-44 0Q-44 -46 0 -46T44 0Z', '#e2b04a') + o(0, -52, 9, '#c58a30') + r(-54, -4, 108, 12, '#7a4238', 5)) + low(.42, '#3a1a2c');
    }
    // 3. One reason: the umbrella is good
    if (t < c.s5_11.start - .25) {
      const a = c.s5_10.start;
      return cam(mix(1, 1.08, S(t, a, a + 2)), 520, 860, r(-100, -100, 1300, 2200, grad('#5f8fa8', '#a8c8b8')) + p('-100 900Q240 780 560 880T1200 840V1400H-100Z', '#5f9a84') + r(-100, 1300, 1300, 800, grad('#6f8f8a', '#3f5a66')) + rain(t, 0, 0, 1080, 1500, 70, '#e6f6ff', .7) + rep(6, i => e(120 + i * 170, 1420 + (i % 3) * 90, 60 * ((t * 1.4 + i * .37) % 1), 12 * ((t * 1.4 + i * .37) % 1), 'rgba(230,246,255,.35)')) +
        person(t, { look: reena, x: 480, y: 690, k: 1.62, legs: 'stand', mood: 'happy', gaze: .02, near: { x: 118, y: 128, pose: 'fist', turn: -40 }, heldNear: rot(0, 0, 0, umb('#2f8fb0', '#5fb8cf', 0, 3 * Math.sin(t * 1.8) - 8)), heldUnder: 1, seed: 1 })) + low(.4, '#16303c');
    }
    // 4. The other reason: this shop does not take it back
    if (t < c.s5_13.start - .5) {
      const a = c.s5_11.start, no = S(t, a + .95, a + 1.25), drop = S(t, a + 1.7, a + 2.6);
      return shop(t, .18) + person(t, { look: keeper, x: 850, y: 660, k: 1.45, flip: 1, mood: no > .5 ? 'defend' : 'listen', gaze: .1, near: { x: 122, y: mix(300, 196, no), pose: 'open' } }) + counter() +
        person(t, { look: boy, x: 235, y: 690, k: 1.6, mood: no > .5 ? 'hurt' : 'worry', gaze: .1 + .5 * drop, near: { x: 158, y: 262 + 26 * drop, pose: 'fist', turn: -50 }, heldNear: at(0, 0, .58, umb('#d8405e', '#d8405e', 1, 6 + 10 * drop)) }) + rep(8, i => { const q = (t * .9 + i * .29) % 1; return op(1 - q, e(150 + rnd(i) * 260, 850 + rnd(i * 3) * 160 + q * 330, 5, 10, '#d4f0ff')); }) +
        op(no, at(722, 1110, mix(1.5, 1, no), rot(-4, 0, 0, r(-205, -72, 410, 140, '#c2453f', 14) + r(-192, -59, 384, 114, '#fff3dc', 9) + text(0, 22, 'റിട്ടേൺ ഇല്ല', 62, '#c2453f', { max: 350 })))) + low(.42, '#3a1a2c');
    }
    // 5. The same rule on the door of a home: four locks, one after another
    if (t < c.s5_14.start - .3) {
      const a = c.s5_13.start, st = [a, a + 1.4, a + 2.85, a + 5.6], n = st.filter(x => t > x + .1).length;
      const hush = r(0, 0, 1080, 1920, grad('#3a2f66', '#7a4a68')) + r(0, 1330, 1080, 590, grad('#4a2a44', '#251632'));
      return hush + door(430, 330, 490, 1000, '#7a3f4a', { frame: '#2a1a3c' }) + r(475, 385, 400, 210, '#8c4c55', 10) + r(475, 1130, 400, 150, '#8c4c55', 10) +
        st.map((x, i) => { const q = S(t, x, x + .28), y = 480 + i * 190; return op(q, rot(1.6 * Math.sin(t * 26) * hump(t, x + .1, x + .5, .1), 690, y, r(412, y - 10, 500, 20, '#8f93a8', 6)) + lock(872, y - 6, mix(1.25, .82, q), 1) + at(622, y, mix(1.2, 1, q), r(-204, -46, 408, 92, '#fff3dc', 12) + text(0, 17, tags[i], 52, '#5a2436', { max: 372 }))); }).join('') +
        person(t, { look: reena, x: 190, y: 830, k: 1.34, legs: 'stand', mood: n > 2 ? 'sad' : 'worry', gaze: n > 3 ? .6 : -.2 + n * .08, tilt: n * 1.2, near: { x: mix(170, 44, S(t, a + 2.6, a + 3.4)), y: mix(150, 322, S(t, a + 2.6, a + 3.4)), pose: 'open' }, seed: 1, far: { x: 40, y: 330 } }) + low(.36, '#1c0f2c');
    }
    // 6. So the marriage "lasts": the calendar moves, nobody does
    if (t < c.s5_20.start - .35) {
      const a = c.s5_14.start, yr = clamp((t - a - .5) / 2.9) * 12, i = Math.floor(yr), f = yr - i;
      return cam(mix(1.06, 1, S(t, a - .3, a + 3)), 540, 860, r(-100, -100, 1300, 2200, grad('#59527f', '#a8707a')) + r(-100, 1330, 1300, 900, grad('#4a2c48', '#271733')) + bulb(495, 0, 170, lamp, .3) + r(375, 330, 240, 270, '#fffaf0', 10) + r(375, 330, 240, 66, '#c2453f', 10) + text(495, 520, String(2012 + i), 84, '#4a2436', { max: 200 }) + op(1 - f, at(495, 330 + 160 * f, 1, rot(-24 * f, -120, 0, r(-120, 66, 240, 204, '#fffaf0', 6)))) + (f > .5 ? '' : '') +
        K.sofa(70, 960, 930, ['#3f3560', '#584a7c', '#6f5e94']) + person(t, { look: boy, x: 250, y: 720, k: 1.4, flip: 1, legs: 'sit', mood: 'sad', gaze: .4, near: { x: 50, y: 330 } }) + person(t, { look: reena, x: 820, y: 720, k: 1.4, legs: 'sit', mood: 'sad', gaze: .5, near: { x: 50, y: 330 }, seed: 1 }) + r(480, 900, 24, 420, 'rgba(255,255,255,.05)')) + low(.4, '#1c0f2c');
    }
    // 7. What the number counts: not smiles behind the windows, but doors that can open
    const a = c.s5_20.start, turn = a + 3.0, b = a + 5.5, locks = S(t, turn, turn + .4);
    if (t < b) {
      const cell = (i) => { const x = 95 + (i % 3) * 285, y = 262 + Math.floor(i / 3) * 326, free = i === 4, sad = [1, 3, 5, 7].includes(i), L = [boy, reena, { ...keeper, beard: 'mous', mous: '#1f1828' }, { ...reena, top: ['#d8405e', '#982a4c'], shade: '#872645' }, reena, boy, { ...reena, cut: 'bun', top: ['#3f9a6b', '#23604c'], shade: '#1f5746' }, uncle, keeper][i];
        const op1 = free ? S(t, turn + .9, turn + 1.6) : 0;
        return r(x - 12, y - 12, 264, 304, '#2a1a3c', 10) + clip(`<rect x="${x}" y="${y}" width="240" height="280"/>`, r(x, y, 240, 280, grad(sad ? '#6a5a92' : '#ffd99a', sad ? '#9a6a86' : '#e09a62')) + bust(t + i, x + 120, y + 130, .74, L, sad ? 'sad' : 'happy')) +
          (locks > 0 ? op(locks, p(`${x} ${y}h${240 * (1 - .8 * op1)}v280h-${240 * (1 - .8 * op1)}Z`, ['#7a3f4a', '#4f5a86', '#6f4a7a'][i % 3])) + (free ? lock(x + 120 , y + 150 + 260 * op1, .8, locks * (1 - op1)) : lock(x + 120, y + 150, .8, locks)) : ''); };
      return r(0, 0, 1080, 1920, grad('#b98a7a', '#5f3f5c')) + rep(9, cell) + low(.5, '#1c0f2c');
    }
    // 8. The uncle has put the paper down
    return cam(mix(1.1, 1.24, S(t, b, b + 3)), mix(500, 470, S(t, b, b + 3)), 850, street(t) + bench() + person(t, { look: reena, x: 800, y: 640, k: 1.4, flip: 1, legs: 'stand', mood: 'soft', gaze: .3, seed: 1, near: { x: 60, y: 318, pose: 'rest' }, heldNear: at(20, -40, .9, rolled(0, 0, '#2f8fb0', 8)) }) +
      person(t, { look: uncle, x: 340, y: 740, k: 1.52, legs: 'sit', mood: 'regret', gaze: .35, tilt: 3, near: { x: 96, y: 312, pose: 'rest' }, far: { x: 120, y: 318, pose: 'rest' }, heldFar: rot(80, 0, 0, paper()) })) + low(.42, '#3a1a2c');
  });
})();
