import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Still, registerRoot, staticFile, useDelayRender} from 'remotion';

// The review page is the single drawing source. Import only its SVG, never page controls.
function Junction({look}) {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Load junction art'));
  const [markup, setMarkup] = useState('');
  useEffect(() => {
    let active = true;
    async function load() {
      const response = await fetch(staticFile('Cast_v3.html'));
      if (!response.ok) throw new Error('Missing Cast_v3.html');
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const svg = doc.querySelector('svg[data-look]');
      if (!svg) throw new Error('Missing junction drawing');
      svg.setAttribute('data-look', look);
      svg.setAttribute('width', '100%');
      svg.setAttribute('height', '100%');
      if (active) {
        setMarkup(svg.outerHTML);
        continueRender(handle);
      }
    }
    load().catch(error => {if (active) cancelRender(error);});
    return () => {active = false;};
  }, [look, handle, continueRender, cancelRender]);
  return <AbsoluteFill dangerouslySetInnerHTML={{__html: markup}} />;
}

const Root = () => <>
  {['A', 'B', 'C'].map(look =>
    <Still key={look} id={'VarkalaCast-' + look} width={1920} height={1080}
      component={Junction} defaultProps={{look}} />
  )}
</>;
registerRoot(Root);
