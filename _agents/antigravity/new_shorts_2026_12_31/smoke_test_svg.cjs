// Pure JS evaluation smoke check (NO Playwright / NO rendering) across ALL 30 Shorts.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../../..');
const SLUGS = [
  'short-kerala-special_three-masks','short-pravasi-01_one-minute-forty','short-pravasi-02_tap-running','short-pravasi-03_father-in-phone','short-pravasi-04_last-page-notebook',
  'short-pravasi-05_when-going-back','short-pravasi-06_typing-vanished','short-pravasi-07_new-churidar','short-kerala-04_forty-thousand','short-general-22_thumb-over-send',
  'short-kerala-special_spotlight-tshirt','short-pravasi-01_group-photo-sting','short-pravasi-02_eight-people-lonely','short-pravasi-03_dad-as-threat','short-pravasi-04_three-hundred-medicine',
  'short-pravasi-05_mustard-jar-fight','short-pravasi-06_last-seen-trap','short-pravasi-07_rainy-auto-rumour','short-kerala-04_upper-floor-cost','short-general-22_who-hurts-longer',
  'short-kerala-special_wedding-question','short-pravasi-01_change-the-question','short-pravasi-02_just-listen','short-pravasi-03_broken-toy-car','short-pravasi-04_three-meanings-money',
  'short-pravasi-05_layoff-confession','short-pravasi-06_six-bed-room','short-pravasi-07_omanachechi-confession','short-kerala-04_one-nail-23-calendars','short-general-22_ask-twice-chai',
];
let bad = 0;
for (const slug of SLUGS) {
  const art = path.join(ROOT, 'episodes', slug, 'art');
  const mockK = {
    S: (t, a, b) => Math.max(0, Math.min(1, (t - a) / Math.max(0.001, b - a))),
    width: (s, size) => String(s).length * size * 0.52,
    text: (x, y, s) => `<text x="${x}" y="${y}">${s}</text>`,
    r: () => '', e: () => '', o: () => '', p: () => '',
  };
  const code = ['look.js', 'scenes.js', 'thumb.js'].map(f => fs.readFileSync(path.join(art, f), 'utf8')).join('\n;\n')
    + `\n;(() => {
      const errs = [];
      for (const [k, fn] of Object.entries(BOARDS)) { const s = fn(); if (/NaN|undefined/.test(s)) errs.push('BOARD ' + k); }
      for (const [k, fn] of Object.entries(COVERS)) { const s = fn(); if (/NaN|undefined/.test(s)) errs.push('COVER ' + k); }
      for (const [id, name, fn] of SHOTS) { const s = fn(1.5, {}, () => 0.4, 0.8); if (/NaN|undefined/.test(s)) errs.push('SHOT ' + name); }
      return errs;
    })()`;
  try {
    const errs = vm.runInNewContext(code, { K: mockK, Math, String, Number, Object, Array });
    if (errs.length) { console.log('FAIL', slug, errs); bad++; }
  } catch (e) { console.log('THROW', slug, e.message); bad++; }
}
console.log(`TESTED ${SLUGS.length} SHORTS, BAD=${bad}`);
process.exit(bad ? 1 : 0);
