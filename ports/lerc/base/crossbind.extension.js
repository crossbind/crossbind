import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-lerc: a library, its package for each platform linking what that package's package.json names.
export default function lerc(options) {
    return {
        name: 'lerc',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-lerc-wasm',
                wasi: '@crossbind/extension-lerc-wasi',
                android: '@crossbind/extension-lerc-android',
                ios: '@crossbind/extension-lerc-ios',
                darwin: '@crossbind/extension-lerc-darwin',
                linux: '@crossbind/extension-lerc-linux',
                linuxmusl: '@crossbind/extension-lerc-linuxmusl',
                win32: '@crossbind/extension-lerc-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['Lerc_c_api.h', 'Lerc_types.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
