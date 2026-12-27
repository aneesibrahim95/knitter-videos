// Shots in order: [id of the first line it shows, name, draw(t, cues, lip, sinceShotStart) => svg]. Never type a time for a line; use cues.a_01.start.
// lip('a_01') is how open the mouth is while that line is spoken. Give each character's line to the right mouth.
const SHOTS = [
  // ['a_01', 'opening', (t, c, lip, u) => K.r(0, 0, 1080, 1920, INKS.back)],
];
const TAIL = 1.5;  // seconds of picture after the last word

// Stills to get the look approved before there is a voice: { name: () => svg }
const BOARDS = {};
