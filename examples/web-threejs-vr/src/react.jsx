import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Box, Sky, Text, XR } from '@crossbind/extension-xr/react';
import { bars, prompt, sky } from './ripple.js';

function Gallery({ canvas, supported, wave, report }) {
    const [immersive, setImmersive] = useState(false);
    const sculpture = bars.map((bar, index) =>
        <Box key={bar.id} {...bar} onSelect={() => wave.pluck(index)} />,
    );

    return <>
        {!immersive && <XR key="preview"
            options={{ mode: 'preview', canvas }} autoStart onError={report}
            onFrame={(ms, scene) => wave.frame(ms, scene, canvas.clientWidth / canvas.clientHeight)}
        >
            <Sky color={sky} />
            {sculpture}
        </XR>}
        <XR key="vr"
            options={{ mode: 'immersive-vr', backend: 'web' }} disabled={!supported} enterLabel="Enter VR"
            onStart={() => setImmersive(true)} onEnd={() => setImmersive(false)}
            onError={report} onFrame={(ms, scene) => wave.frame(ms, scene)}
        >
            <Sky color={sky} />
            {sculpture}
            <Text position={[0, 2.8, -3]} size={0.11}>{prompt}</Text>
        </XR>
    </>;
}

export function mount({ controls, ...props }) {
    const root = createRoot(controls);
    root.render(<Gallery {...props} />);
    window.addEventListener('pagehide', event => { if (!event.persisted) root.unmount(); });
}
