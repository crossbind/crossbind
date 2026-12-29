import { sessionFor } from './session.js';
import { startWeb } from './web.js';
import { checkedLayers } from './layers.js';

export { Scene, Box, Sky, Text } from './scene.js';

// The CLI discovers extension packages among a project's dependencies, even on a browser-only build.
export default function xr() {
    return { name: 'xr', contract: 13, root: import.meta.dirname };
}

function checkedOptions(options, copy = false) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) throw new TypeError('xr: expected session options');
    for (const key of Object.keys(options)) {
        if (!['backend', 'mode', 'handTracking', 'passthrough', 'canvas', 'layers'].includes(key)) {
            throw new TypeError(`xr: unknown session option ${key}`);
        }
    }
    const { mode = 'immersive-vr', backend = mode !== 'preview' && globalThis.__crossbind_device ? 'native' : 'web' } = options;
    if (!['web', 'native'].includes(backend)) throw new TypeError('xr: backend must be web or native');
    if (!['immersive-vr', 'preview'].includes(mode)) throw new TypeError('xr: mode must be immersive-vr or preview');
    if (backend === 'native' && mode === 'preview') throw new TypeError('xr: preview requires the web backend');
    for (const key of ['handTracking', 'passthrough']) {
        if (options[key] !== undefined && typeof options[key] !== 'boolean') throw new TypeError(`xr: ${key} must be boolean`);
    }
    if (options.passthrough && backend === 'web') throw new TypeError('xr: passthrough requires the native backend');
    return { ...options, mode, backend, layers: checkedLayers(options.layers, copy) };
}

export const XR = {
    async isSupported(options = {}) {
        const { backend, mode } = checkedOptions(options);
        try {
            if (backend === 'native') return await (await import('./native.js')).supportsNative(options);
            if (mode === 'preview') {
                const gl = globalThis.document?.createElement('canvas').getContext('webgl2');
                gl?.getExtension('WEBGL_lose_context')?.loseContext();
                return !!gl;
            }
            return !!(await globalThis.navigator?.xr?.isSessionSupported(mode));
        } catch {
            // A Permissions Policy can deny even the support probe.
            return false;
        }
    },

    async start(options = {}) {
        const settings = checkedOptions(options, true);
        // On the web, requestSession must run in the caller's input event, without awaiting isSupported.
        const start = settings.backend === 'native' ? (await import('./native.js')).startNative : startWeb;
        return sessionFor(settings, start);
    },
};
