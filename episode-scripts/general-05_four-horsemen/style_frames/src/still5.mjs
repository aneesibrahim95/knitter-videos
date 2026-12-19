import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const be = process.env.BE;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src5/index.tsx'});
for (const id of process.argv.slice(2)) {
  const composition = await selectComposition({serveUrl, id, browserExecutable: be});
  await renderStill({serveUrl, composition, frame: 0, output: `out5/${id}.png`, browserExecutable: be});
  console.log(id);
}
