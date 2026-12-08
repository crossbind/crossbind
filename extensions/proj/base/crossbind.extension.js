import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-proj: a library, its package for each platform linking what that package's package.json names.
export default function proj(options) {
    return {
        name: 'proj',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-proj-wasm',
                wasi: '@crossbind/extension-proj-wasi',
                android: '@crossbind/extension-proj-android',
                ios: '@crossbind/extension-proj-ios',
                darwin: '@crossbind/extension-proj-darwin',
                linux: '@crossbind/extension-proj-linux',
                linuxmusl: '@crossbind/extension-proj-linuxmusl',
                win32: '@crossbind/extension-proj-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['proj.h', 'geodesic.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
