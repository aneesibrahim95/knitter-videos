// Knitter native 9:16 kit: 1080x1920 SVG drawn as a pure function of time.
// Characters extend the approved Series 04 geometric portraits (episodes/series-04/episode-v7).
(function () {
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const S = (t, a, b) => ease((t - a) / Math.max(.001, b - a));       // 0 -> 1 between a and b
  const hump = (t, a, b, f = .3) => Math.min(S(t, a, a + f), 1 - S(t, b - f, b));
  const mix = (a, b, p) => a + (b - a) * p;
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const n = v => Math.round(v * 10) / 10;
  const INK = '#23184e';

  const g = (tf, s) => `<g transform="${tf}">${s}</g>`;
  const at = (x, y, k, s) => g(`translate(${n(x)} ${n(y)}) scale(${k})`, s);
  const flip = (x, y, k, s) => g(`translate(${n(x)} ${n(y)}) scale(${-k} ${k})`, s);
  const rot = (a, cx, cy, s) => g(`rotate(${n(a)} ${n(cx)} ${n(cy)})`, s);
  const op = (a, s) => a <= .004 ? '' : a >= .996 ? s : `<g opacity="${a.toFixed(3)}">${s}</g>`;
  const r = (x, y, w, h, c, q = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${q}" fill="${c}"/>`;
  const e = (x, y, a, b, c) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(Math.max(0, a))}" ry="${n(Math.max(0, b))}" fill="${c}"/>`;
  const o = (x, y, a, c) => e(x, y, a, a, c);
  const p = (d, c, w = 0) => w
    ? `<path d="M${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M${d}" fill="${c}"/>`;
  const rep = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  let uid = 0, defs = '';
  const grad = (a, b, horizontal) => {
    const id = 'g' + (uid++);
    defs += `<linearGradient id="${id}" x2="${horizontal ? 1 : 0}" y2="${horizontal ? 0 : 1}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    return `url(#${id})`;
  };
  const glow = (x, y, rad, c, a = .5) => {
    const id = 'g' + (uid++);
    defs += `<radialGradient id="${id}"><stop stop-color="${c}" stop-opacity="${a}"/><stop offset=".45" stop-color="${c}" stop-opacity="${a * .38}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    return o(x, y, rad, `url(#${id})`);
  };
  const clip = (shape, s) => {
    const id = 'c' + (uid++);
    defs += `<clipPath id="${id}">${shape}</clipPath>`;
    return `<g clip-path="url(#${id})">${s}</g>`;
  };

  // ---- text -------------------------------------------------------------
  const FONT = "KnitterML,sans-serif";
  let ctx;
  const width = (s, size, w = 900) => {
    ctx = ctx || document.createElement('canvas').getContext('2d');
    ctx.font = `${w} ${size}px KnitterML`;
    return ctx.measureText(s).width;
  };
  const text = (x, y, s, size, c, { anchor = 'middle', w = 900, stroke, sw = 12, max } = {}) => {
    if (max) size = Math.min(size, size * max / width(s, size, w));
    return `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" font-family="${FONT}" font-weight="${w}" font-size="${n(size)}" fill="${c}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"` : ''}>${s}</text>`;
  };
  // Label chip whose box is always measured from the real font.
  const chip = (x, y, s, { size = 40, bg = INK, c = '#fff1b0', bar, a = 1, anchor = 'middle' } = {}) => {
    const w = width(s, size) + size * 1.5 + (bar ? 12 : 0), h = size * 1.75;
    const x0 = anchor === 'start' ? x : x - w / 2;
    return op(a, r(x0, y - h / 2, w, h, bg, h * .26) + (bar ? r(x0, y - h * .31, 9, h * .62, bar, 4) : '') +
      text(x0 + w / 2 + (bar ? 6 : 0), y + size * .32, s, size, c));
  };
  const bubble = (x, y, lines, { size = 44, bg = '#fffdf2', c = INK, tail = 0, a = 1, k = 1 } = {}) => {
    const w = Math.max(...lines.map(l => width(l, size))) + size * 1.7, h = lines.length * size * 1.45 + size * .85;
    return op(a, at(x, y, k, (tail ? p(`${tail * w * .18} ${h / 2 - 8}l${tail * 52} 54L${tail * w * .18 + tail * 74} ${h / 2 - 12}Z`, bg) : '') +
      r(-w / 2, -h / 2, w, h, bg, size * .8) +
      lines.map((l, i) => text(0, -h / 2 + size * 1.42 + i * size * 1.45, l, size, c)).join('')));
  };

  // ---- people -----------------------------------------------------------
  const LOOKS = {
    manu: { skin: '#ff985e', sh: '#d45357', hair: '#291750', hi: '#53308a', cut: 'crop', beard: 'full', wear: 'shirt', top: ['#44e0c8', '#0980af'], shade: '#0c7f99', trim: '#87efcf', legs: '#273065', leg2: '#394378' },
    meera: { skin: '#ff985e', sh: '#d45357', hair: '#291750', hi: '#432071', cut: 'bun', wear: 'saree', top: ['#ff4c77', '#bc2166'], shade: '#b72a62', drape: '#fc885b', drape2: '#d83166', trim: '#ffca55', legs: '#cc356b', leg2: '#ffca55' },
  };
  const ARM = [122, 150];
  function joint(sx, sy, hx, hy, bend) {
    let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy) || 1;
    const max = ARM[0] + ARM[1] - 2;
    if (d > max) { hx = sx + dx / d * max; hy = sy + dy / d * max; dx = hx - sx; dy = hy - sy; d = max; }
    const a = (ARM[0] ** 2 - ARM[1] ** 2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ARM[0] ** 2 - a * a));
    return [sx + dx * a / d - bend * dy * h / d, sy + dy * a / d + bend * dx * h / d, hx, hy];
  }
  function hand(x, y, ang, pose, skin, sh) {
    let s;
    if (pose === 'open') s = rep(4, i => rot((i - 1.5) * 13, 6, -13 + i * 9, p(`6 ${-13 + i * 9}h${[34, 41, 37, 28][i]}`, skin, 11))) + r(-27, -21, 48, 42, skin, 17) + p('-11 -11Q-6 -30 8 -38', skin, 12);
    else if (pose === 'fist') s = r(-26, -23, 56, 46, skin, 19) + p('9 -14v26M-3 -10q10 -12 24 -4', sh, 3);
    else if (pose === 'point') s = r(-26, -21, 46, 40, skin, 17) + p('10 -11h40', skin, 12) + p('-4 -6q14 -4 18 8', sh, 3);
    else if (pose === 'write') s = p('16 -30L46 34', '#ffca55', 8) + p('44 30L47 38', INK, 6) + r(-26, -21, 56, 40, skin, 18) + p('14 -4L38 12', skin, 13) + p('4 4h17', sh, 3);
    else s = r(-26, -20, 58, 39, skin, 17) + p('14 -7h15M14 3h14', sh, 3);
    return g(`translate(${n(x)} ${n(y)}) rotate(${n(ang)})`, s);
  }
  function arm(L, side, spec, held) {
    const near = side === 'near', sx = near ? -90 : 74, sy = near ? 160 : 166;
    const [ex, ey, hx, hy] = joint(sx, sy, spec.x, spec.y, spec.bend || (near ? 1 : 1));
    const skin = near ? L.skin : L.sh, top = near ? L.paint : L.shade;
    const ang = Math.atan2(hy - ey, hx - ex) * 180 / Math.PI + (spec.turn || 0);
    const long = L.sleeve === 'long';
    const f = long ? 1 : .66, cx = sx + (ex - sx) * f, cy = sy + (ey - sy) * f;
    const wrist = [mix(ex, hx, .84), mix(ey, hy, .84)];
    return p(`${n(sx)} ${n(sy)}L${n(ex)} ${n(ey)}L${n(hx)} ${n(hy)}`, skin, 37) +
      (long ? p(`${n(ex)} ${n(ey)}L${n(wrist[0])} ${n(wrist[1])}`, near ? L.flat : L.shade, 48) : '') +
      p(`${n(sx)} ${n(sy + 4)}L${n(cx)} ${n(cy)}`, near ? L.flat : L.shade, near ? 60 : 50) +
      (long ? '' : g(`translate(${n(cx)} ${n(cy)}) rotate(${n(Math.atan2(ey - sy, ex - sx) * 180 / Math.PI)})`, r(17, -30, 9, 60, near ? L.trim : L.shade, 4))) +
      (L.bangle && near ? g(`translate(${n(mix(ex, hx, .8))} ${n(mix(ey, hy, .8))}) rotate(${n(ang - (spec.turn || 0))})`, r(0, -20, 8, 40, L.bangle, 4)) : '') +
      (held && spec.under ? at(hx, hy, 1, held) : '') + hand(hx, hy, ang, spec.pose, skin, near ? L.sh : '#b03f4c') +
      (held && !spec.under ? at(hx, hy, 1, held) : '');
  }

  function expression(L, m, t, a) {
    const look = clamp(a.gaze || 0, -.6, 1.1), side = a.side || 0;
    const phase = (t + (a.seed || 0) * 1.37) % (4.3 + (a.seed || 0) * .6);
    const blink = a.noBlink ? 0 : ease(1 - Math.abs(phase - 2.3) / .13);
    const shut = m === 'closed' || m === 'sleep' ? 1 : m === 'laugh' ? 1 : 0;
    const lid = Math.max(blink, shut), wide = m === 'shock' ? 5 : 0;
    const droop = ['tired', 'hurt', 'sad'].includes(m) ? .24 : 0;
    const dy = 4 + look * 8, ink = L.eye || INK;
    const eyes = [35, 80].map((q, j) => {
      const x = q - 6 * Math.max(0, look) + side * 5, ry = Math.max(1, (13 + wide - Math.max(0, look) * 3) * (1 - lid) * (1 - droop));
      if (lid > .85) return p(m === 'laugh' ? `${x - 11} 9q11 -14 21 0` : `${x - 10} 8q10 8 19 0`, ink, 6);
      return e(x, dy, j ? 7 : 8, ry, ink) + (ry > 5 ? o(x + 2, dy - 4, 2.2, 'white') : '') +
        (droop ? p(`${x - 11} ${dy - ry - 1}h21`, L.sh, 5) : '');
    }).join('');
    const sad = ['hurt', 'tired', 'regret', 'sorry', 'listen', 'worry', 'sad'].includes(m);
    const anger = m === 'angry' ? 1 : m === 'defend' ? .62 : 0;
    const lip = clamp(a.lip || 0);
    const y = -24 - wide * 2 - lip * 4 - (m === 'happy' || m === 'laugh' ? 5 : 0), tilt = 17 * anger - (sad ? 12 : 1);
    const brow = p(`9 ${n(y - tilt * .7)}Q25 ${n(y - 6)} 44 ${n(y + tilt * .7)}M71 ${n(y + tilt * .7)}L89 ${n(y - tilt * .3)}`, L.brow || ink, 7);
    const lipC = L.lips || L.sh, line = L.beard === 'full' ? L.skin : L.lips ? '#8d2348' : INK;
    let mouth;
    if (m === 'laugh') mouth = p('38 55Q58 60 78 53Q76 86 57 86Q40 84 38 55Z', '#7c1f45') + p('42 57Q58 62 75 56L73 63Q58 68 44 64Z', '#fffaf0');
    else if (lip > .1) mouth = e(56, 62, 10 + 8 * lip, 3 + 11 * lip, L.beard === 'full' ? L.sh : '#8d2348') + (lip > .45 ? p('45 58q12 -4 22 0', '#fff1b0', 3) : '');
    else mouth = p(`40 ${m === 'happy' ? 58 : 64}q16 ${m === 'happy' ? 16 : m === 'soft' ? 7 : sad ? -10 : -2} ${m === 'happy' ? 34 : 32} ${m === 'happy' ? -2 : -3}`, line, 5.5);
    const tear = a.tear ? op(clamp(a.tear * 3), e(31 - look * 6, 23 + look * 5, 6, 3, '#ffedd9') + p(`29 ${n(27 + a.tear * 42)}q-6 10 0 13q7 -2 0 -13`, '#b1ecff')) : '';
    return eyes + brow + mouth + tear;
  }

  function head(L, m, t, a) {
    const base = r(-93, -96, 190, 201, L.skin, 86) + p('75 -5Q135 28 87 32H68', L.skin) +
      p('-87 -30Q-34 -36 -29 13Q-20 94 69 83Q42 117 -21 109Q-102 94 -87 -30', L.sh);
    const ear = o(-66, 19, 26, L.skin) + p('-75 20q9 -16 18 0', L.sh, 7);
    const cheek = e(9, 34, 20, 9, L.blush || '#ff7258');
    const stud = L.stud ? o(-68, 44, 9, L.stud) : '';
    let back = '', front = '', h = L.hair;
    if (L.cut === 'crop') front = p('-89 46Q-140 -19 -92 -91Q-56 -138 -6 -123C42 -152 69 -113 116 -123Q125 -56 57 -61L-27 -68Q-28 -22 -58 -20L-57 27', h) + p('-76 -78Q-43 -124 32 -106Q-17 -102 -31 -82Z', L.hi);
    if (L.cut === 'short') front = p('-88 40Q-132 -30 -88 -92Q-40 -142 32 -126Q104 -112 98 -46Q78 -74 42 -72L-24 -66Q-32 -26 -58 -18L-58 22', h) + p('-66 -84Q-28 -122 34 -106Q-10 -100 -26 -82Z', L.hi);
    if (L.cut === 'bald') front = p('-88 44Q-128 2 -106 -52Q-84 -46 -66 -20L-58 24', h) + p('-40 -84Q0 -104 40 -92', L.hi, 7);
    if (L.cut === 'curly') front = rep(9, i => o(-96 + i * 24, -78 - 34 * Math.sin((i + .6) / 9 * Math.PI), 34, h)) + p('-90 40Q-130 -30 -84 -80L40 -84L-24 -60Q-32 -26 -58 -18L-58 22', h) + rep(4, i => o(-52 + i * 30, -104, 11, L.hi));
    if (L.cut === 'bun') { back = r(-124, -105, 183, 232, h, 90) + o(-109, -25, 59, h) + o(-109, -27, 40, L.hi) + r(-107, -3, 60, 12, '#ffca55', 6); front = p('-92 22Q-141 -62 -72 -108Q26 -171 97 -62Q32 -62 5 -92Q-4 -38 -55 -23L-69 15', h) + o(67, -36, 5, '#ad254c'); }
    if (L.cut === 'braid') { back = r(-120, -105, 178, 226, h, 88) + rep(5, i => e(-104 + i * 7, 84 + i * 48, 31 - i * 2.4, 34, i % 2 ? L.hi : h)) + e(-68, 326, 13, 22, h); front = p('-92 24Q-141 -62 -72 -108Q26 -171 97 -58Q34 -58 5 -92Q-4 -38 -55 -23L-69 15', h) + (L.streak ? p('2 -98Q-14 -52 -58 -34M-14 -112Q-52 -92 -74 -52', L.streak, 7) : ''); }
    if (L.cut === 'long') { back = p('-116 -40Q-156 120 -134 256Q-84 282 -30 250Q-6 190 -14 90L20 -60Z', h); front = p('-92 32Q-141 -62 -72 -108Q26 -171 97 -58Q40 -56 8 -92Q-4 -34 -50 -20L-64 60Q-92 60 -92 32', h) + p('-60 -92Q-20 -122 30 -112', L.hi, 9); }
    if (L.cut === 'thattam') { // soft headscarf, face open, drape falls over the shoulder
      back = p('-128 -30Q-150 130 -176 236Q-40 330 118 226Q96 150 84 96Z', L.scarf[1]);
      front = p('-22 -92Q-4 -40 -52 -8L-46 74Q-20 122 40 120Q84 118 96 92Q92 176 24 190Q-76 196 -112 120Q-158 -40 -92 -104Q-16 -176 78 -116Q104 -94 104 -52Q58 -92 -22 -92Z', L.scarf[0]) +
        p('-88 -76Q-120 10 -80 108M-54 -112Q10 -140 66 -108', L.scarf[1], 7) + p('-24 -90Q26 -92 92 -58', L.hair, 9);
    }
    let beard = '';
    if (L.beard === 'full') beard = p('-62 12Q-8 74 49 44L96 51Q99 116 46 118H8Q-61 113 -62 12', h);
    if (L.beard === 'mous') beard = p('30 52Q44 38 58 44Q74 38 86 50Q70 54 58 51Q44 56 30 52Z', L.mous || h);
    if (L.beard === 'stubble') beard = op(.32, p('-60 20Q-8 74 49 44L94 51Q97 108 46 114H8Q-56 108 -60 20', h)) + p('32 50Q46 40 58 45Q72 40 84 49Q70 52 58 50Q46 54 32 50Z', h);
    const noEar = L.cut === 'thattam';
    const wrinkles = '';
    const specs = L.specs ? `<g fill="none" stroke="${L.specs}" stroke-width="6"><rect x="13" y="-14" width="42" height="38" rx="15"/><rect x="66" y="-14" width="34" height="38" rx="14"/><path d="M55 2h11M13 0L-58 6"/></g>` : '';
    return back + base + (noEar ? '' : beard + front.replace(/$/, '')) + (noEar ? '' : ear + stud) + cheek + wrinkles + expression(L, m, t, a) + specs + (noEar ? front : '');
  }

  // a: look, mood, gaze, lip, tilt, lean, legs('sit'|'stand'), near/far hand targets {x,y,pose}, heldNear/heldFar
  function person(t, a) {
    const L = { ...(typeof a.look === 'string' ? LOOKS[a.look] : a.look) };
    L.paint = grad(...L.top); L.flat = L.flat || L.top[0];
    const near = { x: 40, y: 322, pose: 'rest', ...a.near }, far = { x: 96, y: 340, pose: 'rest', ...a.far };
    const breathe = 1.6 * Math.sin(t * 2.1 + (a.seed || 0) * 2);
    const torso = p('-30 90L-86 119Q-108 129 -104 184L-84 292L-97 389H103L90 290Q119 217 94 153Q90 122 62 114L16 93Z', L.paint);
    const neck = p('-30 36V91L-53 105Q-11 177 44 107L16 90V35Z', L.skin) + p('-30 42V89L16 70V42Z', L.sh);
    let dress = '';
    if (L.wear === 'shirt') dress = p('-31 87L-55 104L-19 157L3 128L32 152L26 98L16 88L3 126Z', L.trim) + p('3 132L9 385', L.shade, 3) + rep(4, i => o(5 + i, 165 + i * 53, 4, L.trim)) + p('35 193H80V237L58 246L35 237Z', L.shade) + p('36 195H79', L.trim, 4);
    if (L.wear === 'tee') dress = p('-53 104Q-10 172 44 107', L.trim, 9) + (L.print ? r(-50, 214, 104, 22, L.print, 8) : '');
    if (L.wear === 'saree') dress = p('-87 119L-51 101Q6 192 100 235L93 292L-91 173Z', L.drape) + p('-57 109Q9 202 99 245M-79 142Q0 240 91 280', L.trim, 7) + p('-87 170Q-35 247 97 300L100 380H-85Z', L.drape2);
    if (L.wear === 'setmundu') dress = p('-87 119L-51 101Q6 192 100 235L93 292L-91 173Z', L.drape) + p('-57 109Q9 202 99 245', L.trim, 11) + p('-87 170Q-35 247 97 300L100 380H-85Z', L.drape2);
    if (L.wear === 'kurta') dress = p('-53 104Q-10 178 44 107', L.trim, 11) + p('-4 150V250', L.trim, 7) + rep(3, i => o(-4, 172 + i * 28, 4, L.shade)) + rep(9, i => o(-70 + (i % 3) * 70 + (i > 2 && i < 6 ? 30 : 0), 270 + Math.floor(i / 3) * 40, 5, L.trim));
    if (L.wear === 'nightie') dress = p('-53 104Q-10 178 44 107', L.trim, 9) + rep(14, i => o(-70 + (i * 53) % 158, 190 + (i * 37) % 185, 7, L.trim));
    const legs = a.legs === 'sit'
      ? p('-91 352Q-80 331 34 336L144 355Q181 360 181 409L181 622H81L65 453H-27Q-120 448 -91 352Z', L.legs) + p('-74 390L87 409L112 548', L.leg2, 7) + p('88 622h96q34 8 38 34H88Z', L.foot || INK)
      : a.legs === 'stand' ? (['saree', 'nightie', 'setmundu', 'kurta'].includes(L.wear) ? p('-96 380H102L118 760H-108Z', L.legs) + p('-40 400L-52 748M40 400L58 748', L.leg2, 6)
        : p('-94 380H102L96 760H18L4 470L-20 760H-96Z', L.legs)) : '';
    const hd = at(0, 0, L.wear === 'saree' ? .59 : .61, rot((a.gaze || 0) * 12 + (a.tilt || 0), 0, 110, head(L, a.mood || 'listen', t, a)));
    const farArm = a.far === null ? '' : arm(L, 'far', far, a.heldFar);
    const nearArm = a.near === null ? '' : arm(L, 'near', near, a.heldNear);
    const fig = rot(a.lean || 0, 0, 385, (a.farFront ? '' : farArm) + (a.legs === 'stand' ? legs : a.legs ? '' : p('-94 376H102L112 900H-104Z', L.legs || L.top[1])) + torso + neck + dress + hd + (a.legs === 'sit' ? legs : '') + (a.farFront ? farArm : '') + (a.lap || '') + nearArm);
    return (a.flip ? flip : at)(a.x, a.y + breathe * (a.k || 1), a.k || 1, fig);
  }

  // Head seen from the front (lying in bed from above, or filling a phone screen).
  function front(t, L, m, a = {}) {
    const h = L.hair, look = a.lookX || 0, lookY = a.lookY || 0, lip = clamp(a.lip || 0);
    const blink = ease(1 - Math.abs(((t + (a.seed || 0)) % 4.4) - 2.6) / .13), shut = m === 'closed' || m === 'sick' ? 1 : m === 'laugh' ? 1 : blink;
    const sad = ['sick', 'worry', 'hurt', 'tired', 'sad', 'regret'].includes(m);
    let s = '';
    if (L.cut === 'thattam') s += p('-150 -40Q-170 150 -200 260Q0 340 200 260Q170 150 150 -40Z', L.scarf[1]);
    else if (L.cut === 'braid') s += p('-118 -30Q-138 60 -112 96H112Q138 60 118 -30Q100 -150 0 -150Q-100 -150 -118 -30Z', h);
    else if (L.cut !== 'crop' && L.cut !== 'short' && L.cut !== 'curly') s += p('-122 -30Q-160 120 -128 196Q0 240 128 196Q160 120 122 -30Q100 -150 0 -150Q-100 -150 -122 -30Z', h);
    s += r(-30, 90, 60, 90, L.sh, 20) + p('-98 -40Q-104 60 -62 104Q0 146 62 104Q104 60 98 -40Q70 -124 0 -124Q-70 -124 -98 -40Z', L.skin) + (L.cut === 'thattam' ? '' : e(-101, 12, 16, 25, L.skin) + e(101, 12, 16, 25, L.skin));
    s += e(-58, 46, 21, 11, L.blush || '#ff7258') + e(58, 46, 21, 11, L.blush || '#ff7258');
    if (L.cut === 'thattam') s += p('-96 40Q-112 -100 0 -112Q112 -100 96 40Q90 100 0 146Q-90 100 -96 40ZM-150 70Q-168 -160 0 -168Q168 -160 150 70Q140 210 0 214Q-140 210 -150 70Z', L.scarf[0]).replace('<path', '<path fill-rule="evenodd"') + p('-132 60Q-140 -128 0 -142Q140 -128 132 60', L.scarf[1], 6) + p('-84 -58Q-50 -104 0 -106Q50 -104 84 -58', h, 10);
    else if (['crop', 'short', 'curly'].includes(L.cut)) s += p('-104 0Q-130 -150 0 -154Q130 -150 104 0Q92 -66 40 -76Q-20 -60 -62 -78Q-94 -50 -104 0Z', h) + p('-60 -104Q-10 -138 50 -122', L.hi, 10);
    else s += p('-106 30Q-130 -146 0 -150Q130 -146 106 30Q96 -50 6 -104Q-92 -50 -106 30Z', h) + (L.streak ? p('10 -130Q60 -110 88 -50M-8 -128Q-58 -108 -86 -48', L.streak, 7) : '') + (L.bindi ? o(0, -52, 6, L.bindi) : '');
    if (L.beard === 'stubble') s += op(.28, p('-92 30Q-84 134 0 134Q84 134 92 30Q60 60 0 50Q-60 60 -92 30Z', h)) + p('-34 60Q-16 48 0 54Q16 48 34 60Q14 62 0 60Q-14 62 -34 60Z', h);
    if (L.beard === 'full') s += p('-96 24Q-88 140 0 140Q88 140 96 24Q60 62 0 52Q-60 62 -96 24Z', h);
    if (L.beard === 'mous') s += p('-40 62Q-18 46 0 53Q18 46 40 62Q16 66 0 62Q-16 66 -40 62Z', L.mous || h);
    for (const q of [-40, 40]) {
      const ry = Math.max(1, 15 * (1 - shut));
      s += shut > .85 ? p(m === 'laugh' ? `${q - 15} 12q15 -18 30 0` : `${q - 15} 8q15 11 30 0`, INK, 6.5) : e(q, 6, 17, ry * 1.06, '#fffaf0') + e(q + look * 7, 7 + lookY * 5, 9.5, Math.min(12, ry), INK) + o(q + look * 7 + 3, 2 + lookY * 5, 2.8, 'white') + p(`${q - 17} ${6 - ry * .7}Q${q} ${6 - ry * 1.5} ${q + 17} ${6 - ry * .7}`, INK, 5);
    }
    const by = -28 - (m === 'happy' || m === 'laugh' ? 6 : 0), k = sad ? 9 : m === 'angry' ? -10 : 0;
    s += p(`-60 ${by + k}Q-42 ${by - 8} -22 ${by - k}M60 ${by + k}Q42 ${by - 8} 22 ${by - k}`, L.brow || h, 7.5) + p('-3 28q-7 14 6 15', L.sh, 4.5);
    s += m === 'laugh' ? p('-32 68Q0 76 32 68Q28 104 0 105Q-28 104 -32 68Z', '#7c1f45') + p('-27 70Q0 78 27 70L24 79Q0 86 -24 79Z', '#fffaf0')
      : lip > .1 ? e(0, 80, 15 + 7 * lip, 4 + 13 * lip, '#7c1f45') : p(`-20 ${m === 'happy' ? 72 : 80}q20 ${m === 'happy' ? 22 : m === 'soft' || m === 'closed' ? 10 : sad ? -11 : 0} 40 0`, L.beard === 'full' ? L.skin : L.lips || L.sh, 6.5);
    if (L.specs) s += `<g fill="none" stroke="${L.specs}" stroke-width="6"><rect x="-66" y="-16" width="52" height="46" rx="18"/><rect x="14" y="-16" width="52" height="46" rx="18"/><path d="M-14 2h28"/></g>`;
    return s;
  }

  // Front-facing head and shoulders.
  const bust = (t, x, y, k, L, m, a = {}) => at(x, y, k, p('-205 470Q-214 210 -60 160H60Q214 210 205 470Z', L.top[0]) + p('-205 470Q-214 210 -160 188Q-150 330 -150 470Z', L.shade) + p('-60 160Q0 226 60 160', L.trim, 13) + (L.drape ? p('-150 184L-60 160Q20 300 196 380L200 470H90Q-60 380 -150 184Z', L.drape) + p('-60 160Q20 300 196 380', L.trim, 9) : '') + rot(a.tilt || 0, 0, 110, front(t, L, m, a)));
  // A small child asleep against a shoulder (origin = child's cheek).
  const child = (x, y, k, { top = '#ffd166', skin = '#f0a070', hair = '#2a1b33', sick = 0 } = {}) => at(x, y, k, p('-34 30Q-66 60 -58 190Q0 220 52 186Q62 70 30 34Z', top) + p('-40 178Q-44 250 -30 286M22 178Q28 250 20 286', skin, 30) + r(-52, -62, 104, 108, skin, 50) + p('-56 6Q-76 -80 0 -84Q74 -80 54 -4Q40 -44 0 -46Q-36 -42 -56 6Z', hair) + o(-46, -68, 19, hair) + r(-62, -62, 20, 10, '#ff5876', 5) + p('-26 4q9 8 18 0M12 4q9 8 18 0', INK, 5) + p(sick ? '-8 28q9 -7 18 0' : '-8 24q9 8 18 0', '#a3294b', 5) + e(-28, 20, 11, 7, sick ? '#ff5a4a' : '#ff8a6a') + e(32, 20, 11, 7, sick ? '#ff5a4a' : '#ff8a6a') + p('-40 90Q10 120 44 84', skin, 24));
  // A child of about eight, front view (origin = face centre). l / rt = hand targets, held = drawn in the right hand.
  const kid = (t, x, y, k, L, m, a = {}) => {
    const l = a.l || [-92, 300], q = a.rt || [92, 300], step = a.walk ? Math.sin(t * 9) * 16 : 0;
    const limb = (sx, h) => p(`${sx} 168Q${(sx + h[0]) / 2 + Math.sign(sx) * 22} ${(168 + h[1]) / 2} ${h[0]} ${h[1]}`, L.skin, 27) + p(`${sx} 168L${mix(sx, h[0], .34) + Math.sign(sx) * 10} ${mix(168, h[1], .34)}`, L.top[1], 42) + o(h[0], h[1], 18, L.skin);
    const legs = a.sit ? p('-62 330H62V396H-62Z', L.legs) + p('-40 390V452M40 390V452', L.skin, 32) + r(-68, 446, 50, 24, INK, 11) + r(18, 446, 50, 24, INK, 11)
      : p(`-36 400V${n(520 - Math.max(0, step))}M36 400V${n(520 - Math.max(0, -step))}`, L.skin, 34) + p('-70 330H70L74 432H8L0 390L-8 432H-74Z', L.legs) + r(-64, n(512 - Math.max(0, step)), 54, 26, INK, 12) + r(10, n(512 - Math.max(0, -step)), 54, 26, INK, 12);
    return at(x, y + (a.walk ? Math.abs(step) * -.3 : 1.4 * Math.sin(t * 2.3)), k, legs + p('-66 142Q0 118 66 142L76 350H-76Z', grad(...L.top)) + p('-26 134Q0 160 26 134', L.trim, 9) + (a.behind || '') + limb(-62, l) + rot(a.tilt || 0, 0, 110, at(0, 8, .94, front(t, L, m, a))) + (a.held ? at(q[0], q[1], 1, a.held) : '') + limb(62, q));
  };
  const door = (x, y, w, h, c, { open = 0, inside = '#1b1540', frame = '#2c1f4a' } = {}) => r(x - 20, y - 20, w + 40, h + 20, frame, 8) + r(x, y, w, h, inside) + p(`${x} ${y}L${x + w * (1 - open * .82)} ${y + open * 46}V${y + h - open * 26}L${x} ${y + h}Z`, c) + (open < .9 ? o(x + w * (1 - open * .82) - 26 * (1 - open * .7), y + h * .54, 11, '#ffca55') : '');

  // ---- props and places --------------------------------------------------
  const clock = (x, y, k, h, m, { face = '#fff1b0', rim = INK, sec } = {}) => at(x, y, k, o(0, 0, 91, rim) + o(0, 0, 80, face) +
    rep(12, j => rot(j * 30, 0, 0, r(-3, -72, 6, 12, '#d45357', 3))) + rot(h * 30 + m / 2, 0, 0, p('0 0V-40', INK, 11)) + rot(m * 6, 0, 0, p('0 0V-58', INK, 7)) +
    (sec == null ? '' : rot(sec * 6, 0, 0, p('0 9V-65', '#ff5876', 3))) + o(0, 0, 8, '#ff5876'));
  const palm = (x, y, k, c, sway = 0) => at(x, y, k, p('0 0Q-50 100 -23 370h21Q-40 130 0 0', c) + rot(sway, 0, 0, rep(7, j => rot(j * 40 - 118, 0, 0, p('0 0Q42 -92 143 -49Q109 -52 87 -37L84 -46 79 -35 63 -30 61 -41 54 -25Q29 -20 0 0', c)))));
  const rain = (t, x, y, w, h, k = 40, c = '#bce3ff', a = .5) => op(a, rep(k, j => { const s = rnd(j + 3), v = 900 + rnd(j * 3) * 400; const yy = (rnd(j * 7) * h + t * v) % h; return p(`${n(x + (s * w - yy * .2 + w) % w)} ${n(y + yy)}l-9 ${n(26 + s * 26)}`, c, 3); }));
  const stars = (x, y, w, h, k = 30, c = '#fff1b0', t = 0) => rep(k, j => op(.45 + .4 * Math.sin(t * 1.4 + j * 2.1), o(x + rnd(j * 3.3) * w, y + rnd(j * 5.7) * h, 1.8 + rnd(j) * 2.6, c)));
  const moon = (x, y, q, c = '#fff1b0', cut) => glow(x, y, q * 3.4, c, .34) + o(x, y, q, c) + (cut ? o(x + q * .38, y - q * .24, q * .84, cut) : '');
  const windowBox = (x, y, w, h, view, frame = INK, bars = 1) => r(x - 18, y - 18, w + 36, h + 36, frame, 22) + clip(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`, view) +
    (bars ? rep(bars, i => r(x + w * (i + 1) / (bars + 1) - 5, y, 10, h, frame)) : '') + r(x - 36, y + h + 12, w + 72, 22, frame, 8);
  const sofa = (x, y, w, c = ['#312254', '#49417b', '#615296']) => r(x, y, w, 420, c[0], 84) + r(x + 22, y + 20, w - 44, 330, c[1], 70) + r(x + 30, y + 236, w - 60, 156, c[2], 46) + r(x - 44, y + 150, 134, 310, c[0], 46) + r(x + w - 90, y + 150, 134, 310, c[0], 46);
  const phone = (k = 1, lit = '#fff1b0', back) => at(0, 0, k, r(-31, -78, 62, 116, INK, 12) + (back ? r(-26, -73, 52, 106, back, 9) + o(-12, -58, 7, INK) : r(-25, -71, 50, 102, lit, 7)));
  const cup = (x, y, k, c = '#fff1b0', t) => at(x, y, k, (t == null ? '' : rep(2, i => op(.4 * Math.sin(((t * .5 + i * .5) % 1) * Math.PI), p(`${-10 + i * 20} ${n(-62 - ((t * .5 + i * .5) % 1) * 60)}q10 -18 0 -36`, '#fff8e8', 6)))) + p('-32 -50H32L25 0Q0 9 -25 0Z', c) + e(0, -50, 32, 8, '#a45a36') + p('31 -40q26 4 -3 28', c, 8));
  const bulb = (x, y, len, c = '#ffd27a', a = .5) => glow(x, y + len + 30, 430, c, a) + p(`${x} ${y}V${y + len}`, INK, 6) + p(`${x - 52} ${y + len + 34}Q${x - 44} ${y + len} ${x} ${y + len}Q${x + 44} ${y + len} ${x + 52} ${y + len + 34}Z`, INK) + o(x, y + len + 36, 21, '#fff6cf');
  const shadeAll = (c, a) => op(a, r(0, 0, 1080, 1920, c));
  const low = (a = .5, c = '#150e38') => { const id = 'g' + (uid++); defs += `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${c}" stop-opacity="0"/><stop offset=".42" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="${a * .45}"/></linearGradient>`; return r(0, 1130, 1080, 790, `url(#${id})`); };
  const cam = (k, x, y, s) => g(`translate(${n(540 - x * k)} ${n(860 - y * k)}) scale(${k})`, s);   // look at (x,y), zoom k

  // ---- captions + player -------------------------------------------------
  const CX = 495;
  // Break a caption into n lines of the most even width.
  const cache = {};
  function wrap(lines) {
    const fit = ls => Math.min(58, ...ls.map(l => 58 * 800 / width(l, 58)));
    const key = lines.join('|');
    if (cache[key]) return cache[key];
    let best = lines;
    for (let n = lines.length + 1; fit(best) < 52 && n <= 3; n++) {
      const words = lines.join(' ').split(' '), all = [];
      const cut = (from, left, acc) => {
        if (left === 1) return all.push([...acc, words.slice(from).join(' ')]);
        for (let i = from + 1; i <= words.length - left + 1; i++) cut(i, left - 1, [...acc, words.slice(from, i).join(' ')]);
      };
      if (words.length >= n) cut(0, n, []);
      const widest = ls => Math.max(...ls.map(l => width(l, 58)));
      for (const c of all) if (fit(c) > fit(best) + .5 || (c.length === best.length && fit(c) > fit(best) - .5 && widest(c) < widest(best) - 1)) best = c;
    }
    return (cache[key] = best);
  }
  function caption(cap, t) {
    if (!cap) return '';
    const lines = wrap(cap.lines), a = S(t, cap.start - .06, cap.start + .06), size = Math.min(58, ...lines.map(l => 58 * 800 / width(l, 58)));
    const y0 = [1412, 1376, 1312][lines.length - 1];
    return op(a, lines.map((l, i) => text(CX, y0 + i * 74, l, size, '#ffffff', { stroke: '#120b30', sw: 15 })).join(''));
  }
  function mount(data, render) {
    const svg = document.getElementById('stage');
    const cues = Object.fromEntries(data.lines.map(l => [l.id, l]));
    const lip = t => data.env[Math.floor(t * 30)] || 0;
    const frame = (t, caps = true, guide = false) => {
      uid = 0; defs = '';
      const body = render(t, cues, lip) || '';
      let cap = null;
      data.caps.forEach((c, i) => { const next = data.caps[i + 1]; if (t >= c.start - .05 && t < (next ? Math.min(next.start - .05, c.end + .35) : c.end + .35)) cap = c; });
      const over = caps ? caption(cap, t) : '';
      const zone = guide ? `<path d="M0 0H1080V1920H0ZM70 220V1480H920V220Z" fill="#ff3b5c" fill-opacity=".22" fill-rule="evenodd"/><rect x="70" y="220" width="850" height="1260" fill="none" stroke="#4ade80" stroke-width="4"/>` : '';
      svg.innerHTML = `<defs>${defs}</defs>${body}${over}${zone}`;
    };
    window.KNITTER = { duration: data.duration, frame, ready: false, caps: data.caps, cues };
    document.fonts.load('900 40px KnitterML', 'അA1').then(() => document.fonts.ready).then(() => { frame(0); window.KNITTER.ready = true; });
  }
  /** One whole drawing with its own gradients and clips. Call grad, glow and clip only inside `draw`. */
  const page = draw => { uid = 0; defs = ''; const body = draw(); return `<defs>${defs}</defs>${body}`; };
  window.K = { page, n, clamp, ease, S, hump, mix, rnd, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, width, text, chip, bubble, LOOKS, person, front, bust, child, kid, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, shadeAll, low, cam, hand, mount, CX };
})();
