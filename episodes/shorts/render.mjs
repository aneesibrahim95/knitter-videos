import {bundle} from '@remotion/bundler'; import {renderMedia, selectComposition, renderStill} from '@remotion/renderer'; import fs from 'fs';
const ids = process.argv[2].split(','); const still = process.argv[3];
const serveUrl = await bundle({entryPoint: './src/index.tsx', publicDir: './public'});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
for (const id of ids) {
  const props = JSON.parse(fs.readFileSync(`work/${id}/cues.json`, 'utf8'));
  const comp = await selectComposition({serveUrl, id: 'Short', inputProps: props, browserExecutable});
  if (still) { for (const s of still.split(',')) await renderStill({composition: comp, serveUrl, output: `out/${id}_t${s}.png`, inputProps: props, frame: Math.round(+s * 30), browserExecutable}); continue; }
  const t0 = Date.now();
  await renderMedia({composition: comp, serveUrl, codec: 'h264', outputLocation: `out/knitter-short_${id}.mp4`, inputProps: props, browserExecutable, concurrency: 4, crf: 20, audioBitrate: '192k'});
  console.log(id, 'done', Math.round((Date.now() - t0) / 1000), 's');
}
