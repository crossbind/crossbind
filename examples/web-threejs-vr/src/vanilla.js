import { Box, Scene, Sky, Text, XR } from '@crossbind/extension-xr';
import { bars, prompt, sky } from './ripple.js';

export async function mount({ canvas, controls, supported, wave, report }) {
    const scene = new Scene();
    scene.add(new Sky({ color: sky }));
    bars.forEach((bar, index) => {
        scene.add(new Box({ ...bar, onSelect: () => wave.pluck(index) }));
    });

    async function preview() {
        const session = await XR.start({ mode: 'preview', canvas });
        session.onError(report);
        session.render(scene);
        session.onFrame(ms => wave.frame(ms, scene, canvas.clientWidth / canvas.clientHeight));
        return session;
    }

    let active = await preview();
    let leaving = false;
    const enter = document.createElement('button');
    enter.textContent = 'Enter VR';
    enter.disabled = !supported;
    controls.append(enter);
    enter.onclick = async () => {
        enter.disabled = true;
        try {
            // The immersive request must originate in the click itself.
            const session = await XR.start({ mode: 'immersive-vr', backend: 'web' });
            const closing = active?.end();
            active = session;
            const hint = new Text({ text: prompt, position: [0, 2.8, -3], size: 0.11 });
            session.onError(report);
            session.onEnd(async () => {
                scene.remove(hint);
                await closing?.catch(report);
                if (leaving) return;
                active = await preview().catch(report);
                enter.disabled = false;
            });
            await closing;
            if (session.ended) return;
            scene.add(hint);
            session.render(scene);
            session.onFrame(ms => wave.frame(ms, scene));
        } catch (error) {
            if (active?.mode === 'immersive-vr') await active.end().catch(report);
            else enter.disabled = false;
            report(error);
        }
    };
    window.addEventListener('pagehide', event => {
        if (event.persisted) return;
        leaving = true;
        active?.end().catch(report);
    });
}
