import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const be = process.env.BE;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/thumbindex.tsx', publicDir: process.cwd() + '/public'});
for (const id of process.argv.slice(2)) {
  const composition = await selectComposition({serveUrl, id, browserExecutable: be});
  await renderStill({serveUrl, composition, frame: 0, output: `thumbs/${id}.png`, browserExecutable: be});
  await renderStill({serveUrl, composition, frame: 0, output: `thumbs/${id}_4k.jpeg`, imageFormat: 'jpeg', jpegQuality: 92, scale: 2, browserExecutable: be});
}
console.log('ok');
