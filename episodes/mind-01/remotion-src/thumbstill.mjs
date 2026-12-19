import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const be = process.env.BE;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/thumb.tsx'});
const composition = await selectComposition({serveUrl, id: 'ThumbA', browserExecutable: be});
await renderStill({serveUrl, composition, frame: 0, output: 'thumbA.png', browserExecutable: be});
