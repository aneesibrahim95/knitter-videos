// The people, places, light and captions of THIS Short, drawn in the channel style (design/make-a-short.md section 3 and
// design/channel-style-reference.jpg). The style stays Knitter; the characters, the place and the picture idea are new.
// K (episodes/shorts/native-v2/kit.js) gives plain shapes: K.r rectangle, K.e ellipse, K.o circle, K.p path, K.text, K.at, K.rot,
// K.clip, K.grad, K.glow, K.S (ease from 0 to 1 between two times). K.person, K.sofa and the other ready-made figures are in the
// channel style: use them with new clothes, hair, age and rooms.
const INKS = { back: '#ffffff', line: '#111111' };

// false = no captions drawn (the voice still gets an .srt), a function (phrase, t) => svg, or settings:
// x, y (baseline of the last line), size, color, anchor 'middle' or 'start', max width, stroke colour, plate colour, round.
const CAPTION = { y: 1400, size: 56, color: INKS.line };

// Optional: your own phrase breaks for a line, e.g. { a_01: 'first part|second part' }.
const PHRASES = {};
