import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Video, Props} from './Video';
import {F1, F2, F3} from './Frames';
import tmEst from '../public/timings.json';
import {ThumbComps} from './Thumbs';
import {ThumbV2Comps} from './ThumbsV2';

const meta = ({props}: {props: Props}) => ({durationInFrames: Math.round((props.tm.end as unknown as number) * 30)});
const Root: React.FC = () => (
  <>
    <Composition id="G03" component={Video} defaultProps={{tm: tmEst as any} as Props} calculateMetadata={meta} fps={30} width={1920} height={1080} />
    <ThumbComps />
    <ThumbV2Comps />
    <Composition id="G03Full" component={Video} defaultProps={{tm: tmEst as any, audio: 'voice.wav', sfx: true} as Props} calculateMetadata={meta} fps={30} width={1920} height={1080} />
    {(['monsoon', 'tealOrange'] as const).map((g) => (
      <React.Fragment key={g}>
        <Composition id={`SF1-${g}`} component={F1} defaultProps={{grade: g, t: 2}} durationInFrames={1} fps={30} width={1920} height={1080} />
        <Composition id={`SF2-${g}`} component={F2} defaultProps={{grade: g, t: 2}} durationInFrames={1} fps={30} width={1920} height={1080} />
        <Composition id={`SF3-${g}`} component={F3} defaultProps={{grade: g, t: 2}} durationInFrames={1} fps={30} width={1920} height={1080} />
      </React.Fragment>
    ))}
  </>
);
registerRoot(Root);
