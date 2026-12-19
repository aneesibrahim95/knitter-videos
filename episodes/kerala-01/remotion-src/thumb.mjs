import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const be = process.env.BE;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.tsx'});
const composition = await selectComposition({serveUrl, id: 'Thumb', browserExecutable: be});
await renderStill({serveUrl, composition, frame: 0, output: 'stills/thumb.png', browserExecutable: be});
