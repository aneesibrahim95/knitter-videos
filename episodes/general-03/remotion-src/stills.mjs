// usage: node stills.mjs <projectDir> <comp> <outDir> <frame1,frame2,...>
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [proj, comp, out, framesArg] = process.argv.slice(2);
const be = process.env.BE;
const serveUrl = await bundle({entryPoint: path.join(proj, 'src/index.tsx')});
const composition = await selectComposition({serveUrl, id: comp, browserExecutable: be});
for (const f of framesArg.split(',').map(Number)) {
  await renderStill({serveUrl, composition, frame: f, output: path.join(out, `f${String(f).padStart(6, '0')}.png`), browserExecutable: be, scale: 0.5});
  process.stdout.write(f + ' ');
}
