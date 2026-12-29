/* global __APP_XR__ */
import { device, invoke } from '@crossbind/extension-app/page';

// Opening the window, switching tabs and probing support must never start a VR session.
// Share one host call when Projects and Playground ask in the same turn.
let checking;

export async function supportsImmersive() {
    try {
        if (!__APP_XR__ || device.platform !== 'android') return false;
        // main.jsx has already initialized the bridge. The host can identify an XR
        // headset even when its window reports an ordinary Android user agent.
        checking ??= invoke('openxr.supported', { handTracking: false, passthrough: false })
            .finally(() => { checking = undefined; });
        return await checking === true;
    } catch {
        // Keep the window usable if a runtime is missing, busy or paused.
        return false;
    }
}
