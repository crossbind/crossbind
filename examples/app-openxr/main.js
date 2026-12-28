import '/crossbind.js';
import { XR } from '@crossbind/extension-xr';
import { lights, supportedMode } from './lights.js';

const action = document.querySelector('button');
const status = document.querySelector('output');
let session;

function report(error) {
    status.textContent = error?.message ?? String(error);
}

async function leave() {
    if (!session || action.disabled) return;
    action.disabled = true;
    try {
        await session.end();
    } catch (error) {
        report(error);
        action.disabled = false;
    }
}

async function enter() {
    action.disabled = true;
    status.textContent = 'Starting OpenXR…';
    let failed = false;
    try {
        const mode = import.meta.env.VITE_XR_FEATURES === '1' ? await supportedMode(XR.isSupported) : undefined;
        session = await XR.start(mode ?? { backend: 'native' });
        session.onError(error => {
            failed = true;
            report(error);
        });
        session.onEnd(() => {
            session = null;
            action.textContent = 'Enter VR';
            action.disabled = false;
            if (!failed) status.textContent = 'Session ended.';
        });
        session.render(lights(leave, mode));
        action.textContent = 'Exit VR';
        status.textContent = 'Session running.';
    } catch (error) {
        failed = true;
        report(error);
        await session?.end().catch(report);
    } finally {
        action.disabled = false;
    }
}

action.onclick = () => session ? leave() : enter();
globalThis.Crossbind.initNative().then(() => {
    // A headset can start in the immersive activity before a flat window is visible.
    if (process.env.CROSSBIND_PLATFORM === 'android') return enter();
    status.textContent = 'Start your headset and choose Enter VR.';
    action.disabled = false;
}).catch(report);
