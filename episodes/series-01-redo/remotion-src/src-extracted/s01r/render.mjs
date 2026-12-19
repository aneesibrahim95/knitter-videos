import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const be = process.env.BE; const [a, b, out] = process.argv.slice(2).map((x, i) => (i < 2 ? Number(x) : x));
const tm = JSON.parse(fs.readFileSync('public/timings.json'));
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.tsx'});
const composition = await selectComposition({serveUrl, id: 'S01R', browserExecutable: be, inputProps: {tm}});
const t0 = Date.now();
await renderMedia({serveUrl, composition, codec: 'h264', crf: 20, muted: true, frameRange: [a, Math.min(b, composition.durationInFrames - 1)], outputLocation: out, browserExecutable: be, concurrency: 4, inputProps: {tm},
  onProgress: ({renderedFrames}) => { if (renderedFrames % 300 === 0) console.log(renderedFrames, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }});
console.log('done', out, ((Date.now() - t0) / 1000).toFixed(0));
