import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const be = process.env.BE;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.tsx'});
const composition = await selectComposition({serveUrl, id: 'Frames', browserExecutable: be});
for (const fr of [0,1,2]) { await renderStill({serveUrl, composition, frame: fr, output: `stills/frame${fr}.png`, browserExecutable: be}); }
