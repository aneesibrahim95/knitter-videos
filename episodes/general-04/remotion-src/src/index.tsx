import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Video, Props} from './Video';
import tm from '../public/timings.json';
import {ThumbComps} from './Thumb';
import {ThumbDComps} from './ThumbD';
import {ThumbEComps} from './ThumbE';
import {ThumbFComps} from './ThumbF';
import {ThumbGComps} from './ThumbG';
import {ThumbXComps} from './ThumbX';
import {ThumbPComps} from './ThumbP';
import {ThumbQComps} from './ThumbQ';
import {ThumbRComps} from './ThumbR';

const meta = ({props}: {props: Props}) => ({durationInFrames: Math.round((props.tm.end as unknown as number) * 30)});
const Root: React.FC = () => (
  <>
    <ThumbComps />
    <ThumbDComps />
      <ThumbEComps />
      <ThumbFComps />
      <ThumbGComps />
      <ThumbXComps />
      <ThumbPComps />
      <ThumbQComps />
      <ThumbRComps />
    <Composition id="G04" component={Video} defaultProps={{tm: tm as any} as Props} calculateMetadata={meta} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
