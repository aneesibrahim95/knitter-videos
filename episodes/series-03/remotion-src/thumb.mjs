import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const be = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.tsx'});
const composition = await selectComposition({serveUrl, id: 'Thumb', browserExecutable: be});
await renderStill({serveUrl, composition, frame: 0, output: 'out/thumb_1280.png', browserExecutable: be});
await renderStill({serveUrl, composition, frame: 0, output: 'out/thumb_3840.jpg', imageFormat: 'jpeg', jpegQuality: 92, scale: 3, browserExecutable: be});
console.log('ok');
