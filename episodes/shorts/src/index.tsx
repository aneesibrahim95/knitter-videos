import {registerRoot, Composition} from 'remotion';
import React from 'react';
import {Short} from './Short';
const Root: React.FC = () => <Composition id="Short" component={Short as any} width={1080} height={1920} fps={30} durationInFrames={300}
  defaultProps={{id: 'g03', title: '', dur: 10, cta: null, cues: []}}
  calculateMetadata={({props}: any) => ({durationInFrames: Math.ceil(props.dur * 30)})} />;
registerRoot(Root);
