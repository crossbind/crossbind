import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-proj: a library, its package for each platform linking what that package's package.json names.
export default function proj(options) {
    return {
        name: 'proj',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-proj-wasm',
                wasi: '@crossbind/port-proj-wasi',
                android: '@crossbind/port-proj-android',
                ios: '@crossbind/port-proj-ios',
                darwin: '@crossbind/port-proj-darwin',
                linux: '@crossbind/port-proj-linux',
                linuxmusl: '@crossbind/port-proj-linuxmusl',
                win32: '@crossbind/port-proj-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['proj.h', 'geodesic.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
