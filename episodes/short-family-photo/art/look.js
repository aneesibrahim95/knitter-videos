// People, places and light of "അമ്മ എവിടെ?", in the channel style (design/make-a-short.md section 3).
// Everybody faces the camera, because the whole story is about who stands in front of it and who stands behind it.
const { n, S, INK, g, at, rot, op, r, e, o, p, rep, grad, glow, clip, text, width, front, hand, palm, rnd, mix } = K;

const NILA = { skin: '#d98f5f', sh: '#a85843', hair: '#241a30', hi: '#57406a', blush: '#e2705a', cut: 'long', lips: '#a3294b', bindi: '#b3203f', top: ['#1fa37c', '#12705f'], shade: '#0f5f54', trim: '#ffd05a', skirt: ['#fff6de', '#eed9a8'], hem: '#e0a52e', jasmine: 1 };
const AMMA = { skin: '#cf8555', sh: '#9c4f3d', hair: '#2a2033', hi: '#5a4a66', blush: '#d3674f', cut: 'bun', lips: '#94304a', bindi: '#b3203f', stud: 1, top: ['#d23a55', '#96233f'], shade: '#7f1d38', trim: '#ffd05a', skirt: ['#fff6de', '#eed9a8'], hem: '#e0a52e', drape: 1 };
const AMMA_NOW = { ...AMMA, hair: '#4b4356', hi: '#b9b2c4', streak: '#d5cfdd' };
const ACHAN = { skin: '#b9734a', sh: '#824433', hair: '#201a2a', hi: '#4c4358', blush: '#b85e46', cut: 'short', beard: 'mous', top: ['#5b8fd6', '#3560a8'], shade: '#2c5090', trim: '#d8e8ff', skirt: ['#fffaf0', '#e9dfc8'], hem: '#c98f2a', shirt: 1 };
const ACHAN_NOW = { ...ACHAN, hair: '#77728a', hi: '#b9b4c8', mous: '#77728a', brow: '#5d586e', top: ['#f0a93c', '#c97a24'], shade: '#ad651c', trim: '#fff0c8' };

// The teller. Amal's voice says "I", so the child is a son. SON = 0 gives the daughter of the first stills.
const SON = 1;
const ACHU = { skin: '#d98f5f', sh: '#a85843', hair: '#241a30', hi: '#57406a', blush: '#e2705a', cut: 'short', beard: 'stubble', lips: '#a8473f', top: ['#1fa37c', '#12705f'], shade: '#0f5f54', trim: '#ffe9a8', skirt: ['#fff6de', '#eed9a8'], hem: '#e0a52e', shirt: 1 };
const ME = SON ? ACHU : NILA, ME_KID = SON ? { ...ACHU, beard: '' } : { ...NILA, jasmine: 0 };

// ---- faces that this story needs --------------------------------------------------
/** A wide grin with both front teeth missing. */
const gapGrin = p('-46 56Q0 70 46 56Q44 112 0 114Q-44 112 -46 56Z', '#7c1f45') + p('-40 60Q-30 64 -17 65V80Q-32 79 -38 72ZM40 60Q30 64 17 65V80Q32 79 38 72Z', '#fffaf0') + e(0, 104, 22, 9, '#f0697a');
/** കൊഞ്ഞനം: tongue out, eyes pulled to the nose, one brow up. */
const sillyFace = L => p('-40 66Q0 78 40 62Q38 92 0 94Q-38 94 -40 66Z', '#7c1f45') + p('-18 80Q0 74 20 79L18 118Q0 138 -17 118Z', '#f0697a') + p('1 86V114', '#c23e58', 4);

/** Standing or half figure, facing us. Origin = middle of the face. l, q = [elbow, hand, hand angle, pose]. w, h = body width and height. */
function fig(x, y, k, L, m, a = {}) {
  const w = a.w || 1, h = a.h || 1, X = v => n(v * w), Y = v => n(100 + v * h), arm = (side, q) => {
    if (!q) return '';
    const sx = X(side * 96), sy = Y(34), [E, H, ang = 90, pose = 'rest'] = q, f = .62, cx = mix(sx, E[0], f), cy = mix(sy, E[1], f), s = a.w ? .74 : 1;
    return p(`${sx} ${sy}L${E[0]} ${E[1]}L${H[0]} ${H[1]}`, L.skin, 34 * s) + p(`${sx} ${sy}L${n(cx)} ${n(cy)}`, side < 0 ? L.shade : L.top[0], 54 * s) + o(cx, cy, 27 * s, L.trim) + p(`${sx} ${sy}L${n(mix(sx, cx, .93))} ${n(mix(sy, cy, .93))}`, side < 0 ? L.shade : L.top[0], 55 * s) + at(H[0], H[1], s * .95, hand(0, 0, ang, pose, L.skin, L.sh)) + (a.held && side > 0 ? '' : '');
  };
  const skirt = p(`${X(-94)} ${Y(290)}H${X(94)}L${X(122)} ${Y(780)}H${X(-122)}Z`, grad(...L.skirt)) + p(`${X(-119)} ${Y(728)}H${X(119)}L${X(122)} ${Y(780)}H${X(-122)}Z`, L.hem) + p(`${X(-34)} ${Y(310)}L${X(-48)} ${Y(724)}M${X(36)} ${Y(310)}L${X(50)} ${Y(724)}`, '#d9c08a', 4) + e(X(-46), Y(792), 34 * w, 13, INK) + e(X(46), Y(792), 34 * w, 13, INK);
  const torso = p(`${X(-34)} ${Y(-14)}Q${X(-104)} ${Y(-2)} ${X(-120)} ${Y(42)}L${X(-96)} ${Y(180)}L${X(-100)} ${Y(312)}H${X(100)}L${X(96)} ${Y(180)}L${X(120)} ${Y(42)}Q${X(104)} ${Y(-2)} ${X(34)} ${Y(-14)}Z`, grad(...L.top)) +
    p(`${X(-34)} ${Y(-14)}Q${X(-104)} ${Y(-2)} ${X(-120)} ${Y(42)}L${X(-96)} ${Y(180)}L${X(-100)} ${Y(312)}H${X(-58)}Q${X(-80)} ${Y(120)} ${X(-34)} ${Y(-14)}Z`, L.shade) +
    p(`${X(-40)} ${Y(-16)}Q0 ${Y(70)} ${X(40)} ${Y(-16)}Z`, L.skin) + (L.shirt ? p(`${X(-42)} ${Y(-18)}L${X(-60)} ${Y(8)}L${X(-14)} ${Y(52)}L0 ${Y(24)}L${X(14)} ${Y(52)}L${X(60)} ${Y(8)}L${X(42)} ${Y(-18)}L0 ${Y(24)}Z`, L.trim) + p(`0 ${Y(40)}V${Y(300)}`, L.shade, 4) + rep(4, i => o(9, Y(80 + i * 58), 4.5, L.trim)) : p(`${X(-40)} ${Y(-16)}Q0 ${Y(70)} ${X(40)} ${Y(-16)}`, L.trim, 8)) +
    (L.drape ? p(`${X(30)} ${Y(-12)}L${X(104)} ${Y(4)}Q${X(60)} ${Y(190)} ${X(-99)} ${Y(306)}L${X(-97)} ${Y(170)}Q${X(8)} ${Y(110)} ${X(30)} ${Y(-12)}Z`, '#fff6de') + p(`${X(98)} ${Y(6)}Q${X(54)} ${Y(186)} ${X(-97)} ${Y(294)}M${X(36)} ${Y(-8)}Q${X(14)} ${Y(112)} ${X(-94)} ${Y(178)}`, L.hem, 10) : '');
  const tie = a.kid && !SON ? rep(2, i => { const q = i ? 1 : -1; return p(`${q * 104} -56Q${q * 190} -70 ${q * 176} 40Q${q * 168} 92 ${q * 138} 96Q${q * 140} 20 ${q * 92} -14Z`, L.hair) + o(q * 112, -44, 19, '#ffcf4a') + rep(5, j => o(q * 112 + 20 * Math.cos(j * 1.256), -44 + 20 * Math.sin(j * 1.256), 11, '#fff8ea')); }) : '';
  const bun = L.cut === 'bun' ? o(0, -168, 62, L.hair) + p('-34 -188Q0 -216 34 -188', L.hi, 9) + (L.jasmine || L.drape ? rep(9, i => o(-64 + i * 16, -138 - 14 * Math.sin((i + .5) / 9 * Math.PI), 11, '#fff8ea')) : '') : '';
  const jas = L.jasmine && !a.kid ? rep(7, i => o(104 + 7 * Math.sin(i * 1.7), -70 + i * 27, 13, '#fff8ea')) + rep(7, i => o(104 + 7 * Math.sin(i * 1.7), -70 + i * 27, 4, '#ffd05a')) : '';
  // Hair is tied back or falls behind the shoulders, so the kit's block of hair beside the jaw is replaced by a smaller one.
  const faceL = { ...L, cut: L.shirt ? L.cut : 'braid' }, face = front(a.t ?? 1, faceL, a.mouth ? 'happy' : m, a).replace('-118 -30Q-138 60 -112 96H112Q138 60 118 -30', '-118 -30Q-126 16 -98 30H98Q126 16 118 -30');
  const locks = L.cut === 'long' && !a.kid ? p(`-66 -40Q-92 90 ${X(-92)} ${Y(170)}Q0 ${Y(214)} ${X(92)} ${Y(170)}Q92 90 66 -40Z`, L.hair) : '', lock = L.cut === 'long' && !a.kid ? p(`-58 -20Q-78 70 ${X(-74)} ${Y(60)}Q${X(-84)} ${Y(130)} ${X(-50)} ${Y(176)}Q${X(-30)} ${Y(90)} -44 40Z`, L.hair) + p(`-62 40Q${X(-68)} ${Y(70)} ${X(-56)} ${Y(140)}`, L.hi, 5) : '';
  const head = at(0, 0, .56, rot(a.tilt || 0, 0, 110, bun + tie + face + jas + (L.stud ? o(17, 38, 5, '#ffd05a') : '') + (L.cut === 'bun' || L.jasmine ? o(-101, 44, 8, '#ffd05a') + o(101, 44, 8, '#ffd05a') : '') + (a.mouth || '')));
  return at(x, y, k, locks + (a.half ? '' : skirt) + (a.back ? arm(-1, a.l) + arm(1, a.q) : '') + torso + lock + head + (a.back ? '' : arm(-1, a.l) + arm(1, a.q)) + (a.front || ''));
}

// ---- the flower carpet and the yard -------------------------------------------------
const PETAL = ['#ff8a1f', '#ffd23c', '#d42652', '#fff6de', '#ff8a1f', '#2f9a5b', '#8c3fb0', '#ffd23c'];
/** Pookkalam lying on the ground: rings of petals, squashed by q. */
const pookkalam = (x, y, R, q = .36) => g(`translate(${x} ${y}) scale(1 ${q})`, o(0, R * .05, R * 1.04, 'rgba(60,20,40,.25)') + PETAL.map((c, i) => { const a = R * (1 - i * .12), k = Math.round(30 - i * 2.4); return o(0, 0, a, c) + rep(k, j => { const v = j / k * 6.2832; return o(a * Math.cos(v), a * Math.sin(v), R * .052, c) + (i % 2 ? '' : o(a * .945 * Math.cos(v + .1), a * .945 * Math.sin(v + .1), R * .018, 'rgba(255,255,255,.55)')); }); }).join('') + rep(8, j => rot(j * 45, 0, 0, e(0, -R * .4, R * .07, R * .16, j % 2 ? '#fff6de' : '#d42652'))) + o(0, 0, R * .12, '#ffd23c'));
/** House front with tiled roof and veranda. now = today (cooler clean morning), else the warm old photo. */
function yard({ now = 0, ground = 900 } = {}) {
  const wall = now ? ['#fdf3d8', '#f3cf96'] : ['#ffe3a6', '#f0a765'], sky = now ? ['#6cc9e8', '#d8f2e4'] : ['#f9c56a', '#ffe9b0'], post = now ? '#1f7f78' : '#a8483f', roof = now ? ['#d9583f', '#a83636'] : ['#c4553c', '#94343a'];
  return r(-300, -300, 1700, ground + 320, grad(...sky)) + glow(860, 60, 520, '#fff3c0', .75) + palm(70, 130, 1.5, now ? '#2b8f63' : '#7c8f3c', -4) + palm(1010, 210, 1.2, now ? '#1f7a58' : '#8f8a35', 5) +
    r(60, 330, 960, ground - 330, grad(...wall)) + r(60, 330, 960, 70, 'rgba(120,50,40,.22)') +
    p('-40 350L130 120H950L1120 350Z', grad(...roof)) + rep(5, i => p(`${-8 + i * 34} ${308 - i * 46}H${1088 - i * 34}`, 'rgba(70,16,36,.28)', 6)) + rep(17, i => o(-20 + i * 70, 350, 35, i % 2 ? roof[0] : roof[1])) +
    r(420, 470, 240, ground - 470, '#5b2c34', 8) + r(440, 490, 200, ground - 490, now ? '#2c2350' : '#4a2536') + p(`440 490L520 520V${ground}H440Z`, now ? '#a8604a' : '#8a4a34') +
    [170, 780].map(x => r(x - 12, 508, 154, 194, '#5b2c34', 8) + r(x, 520, 130, 170, now ? '#7fd0dc' : '#ffdc8a') + r(x + 60, 520, 10, 170, '#5b2c34') + r(x, 600, 130, 10, '#5b2c34')).join('') +
    [90, 360, 690, 950].map(x => r(x, 385, 40, ground - 385, post, 6) + r(x - 10, ground - 40, 60, 40, INK, 4)).join('') +
    rep(12, i => { const x = 120 + i * 76, y = 402 + 34 * Math.abs(Math.sin(i * 1.05)); return o(x, y, 17, i % 2 ? '#ff8a1f' : '#ffd23c') + o(x, y, 7, 'rgba(255,255,255,.5)'); }) +
    r(-300, ground - 26, 1700, 40, '#b5523d') + r(-300, ground + 10, 1700, 1700, grad(now ? '#f0c487' : '#eab56a', now ? '#c98552' : '#c47a44'));
}
/** The photographer's shadow, long on the ground, elbows out with the camera at the face. */
const shadow = (x, y, k, a = .42) => op(a, at(x, y, k, p('-104 460Q-122 210 -100 168Q-84 140 -30 128V90H30V128Q84 140 100 168Q122 210 104 460Z', '#4a1238') + e(0, 30, 62, 74, '#4a1238') + o(0, -54, 36, '#4a1238') + p('-88 180L-172 128L-66 46M88 180L172 128L66 46', '#4a1238', 40) + r(-84, 10, 168, 62, '#4a1238', 12) + r(34, -10, 40, 30, '#4a1238', 6)));

const oldPeople = (o1 = {}) => fig(420, 520, .84, ACHAN, 'happy', { l: [[-150, 240], [-120, 372], 80], q: [[146, 236], [176, 330], 60] }) +
  fig(640, 782, .82, ME_KID, 'happy', { kid: 1, w: .72, h: .62, l: [[-96, 200], [-60, 262], 50], q: [[104, 178], [116, 96], -80, 'open'], mouth: gapGrin, tilt: 5, ...o1 });
/** What the old photo shows, 1080 wide, ground at 900. */
const oldPhoto = (o1) => yard({ ground: 960 }) + pookkalam(610, 1440, 400, .36) + oldPeople(o1) + shadow(300, 1392, .98, .66) + r(-300, -300, 1700, 2400, '#ff9a3c22');

// ---- album page ---------------------------------------------------------------------
const PAGE = { bg: ['#fff3d2', '#f3d7a0'], ink: '#4a1f3d' };
/** A print: white border, wide margin below for the words, black corners. view(…) is drawn 1080 wide and scaled in. */
function print(x, y, w, h, view, { a = 0, k = w / 1080, dx = 0, dy = 0, margin = 190, corners = 1 } = {}) {
  const b = 26;
  return g(`translate(${x} ${y}) rotate(${a})`, r(-w / 2 - b + 12, -h / 2 - b + 18, w + b * 2, h + b + margin, 'rgba(74,31,61,.28)', 8) + r(-w / 2 - b, -h / 2 - b, w + b * 2, h + b + margin, '#fffdf6', 8) +
    clip(`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4"/>`, g(`translate(${n(-w / 2 - dx * k)} ${n(-h / 2 - dy * k)}) scale(${k})`, view)) +
    (corners ? [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => g(`translate(${i * (w / 2 + b + 6)} ${j < 0 ? -h / 2 - b - 6 : h / 2 + margin + 6}) scale(${-i} ${-j})`, p('0 0H84L0 84Z', '#3a1f4a'))).join('') : ''));
}
const page = () => r(0, 0, 1080, 1920, grad(...PAGE.bg)) + p('0 0H1080V1920H0Z', 'none') + rep(9, i => p(`0 ${120 + i * 220}H1080`, 'rgba(190,130,60,.10)', 3)) + r(0, 0, 46, 1920, '#d9ab6a') + rep(12, i => o(23, 80 + i * 160, 13, '#8c4a34')) + p('250 -20L1100 560V-20Z', 'rgba(255,255,255,.35)');
const margin = (lines, y, size = 58, c = PAGE.ink, x = 495) => lines.map((l, i) => text(x, y + i * size * 1.3, l, size, c, { max: 830 })).join('');

const phoneBack = (k = 1) => at(0, 0, k, r(-34, -76, 68, 140, INK, 14) + r(-28, -70, 56, 128, '#3f7fd0', 10) + o(-12, -52, 9, INK) + o(-12, -28, 9, INK));

// Words are in a speech bubble. Each shot says where: BUB = { x, y, tail (-1, 0, 1), think }.
let BUB = { x: 495, y: 330, tail: 0 };
const CAPTION = (ph, t) => {
  const size = 56, w = ph.text.split(' '); let lines = [ph.text];
  if (width(ph.text, size) > 560) { let best = 1e9; for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], v = Math.max(...l.map(q => width(q, size))); if (v < best) { best = v; lines = l; } } }
  const fit = Math.min(size, ...lines.map(l => size * 730 / width(l, size))), W = Math.max(...lines.map(l => width(l, fit))) + fit * 1.7, H = lines.length * fit * 1.45 + fit * .85;
  const x = K.clamp(BUB.x, 74 + W / 2, 916 - W / 2), a = K.S(t, ph.a - .06, ph.a + .08);
  return op(a, K.bubble(x, BUB.y, lines, { size: fit, tail: BUB.think ? 0 : BUB.tail }) + (BUB.think ? o(BUB.x + 10, BUB.y + H / 2 + 24, 16, '#fffdf2') + o(BUB.x + 2, BUB.y + H / 2 + 62, 10, '#fffdf2') : ''));
};
const PHRASES = {
  a_02: 'ഇന്ന് രാവിലെ|പഴയ ആൽബത്തിലെ ഓണഫോട്ടോകളൊക്കെ|നോക്കുകയായിരുന്നു ഞാൻ.', a_03: 'മുന്നിലെ രണ്ട് പല്ലും പോയിട്ടും|എന്റെ ചിരി കണ്ടോ?',
  a_04: 'ഞാൻ ആരെ നോക്കിയാ ചിരിച്ചതെന്ന്|അപ്പോഴാ ഓർത്തത്.', a_05: 'ഫോട്ടോ എടുക്കുമ്പോൾ|അമ്മ ക്യാമറയ്ക്ക് പിന്നിൽ നിന്ന്|കൊഞ്ഞനം കാട്ടും.',
  a_06: 'ഇന്ന് ഞങ്ങൾ പൂക്കളത്തിന് മുന്നിൽ നിന്നപ്പോഴും|അമ്മ പതിവുപോലെ ഫോൺ ചോദിച്ചു.', a_07: 'ഇങ്ങോട്ട് വാ, എന്റെ അടുത്ത് നിൽക്ക്.', a_08: 'അമ്മേ ഇത്തവണ ടൈമർ വെച്ചിട്ടുണ്ട്.',
};
