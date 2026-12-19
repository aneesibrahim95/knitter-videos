// Render a Remotion composition on AWS Lambda from the cloud container.
// Run from a Remotion project folder that has @remotion/lambda installed (same version as remotion).
// Needs env REMOTION_AWS_ACCESS_KEY_ID and REMOTION_AWS_SECRET_ACCESS_KEY.
// Usage: node lambda-render.mjs <entry src/index.tsx> <compositionId> <out.mp4> [siteName] [propsJsonFile]
import {deployFunction, deploySite, getOrCreateBucket, getFunctions, renderMediaOnLambda, getRenderProgress, downloadMedia} from '@remotion/lambda';
import fs from 'fs';
import path from 'path';
const region = process.env.REMOTION_AWS_REGION || 'us-east-1';
const [entry, compId, out, siteName = compId.toLowerCase(), propsFile] = process.argv.slice(2);
const inputProps = propsFile ? JSON.parse(fs.readFileSync(propsFile, 'utf8')) : {};
const t0 = Date.now(); const s = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';

let fns = await getFunctions({region, compatibleOnly: true});
if (!fns.length) {
  console.log('deploying function…');
  await deployFunction({region, timeoutInSeconds: 900, memorySizeInMb: 3009, diskSizeInMb: 4096, createCloudWatchLogGroup: true});
  fns = await getFunctions({region, compatibleOnly: true});
}
const functionName = fns[0].functionName;
const {bucketName} = await getOrCreateBucket({region});
console.log('deploying site…', s());
const {serveUrl} = await deploySite({region, bucketName, entryPoint: path.resolve(entry), siteName});
console.log('site', serveUrl, s());
const {renderId} = await renderMediaOnLambda({region, functionName, serveUrl, composition: compId, inputProps, codec: 'h264', crf: 20, muted: true,
  framesPerLambda: Number(process.env.FPL || 0) || undefined, privacy: 'private', downloadBehavior: {type: 'download', fileName: null}});
console.log('render', renderId, s());
for (;;) {
  await new Promise((r) => setTimeout(r, 5000));
  const p = await getRenderProgress({renderId, bucketName, functionName, region});
  if (p.fatalErrorEncountered) { console.error(JSON.stringify(p.errors, null, 1)); process.exit(1); }
  console.log(`${(p.overallProgress * 100).toFixed(0)}%  lambdas=${p.lambdasInvoked}  cost=${p.costs.displayCost}  ${s()}`);
  if (p.done) break;
}
await downloadMedia({bucketName, renderId, region, outPath: out});
console.log('done', out, s());
