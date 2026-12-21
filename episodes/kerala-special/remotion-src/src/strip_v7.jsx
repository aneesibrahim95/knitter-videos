import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Still, registerRoot, staticFile, useDelayRender} from 'remotion';

const cues = ["h_01","h_02","h_03","h_04","h_05","s_01","s_02","s_03","s_04","s_05","s_06","s_07","s_08","s_09","s_10","m_01","m_02","m_03","m_04","m_05","m_06","m_07","d_01","d_02","d_03","d_04","d_05","d_06","d_07","d_08","d_09","d_10","d_11","d_12","d_13","d_14","w_01","w_02","w_03","w_04","w_05","w_06","w_07","w_08","w_09","w_10","w_11","w_12","w_13","w_14","e_01","e_02","e_03","e_04"];
function Board({cue}) {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [wait] = useState(() => delayRender('Read story strip'));
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let active = true;
    async function load() {
      const response = await fetch(staticFile('StoryStrip_v7.html'));
      if (!response.ok) throw new Error('Missing StoryStrip_v7.html');
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const {dict, shots} = JSON.parse(doc.querySelector('#boards').textContent);
      const board = shots.find(s => s.id === cue);
      if (!board) throw new Error('Unknown cue ' + cue);
      const markup = board.body.map(i => dict[i]).join('\n').replace('<svg ', '<svg width="100%" height="100%" ');
      if (active) { setSvg(markup); continueRender(wait); }
    }
    load().catch(e => { if (active) cancelRender(e); });
    return () => {active = false;};
  }, [cue, wait, continueRender, cancelRender]);
  return <AbsoluteFill dangerouslySetInnerHTML={{__html:svg}} />;
}
const Root = () => <>{cues.map(cue =>
  <Still key={cue} id={'Strip7-' + cue.replace('_','-')} component={Board}
    width={1920} height={1080} defaultProps={{cue}} />
)}</>;
registerRoot(Root);
