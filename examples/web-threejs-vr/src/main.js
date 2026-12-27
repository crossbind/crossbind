import { XR } from '@crossbind/extension-xr';
import { initNative, Wave } from './native/wave.h';
import { bars, ripple } from './ripple.js';

const canvas = document.querySelector('canvas');
const controls = document.querySelector('#vr');
const status = document.querySelector('#status');
const react = new URLSearchParams(location.search).get('view') === 'react';
document.querySelector(react ? '#react' : '#js').setAttribute('aria-current', 'page');

function report(error) {
    status.textContent = error.message || 'Could not start the scene.';
}

async function start() {
    // Load the Wasm module once, outside the frame loop and before the user's VR gesture.
    await initNative({ useWorker: false });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wave = ripple(Wave, reduced);
    const drift = document.querySelector('#drift');
    drift.checked = !reduced;
    drift.onchange = () => wave.setDrift(drift.checked);
    document.querySelector('#pluck').onclick = () => wave.pluck(Math.floor(bars.length / 2));
    document.querySelector('fieldset').disabled = false;

    const { mount } = react ? await import('./react.jsx') : await import('./vanilla.js');
    const supported = await XR.isSupported({ backend: 'web' });
    status.textContent = supported ? 'WebXR ready' : window.isSecureContext
        ? 'VR needs a WebXR headset and browser.'
        : 'Use HTTPS to enter VR.';
    await mount({ canvas, controls, supported, wave, report });
}

start().catch(report);
