// Performance for h_01-h_05. Times are seconds from the shot's own start, placed on the spoken words.
import {key, wave, blink, talk, coast, steam, figure, asha, friend, watchers, camera, byD, el, set, group, clamp} from './rig.js';
const {MOUTH} = figure, {LIPS, BROWS} = asha;
const fig = (svg, name, n = 0) => figure([...svg.querySelectorAll(`[data-figure="${name}"]`)][n]);
const breathe = (t, p) => .9 * wave(t, .3, p);

function h_01(svg) {
  const sea = coast(svg), cam = camera(svg);
  const reader = fig(svg, 'asha'), young = fig(svg, 'customer'), elder = fig(svg, 'older');
  const awning = [...svg.querySelectorAll('rect[y="-25"]')].map(n => [n, +n.getAttribute('x')]);
  // Steam over the two glasses on the counter and table.
  const wisps = [[136, 312], [765, 390]].map(([x, y]) => {
    const n = el('path', {fill: 'none', stroke: '#fff9ea', 'stroke-width': 4, opacity: .7});
    byD(svg, 'M0 485').parentNode.append(n);
    return [n, x, y];
  });
  return (t, T) => {
    sea(t, T);
    awning.forEach(([n], i) => set(n, 'height', 89 + 3.5 * wave(T, .4, i * .55)));
    wisps.forEach(([n, x, y], k) => set(n, 'd', Array.from({length: 8}, (_, i) =>
      `${i ? 'L' : 'M'}${(x + (2 + i * .7) * wave(T, .55, k * 2 - i * .7)).toFixed(1)} ${y - i * 4.4}`).join('')));
    // He tells them something true. She stops reading to listen. The older man weighs it.
    young({bob: breathe(t, 0), say: talk(t, [[.15, 3.1], [3.7, 6.6]], 1), shut: blink(t, [1.9, 4.6]),
      nod: key(t, [[0, 0], [.6, 4], [1.5, -5], [2.4, 3], [3.4, 0], [4.2, -4], [5.2, 4], [6.6, 0]]),
      lean: key(t, [[0, 0], [1.4, 2.5], [3.4, 0], [4.4, 3], [6.8, 1]]),
      hand: key(t, [[0, [0, 0]], [.5, [0, 0]], [1.2, [10, -15]], [2, [2, -4]], [2.6, [12, -13]], [3.4, [0, 0]], [4.1, [12, -17]], [4.7, [2, -4]], [5.3, [11, -14]], [6.4, [0, 0]]]),
      brow: key(t, [[.9, 0], [1.4, 2.5], [3.2, 0], [4, 3], [6.4, 0]])});
    elder({bob: breathe(t, 2), shut: blink(t, [1.1, 3.35, 6.1]),
      nod: key(t, [[2.2, 0], [2.5, 8], [2.8, 0], [3.1, 7], [3.45, 0], [5.4, 0], [5.8, 9], [6.4, 4]]),
      mood: key(t, [[4.4, MOUTH.smile], [5.6, MOUTH.flat]]), brow: key(t, [[1.9, 0], [2.3, 2], [5, 2], [5.6, -1]]),
      hand: key(t, [[3.4, [0, 0]], [4.1, [-3, -5]], [4.7, [0, 0]]])});
    reader({bob: breathe(t, 4), flip: clamp((t - .35) / .75) || -1,
      shut: Math.max(blink(t, [2.05, 5]), key(t, [[0, .25], [2, .25], [2.3, 0]])),
      nod: key(t, [[0, 11], [2, 11], [2.55, -3], [4.8, -3], [5.6, 2]]),
      look: key(t, [[0, [-2, 3]], [2, [-2, 3]], [2.4, [1.6, 0]]]), brow: key(t, [[2, 0], [2.5, 3], [4.4, 1], [5.2, 3]]),
      mood: key(t, [[2, MOUTH.smile], [2.6, MOUTH.flat], [4.2, MOUTH.flat], [5.4, MOUTH.frown]]),
      hand: key(t, [[2, [0, 0]], [2.7, [-3, 8]]]), lean: key(t, [[2, 0], [2.7, 1.5]])});
    cam(key(t, [[0, 640], [2.8, 640], [5.2, 598]]), key(t, [[0, 360], [2.8, 360], [5.2, 404]]), key(t, [[0, 1], [2.8, 1], [5.2, 1.34]]));
  };
}

function h_02(svg) {
  const sea = coast(svg), mist = steam(svg), cam = camera(svg);
  const a = asha(svg.querySelector('g[data-look="A"]')), f = friend(svg.querySelector('g[data-look="C"]'));
  return (t, T) => {
    sea(t, T); mist(T);
    // Three small changes of face: laughing with a friend, quiet at home, composed outside.
    a({y: 1.6 * wave(t, .3), sway: .7 * wave(t, .3, 1), shut: Math.max(blink(t, [1.32, 2.42, 3.9]), key(t, [[.2, 0], [.45, .3], [.95, .3], [1.2, 0]])),
      say: talk(t, [[.1, .95]], 2) * .8,
      nod: key(t, [[0, 0], [.35, -5], [.7, 1], [1, -3], [1.6, 7], [2.3, 7], [2.75, -3]]),
      look: key(t, [[0, [2, 0]], [1.3, [2, 0]], [1.6, [-7, 7]], [2.35, [-7, 7]], [2.65, [3, -2]]]),
      lips: key(t, [[0, LIPS.smile], [1.25, LIPS.smile], [1.65, LIPS.flat], [2.4, LIPS.flat], [2.8, LIPS.soft]]),
      brow: key(t, [[0, BROWS.up], [1.2, BROWS.up], [1.65, BROWS.worry], [2.4, BROWS.worry], [2.8, BROWS.rest]]),
      hold: key(t, [[0, [0, 0]], [.3, [0, -4]], [.6, [0, 3]], [.9, [0, 0]], [1.7, [-6, -10]], [2.4, [-6, -10]], [2.9, [0, 10]]]),
      tip: key(t, [[0, 0], [.42, -2], [.7, 1], [1.7, -3], [2.4, -3], [2.9, 1]])});
    f({y: 1.6 * wave(t, .27, 2), say: talk(t, [[0, .5], [.75, 1.3]], 4), shut: blink(t, [1.05, 3.2]),
      nod: key(t, [[0, 0], [.35, 4], [.8, -4], [1.3, 1], [1.8, 5], [2.5, 5], [3, -2]]),
      look: key(t, [[1.4, [0, 0]], [1.75, [3, 5]], [2.5, [3, 5]], [2.9, [4, -1]]]), brow: key(t, [[0, 6], [1.1, 6], [1.7, 0], [2.9, 4]]),
      tap: key(t, [[0, -8], [.35, 0], [.55, -5], [.75, 0], [1.4, 0], [1.9, 9]])});
    cam(640, 360, 1);
  };
}

function h_03(svg) {
  const sea = coast(svg), cam = camera(svg);
  const elderL = fig(svg, 'older', 0), reader = fig(svg, 'asha'), young = fig(svg, 'customer'), elderR = fig(svg, 'older', 1);
  const nut = [...svg.querySelectorAll('g[transform^="translate(370 658)"]')][0];
  const shadow = nut.firstElementChild, shell = group([...nut.children].slice(1));
  return (t, T) => {
    sea(t, T);
    // A coconut lands as his name is spoken: drop, two bounces, a short roll.
    const y = key(t, [[0, -560], [.05, -560]]) * (t < .42 ? 1 - (Math.max(0, t - .05) / .37) ** 2 : 0) -
      (t > .42 && t < .8 ? 74 * Math.sin((t - .42) / .38 * Math.PI) : 0) - (t > .8 && t < 1.04 ? 20 * Math.sin((t - .8) / .24 * Math.PI) : 0);
    const roll = key(t, [[.42, -34], [1.7, 0]]);
    set(shell, 'transform', `translate(${roll} ${y.toFixed(1)}) rotate(${(roll * 1.6).toFixed(1)})`);
    set(shadow, 'transform', `translate(${roll} 0)`); set(shadow, 'opacity', clamp(1 + y / 420).toFixed(2));
    const startle = key(t, [[.42, 0], [.6, 1], [1.5, 1], [2.1, 0]]);
    elderL({bob: breathe(t, 1), shut: blink(t, [2.3, 5.1]), mood: key(t, [[2, MOUTH.flat], [2.8, MOUTH.smile]]),
      nod: 10 * startle + key(t, [[2.6, 0], [2.9, 7], [3.2, 0], [3.5, 6], [3.9, 0]]), look: [startle * -1, startle * 2], brow: 3 * startle,
      say: talk(t, [[3.1, 4.8]], 3)});
    reader({bob: breathe(t, 3), shut: blink(t, [1.2, 3.8]), nod: 9 * startle + key(t, [[3.2, 0], [3.7, -5], [4.8, 3]]), brow: 3 * startle,
      look: [startle * 1.5, startle * 2], sip: key(t, [[4.9, 0], [5.4, 1], [6.1, 1], [6.6, 0]])});
    young({bob: breathe(t, 0), say: talk(t, [[1.7, 3.2], [3.6, 5.9]], 1), shut: blink(t, [1.6, 4.2]),
      nod: -7 * startle + key(t, [[2, 0], [2.5, -5], [3.4, 3], [4.4, -5], [5.6, 2]]), look: [-3 * startle, startle], lean: key(t, [[1.6, 0], [2.4, 2.5], [5.6, 0]]),
      point: key(t, [[1.4, 34], [1.9, -12], [2.5, 12], [3, -16], [3.7, 10], [4.4, -20], [5.2, 6], [6, 30]]), brow: key(t, [[2, 0], [2.6, 3], [5.6, 0]])});
    elderR({bob: breathe(t, 2), shut: blink(t, [.9, 3.1, 5.8]), nod: 8 * startle + key(t, [[4.2, 0], [4.5, 8], [4.8, 0], [5.1, 7], [5.5, 0]]),
      sip: key(t, [[2, 0], [2.6, 1], [3.4, 1], [4, 0]]), look: [startle * 1, startle * 2]});
    cam(key(t, [[1.2, 640], [4.6, 800]]), key(t, [[1.2, 360], [4.6, 392]]), key(t, [[1.2, 1], [4.6, 1.32]]));
  };
}

function h_04(svg) {
  const sea = coast(svg), mist = steam(svg), cam = camera(svg), crowd = watchers(svg);
  const a = asha(svg.querySelector('g[data-look="A"]'));
  const arrive = [2.7, 3.9, 3.2, 4.4, 4.9];
  return (t, T) => {
    sea(t, T); mist(T);
    crowd(arrive.map((s, i) => ({show: key(t, [[s, 0], [s + .7, 1]]), tilt: key(t, [[s, 3], [s + 1, 0], [5.4, 0], [6.6, -3.2]]) + .5 * wave(t, .21, i), x: key(t, [[5.4, 0], [7.6, -16]])})));
    a({y: 1.6 * wave(t, .3), sway: .7 * wave(t, .3, 1), flip: clamp((t - .5) / .85) || -1,
      shut: Math.max(blink(t, [1.75, 3.35, 5.05, 6.6]), key(t, [[1.6, .3], [2, .3], [3.1, .3], [3.3, 0]])),
      nod: key(t, [[0, 8], [3.1, 8], [3.6, -2], [4.7, -2], [5.3, 3], [6.8, 1]]), headX: key(t, [[5.4, 0], [6.4, -7]]),
      look: key(t, [[0, [-14, 8]], [.6, [-14, 8]], [1.3, [-5, 8]], [2.4, [-10, 8]], [3.1, [-10, 8]], [3.4, [3, -1]], [4.5, [3, -1]], [4.65, [1, 2]], [5, [4, -2]], [6, [4, -2]], [6.2, [-12, 7]], [7, [-12, 7]], [7.2, [4, 0]]]),
      wide: key(t, [[3.3, 0], [3.5, 1], [5, .5], [7, .7]]), brow: key(t, [[0, BROWS.rest], [3.2, BROWS.rest], [3.5, BROWS.up], [4.6, BROWS.worry]]),
      lips: key(t, [[0, LIPS.soft], [3.2, LIPS.soft], [3.8, LIPS.flat], [5, LIPS.worry]]),
      hold: key(t, [[0, [0, -6]], [3.1, [0, -6]], [3.7, [0, 12]], [5.2, [0, 12]], [6.4, [-20, -14]]]), tip: key(t, [[3.1, -2], [3.7, 3], [5.2, 3], [6.4, -5]])});
    cam(640, 360, 1);
  };
}

function h_05(svg) {
  const sea = coast(svg), mist = steam(svg), cam = camera(svg), crowd = watchers(svg);
  const a = asha(svg.querySelector('g[data-look="A"]'));
  const wrap = byD(svg, 'M806 720').closest('g[transform="translate(155 15) rotate(0) scale(1 1)"]');
  return (t, T) => {
    sea(t, T); mist(T);
    const press = key(t, [[0, 155], [2.2, 96], [4.8, 80], [7.2, 190], [9.4, 330]]);
    set(wrap, 'transform', `translate(${press.toFixed(1)} 15)`);
    // "Who are they really?" One after another they look away, then thin out.
    crowd([0, 1, 2, 3, 4].map(i => ({show: key(t, [[6.4 + i * .3, 1], [7.6 + i * .3, .25]]), y: -(1 - key(t, [[6.4 + i * .3, 1], [7.6 + i * .3, .25]])) * 110,
      tilt: key(t, [[0, -2], [2, -4], [3.2 + i * .22, -4], [3.7 + i * .22, 4], [5.6, 2]]) + .5 * wave(t, .23, i)})));
    a({y: 2 * wave(t, .32), sway: .6 * wave(t, .3, 1), shut: blink(t, [.9, 2.55, 4.75, 6.95, 8.9]),
      nod: key(t, [[0, 0], [1.4, 3], [2.6, 3], [3.2, -3], [4.7, -3], [5.4, 4], [6.6, 4], [7.4, 1], [8.3, 5], [8.7, 1]]),
      headX: key(t, [[0, 0], [1.8, -8], [3.1, 4], [5.2, 0]]),
      look: key(t, [[0, [2, 0]], [.75, [2, 0]], [.9, [-14, 2]], [1.7, [-14, 2]], [1.85, [3, -1]], [2.8, [3, -1]], [3, [4, -3]], [3.6, [0, 1]], [4, [4, -1]], [4.75, [4, -1]], [4.95, [-11, 7]], [6.8, [-11, 7]], [7.05, [-6, 0]]]),
      wide: key(t, [[0, .6], [2.8, .3], [3.1, 1], [4.7, .4], [6, 0]]),
      brow: key(t, [[0, BROWS.worry], [2.7, BROWS.worry], [3.1, BROWS.up], [4.7, BROWS.up], [5.3, BROWS.worry], [6.8, BROWS.worry], [7.4, BROWS.rest]]),
      lips: key(t, [[0, LIPS.worry], [1.2, LIPS.tight], [2.7, LIPS.worry], [4.8, LIPS.flat], [7, LIPS.flat], [7.8, LIPS.soft]])});
    cam(key(t, [[0, 640], [2.6, 560], [5, 560], [8, 640]]), 330, key(t, [[0, 1], [2.6, 1.1], [5, 1.1], [8, 1]]));
  };
}

export const hook = {h_01, h_02, h_03, h_04, h_05};
