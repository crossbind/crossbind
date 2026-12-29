// An Android test build exercises the panel over its own API. This call is
// deliberately made on a phone without XR, never on a user's headset.
/* global __APP_XR__ */
import { device, invoke, language } from '@crossbind/extension-app/page';
import { XR } from '@crossbind/extension-xr';
import { supportsImmersive } from '../src/immersive.js';
import { runPreviewCheck } from './hybrid-preview.js';

async function check() {
    if (device.platform !== 'android' || !__APP_XR__) throw new Error('Expected the Android XR build.');
    const options = { backend: 'native', handTracking: true, passthrough: true };
    const before = await language.read();
    if (!before.current) throw new Error('The panel has no current language.');
    // The JS convenience probe maps errors to false. Check the real registered
    // host call first so a missing native extension cannot pass as a phone.
    if (await invoke('openxr.supported') !== false) throw new Error('Expected an unsupported native headset probe.');
    if (await supportsImmersive() || await XR.isSupported(options)) throw new Error('The panel offered VR on a phone.');
    let rejected;
    try {
        const session = await XR.start(options);
        await session.end();
    } catch (error) {
        rejected = error.message;
    }
    if (!rejected?.includes('needs an XR headset with head tracking')) {
        throw new Error('Unexpected session result on a phone: ' + String(rejected));
    }
    if (await invoke('openxr.supported') !== false || (await language.read()).current !== before.current) {
        throw new Error('The panel stopped serving calls after the rejected XR session.');
    }
    const roles = await runPreviewCheck();
    return { panel: true, supported: false, rejected, roles };
}

async function report() {
    const result = await check().catch(error => ({ error: String(error?.message ?? error) }));
    const response = await fetch('http://127.0.0.1:27859/hybrid', {
        method: 'POST', credentials: 'omit', redirect: 'error', body: JSON.stringify(result),
    });
    if (!response.ok) throw new Error('The test runner refused the hybrid report.');
}

report().catch(globalThis.reportError);
