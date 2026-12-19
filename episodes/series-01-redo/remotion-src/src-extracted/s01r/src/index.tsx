import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Video, Props} from './Video';
import tm from '../public/timings.json';
const meta = ({props}: {props: Props}) => ({durationInFrames: Math.round((props.tm.end as unknown as number) * 30)});
registerRoot(() => <Composition id="S01R" component={Video} defaultProps={{tm: tm as any} as Props} calculateMetadata={meta} fps={30} width={1920} height={1080} />);
