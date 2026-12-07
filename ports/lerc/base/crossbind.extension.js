import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-lerc: a library, its package for each platform linking what that package's package.json names.
export default function lerc(options) {
    return {
        name: 'lerc',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-lerc-wasm',
                wasi: '@crossbind/port-lerc-wasi',
                android: '@crossbind/port-lerc-android',
                ios: '@crossbind/port-lerc-ios',
                darwin: '@crossbind/port-lerc-darwin',
                linux: '@crossbind/port-lerc-linux',
                linuxmusl: '@crossbind/port-lerc-linuxmusl',
                win32: '@crossbind/port-lerc-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['Lerc_c_api.h', 'Lerc_types.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
