import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-webp: a library, its package for each platform linking what that package's package.json names.
export default function webp(options) {
    return {
        name: 'webp',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-webp-wasm',
                wasi: '@crossbind/port-webp-wasi',
                android: '@crossbind/port-webp-android',
                ios: '@crossbind/port-webp-ios',
                darwin: '@crossbind/port-webp-darwin',
                linux: '@crossbind/port-webp-linux',
                linuxmusl: '@crossbind/port-webp-linuxmusl',
                win32: '@crossbind/port-webp-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['webp/decode.h', 'webp/encode.h', 'webp/types.h', 'webp/demux.h', 'webp/mux.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
