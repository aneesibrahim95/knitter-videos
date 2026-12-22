// Loose props drawn in the hook's flat style.
import {kit, el, set, lerp} from './cast.js';
const {NAVY, CREAM, SKIN, INK, TEAL, RED} = kit;
const r = n => Math.round(n * 100) / 100;

export const dome = `<path d="M-167 -18A167 147 0 0 1 167 -18Z" fill="#99d5e6"/><path d="M-120 -49Q-97 -100 -46 -113" stroke="${CREAM}" stroke-width="13" fill="none"/><circle cy="-175" r="18" fill="${NAVY}"/>`;
export const tray = `<path d="M-211 0H211" stroke="${NAVY}" stroke-width="24" fill="none"/>`;
export const dish = `<path d="M-120 -14Q-96 -92 0 -96Q98 -92 120 -14Z" fill="#ffcc79"/><path d="M-70 -60l14 -9M-22 -78l16 5M34 -70l14 -10M66 -44l13 6M-10 -44l16 -4M-60 -30l15 5" stroke="${RED}" stroke-width="9"/><path d="M4 -98Q20 -140 56 -138Q50 -104 4 -98Z" fill="${TEAL}"/><ellipse cy="-10" rx="150" ry="13" fill="${CREAM}"/>`;
export const machine = `<path d="M0 0H145L209 148H0ZM35 0V-97H225L184 0M0 149V183H231" fill="none" stroke="${NAVY}" stroke-width="19"/><path d="M-8 148H106" stroke="${RED}" stroke-width="25"/><path d="M114 149L176 8" stroke="${TEAL}" stroke-width="16"/>`;
export const coconut = `<ellipse rx="43" ry="45" fill="#208363"/><path d="M-35 19Q-53 -39 4 -45Q29 -42 39 -15Q-11 -39 -35 19" fill="#7fc955"/><ellipse cx="14" cy="-37" rx="10" ry="5" fill="${TEAL}"/>`;
export const surgical = `<path d="M10 40L-52 12M16 82L-56 40" stroke="${CREAM}" stroke-width="6" fill="none"/><path d="M8 34Q62 16 114 34L106 88Q62 118 14 90Z" fill="#a0e6ff"/><path d="M20 54Q62 42 104 54M20 72Q62 62 102 72" stroke="#63c8fa" stroke-width="6" fill="none"/>`;
export const glass = `<ellipse cx="-12" rx="52" ry="10" fill="#ac654f"/><path d="M-32 -101H32L23 -4Q0 7 -23 -4Z" fill="#caf7ed"/><path d="M-28 -80H28L20 -9Q0 -4 -20 -9Z" fill="#ad452b"/><path d="M-9 -76H28L20 -9H-3Z" fill="#d4713a"/><ellipse cy="-80" rx="28" ry="6" fill="#ffe9b1"/><ellipse cy="-101" rx="33" ry="5" fill="${CREAM}"/><path d="M-21 -91L-16 -25" stroke="${CREAM}" stroke-width="4"/>`;

// Wall clock; the hands follow `hour`.
export function clock(parent, x, y, s = 1) {
  const g = kit.add(parent, `<circle r="82" fill="${CREAM}" stroke="${NAVY}" stroke-width="11"/>${kit.range(0, 11).map(i => `<path d="M0 -66V-${i % 3 ? 60 : 53}" stroke="${NAVY}" stroke-width="6" transform="rotate(${i * 30})"/>`).join('')}
    <path d="M0 6V-34" stroke="${NAVY}" stroke-width="11"/><path d="M0 8V-52" stroke="${RED}" stroke-width="7"/><circle r="8" fill="${NAVY}"/>`, {transform: `translate(${x} ${y}) scale(${s})`});
  const [h, m] = [...g.children].slice(-3, -1);
  return hour => { set(h, 'transform', `rotate(${r(hour * 30)})`); set(m, 'transform', `rotate(${r(hour * 360)})`); };
}

// A hand reaching into a table-top shot from the right or, mirrored, from the left.
export function reach(parent, {left = false, pen = false} = {}) {
  const g = kit.add(parent, `<path d="M1290 915L240 90L96 0" stroke="${SKIN}" stroke-width="88" fill="none"/>${pen
    ? `<g transform="scale(1.02)"><path d="M0 0L32 -18L18 -30Z" fill="${INK}"/><path d="M27 -26L168 -166" stroke="${NAVY}" stroke-width="22"/><path d="M125 -123L137 -135" stroke="#ffcc79" stroke-width="25"/></g><path d="M127 22L58 -40L38 -30M92 14L46 -4" stroke="${SKIN}" stroke-width="30" fill="none"/>`
    : `<path d="M112 14L14 -8" stroke="${SKIN}" stroke-width="31" fill="none"/><path d="M118 -8L54 -58M104 26L46 22" stroke="${SKIN}" stroke-width="33" fill="none"/>`}`);
  return (x, y, turn = 0) => set(g, 'transform', `translate(${r(x)} ${r(y)}) scale(${left ? -1 : 1} 1) rotate(${r(turn)})`);
}

export const text = (x, y, size, str, fill = NAVY, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-family="Noto Sans Malayalam" font-weight="900">${str}</text>`;

// Reveal a group left to right, like ink going down.
let clips = 0;
export function ink(svg, node, x, y, w, h) {
  const id = `ink${clips++}`, c = el('clipPath', {id}), q = el('rect', {x, y, height: h, width: 0});
  c.append(q); svg.querySelector('defs').append(c); set(node, 'clip-path', `url(#${id})`);
  return p => { set(q, 'width', r(w * p)); return lerp(x, x + w, p); };
}

// The hook's hand-held phone, with any screen (302 x 545, origin at the screen's top centre).
export function phone(parent, screen) {
  const g = kit.add(parent, `
    <path fill="#ae4945" d="M-156 796L-194 557Q-225 449 -197 343L-137 283L140 295L190 503L141 784Z"/>
    <path fill="${SKIN}" d="M-155 847L-187 557Q-213 435 -188 371L-147 324H140L156 667L139 850Z"/>
    <rect x="-167" width="334" height="595" rx="48" fill="${INK}"/><rect x="-152" y="15" width="304" height="559" rx="35" fill="${CREAM}"/>
    <g class="screen" transform="translate(0 15)">${screen}</g><rect x="-46" y="24" width="92" height="12" rx="6" fill="${INK}"/>
    <path d="M-166 377L-129 310M167 315L148 321M171 367L146 376M170 422L145 432" stroke="${SKIN}" stroke-width="42" fill="none"/>`);
  return Object.assign((x, y, turn, s = 1) => set(g, 'transform', `translate(${r(x)} ${r(y)}) rotate(${r(turn)}) scale(${s})`), {node: g, screen: g.querySelector('.screen')});
}
// Chat bubble inside a phone.
export const chat = (x, y, w, mine, body) => `<g class="msg"><path d="${mine ? `M${x + w - 24} ${y + 52}l30 14l-10 -26` : `M${x + 24} ${y + 52}l-30 14l10 -26`}Z" fill="${mine ? '#50e8f0' : '#a0e6ff'}"/><rect x="${x}" y="${y}" width="${w}" height="62" rx="20" fill="${mine ? '#50e8f0' : '#a0e6ff'}"/>${body}</g>`;

export const icon = (x, y, s, fill) => `<g class="who" transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cy="-15" r="12"/><path d="M-20 24Q-21 1 0 1Q21 1 20 24Z"/></g>`;
export const card = (x, y, w, h, body = '') => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="24" fill="${CREAM}"/>${body}</g>`;

// A balance whose beam follows `tip` degrees (positive = right pan down).
export function balance(parent, x, y, s = 1) {
  const g = kit.add(parent, `<path d="M0 0V-250" stroke="${NAVY}" stroke-width="20"/><path d="M-92 0H92" stroke="${NAVY}" stroke-width="26"/><g class="beam"><path d="M-210 -250H210" stroke="${NAVY}" stroke-width="16"/></g><circle cy="-250" r="16" fill="#ffcc79"/><g class="pan"></g><g class="pan"></g>`, {transform: `translate(${x} ${y}) scale(${s})`});
  const pans = [...g.querySelectorAll('.pan')].map(n => ({holder: kit.add(n, ''), dish: kit.add(n, `<path d="M0 0L-78 118M0 0L78 118" stroke="${NAVY}" stroke-width="5"/><path d="M-96 118H96Q74 168 0 168Q-74 168 -96 118Z" fill="#fa814f"/>`)}));
  return {node: g, left: pans[0].holder, right: pans[1].holder, tip: a => {
    const q = a * Math.PI / 180;
    set(g.querySelector('.beam'), 'transform', `rotate(${r(a)} 0 -250)`);
    [-1, 1].forEach((k, i) => set(pans[i].holder.parentNode, 'transform', `translate(${r(k * 210 * Math.cos(q))} ${r(-250 + k * 210 * Math.sin(q))})`));
  }};
}

// The leaning palm trunk and the climber's gear.
export const trunkX = y => 640 + (720 - y) ** 2 / 9100;
export const clamp = `<path d="M0 6L46 -4" stroke="${NAVY}" stroke-width="11"/><path d="M40 -16V12" stroke="${RED}" stroke-width="13"/>`;
export const trunk = parent => kit.add(parent, `<path d="M640 720Q646 360 700 -20" stroke="#9c6a55" stroke-width="62" fill="none"/><path d="M660 720Q666 360 718 -20" stroke="#7d4f49" stroke-width="18" fill="none"/>` +
  kit.range(0, 11).map(i => { const y = 690 - i * 62, x = trunkX(y); return `<path d="M${x - 30} ${y}Q${x} ${y + 14} ${x + 30} ${y - 2}" stroke="#7d4f49" stroke-width="7" fill="none"/>`; }).join(''));
export function climbing(person) { // foot clamps instead of a ground shadow
  person.root.querySelector('ellipse').remove();
  kit.add(person.root, `<path d="M-34 2H104" stroke="${NAVY}" stroke-width="11"/><path d="M70 2H118" stroke="${RED}" stroke-width="15"/>`);
}
