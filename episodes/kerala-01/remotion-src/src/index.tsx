import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Video, Props} from './Video';
import {Frames} from './Frames';
import {Thumb} from './Thumb';
import tm from '../public/timings.json';
const meta = ({props}: {props: Props}) => ({durationInFrames: Math.round((props.tm.end as unknown as number) * 30)});
registerRoot(() => <>
  <Composition id="K01" component={Video} defaultProps={{tm: tm as any} as Props} calculateMetadata={meta} fps={30} width={1920} height={1080} />
  <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
  <Composition id="Frames" component={Frames} durationInFrames={3} fps={30} width={1920} height={1080} />
</>);
