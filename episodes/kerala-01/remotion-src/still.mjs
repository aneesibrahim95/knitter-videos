import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const be = process.env.BE; const tm = JSON.parse(fs.readFileSync('public/timings.json'));
const ids = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.tsx'});
const composition = await selectComposition({serveUrl, id: 'K01', browserExecutable: be, inputProps: {tm}});
fs.mkdirSync('stills', {recursive: true});
for (const id of ids) { const [sid, fr] = id.split('@'); const t = tm[sid].start + tm[sid].dur * Number(fr ?? 0.9);
  await renderStill({serveUrl, composition, frame: Math.round(t * 30), output: `stills/${id}.jpg`, imageFormat: 'jpeg', browserExecutable: be, inputProps: {tm}}); }
console.log('ok');
