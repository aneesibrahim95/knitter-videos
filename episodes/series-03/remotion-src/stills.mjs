import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const be = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const [tf, outdir, ...ids] = process.argv.slice(2);
const tm = JSON.parse(fs.readFileSync(tf));
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.tsx'});
const composition = await selectComposition({serveUrl, id: 'S03', browserExecutable: be, inputProps: {tm}});
fs.mkdirSync(outdir, {recursive: true});
const keys = ids.length ? ids : Object.keys(tm).filter((k) => k !== 'end');
const mid = process.env.MID === '1';
for (const k of keys) {
  const i = keys.indexOf(k); const nx = i + 1 < keys.length ? tm[keys[i + 1]].start : tm.end; const fr2 = mid ? Math.round(((tm[k].start + nx) / 2) * 30) : null;
  const frame = fr2 ?? Math.min(composition.durationInFrames - 1, Math.round((tm[k].start + Math.min(1.5, tm[k].dur * 0.8)) * 30));
  await renderStill({serveUrl, composition, frame, output: `${outdir}/${k}.jpg`, imageFormat: 'jpeg', jpegQuality: 70, browserExecutable: be, inputProps: {tm}, scale: 0.5});
}
console.log('done', keys.length);
