import { useEffect, useRef, useState } from 'react';
import { t } from './i18n/index.js';
import { supportsImmersive } from './immersive.js';

// The bundled example never runs a draft or opens a project. Keep the editor mounted while
// the headset is active so closing VR returns to the same sample, edits and output.
export default function LightGrid({ disabled }) {
    const [phase, setPhase] = useState('hidden');
    const current = useRef(null);
    useEffect(() => {
        let mounted = true;
        supportsImmersive().then(supported => {
            if (mounted && supported) setPhase('ready');
        });
        return () => {
            mounted = false;
            current.current?.controller.abort();
            current.current = null;
        };
    }, []);

    if (phase === 'hidden') return null;
    const enter = async () => {
        if (current.current || disabled) return;
        const run = { controller: new AbortController() };
        current.current = run;
        setPhase('starting');
        try {
            const { play } = await import('./lightGridScene.js');
            await play(run.controller.signal, leave => {
                run.leave = leave;
                if (current.current === run) setPhase('active');
            });
            if (current.current === run) setPhase('ready');
        } catch {
            if (current.current === run) setPhase('failed');
        } finally {
            if (current.current === run) current.current = null;
        }
    };
    const active = phase === 'active';
    return (
        <div class="xr-example">
            <span class="light-grid" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <div>
                <strong>{t('Light grid')}</strong>
                <div id="grid-note" role="status" class={phase === 'failed' ? 'warn' : undefined}>
                    {phase === 'failed' ? t('VR is unavailable. Try again.') : t('Select a cube to light up its row and column.')}
                </div>
            </div>
            <button type="button" class="run" aria-describedby="grid-note" disabled={phase === 'starting' || (!active && disabled)}
                onClick={active ? () => current.current?.leave() : enter}>
                {active ? t('Back to window') : phase === 'starting' ? t('Checking…') : t('Enter VR')}
            </button>
        </div>
    );
}
