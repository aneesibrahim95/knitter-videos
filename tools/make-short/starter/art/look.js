// The look of THIS Short only: palette, people, places, caption style. Write it new. Do not copy another Short's.
// K (episodes/shorts/native-v2/kit.js) gives plain shapes: K.r rectangle, K.e ellipse, K.o circle, K.p path, K.text, K.at, K.rot,
// K.clip, K.grad, K.glow, K.S (ease from 0 to 1 between two times). K.person, K.sofa and the other ready-made figures are the look
// of the first 35 Shorts: use them only if the plan says look = flat-vector-kit.
const INKS = { back: '#ffffff', line: '#111111' };

// false = no captions drawn (the voice still gets an .srt), a function (phrase, t) => svg, or settings:
// x, y (baseline of the last line), size, color, anchor 'middle' or 'start', max width, stroke colour, plate colour, round.
const CAPTION = { y: 1400, size: 56, color: INKS.line };

// Optional: your own phrase breaks for a line, e.g. { a_01: 'first part|second part' }.
const PHRASES = {};
