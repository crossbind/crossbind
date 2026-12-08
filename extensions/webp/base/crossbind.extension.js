import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-webp: a library, its package for each platform linking what that package's package.json names.
export default function webp(options) {
    return {
        name: 'webp',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-webp-wasm',
                wasi: '@crossbind/extension-webp-wasi',
                android: '@crossbind/extension-webp-android',
                ios: '@crossbind/extension-webp-ios',
                darwin: '@crossbind/extension-webp-darwin',
                linux: '@crossbind/extension-webp-linux',
                linuxmusl: '@crossbind/extension-webp-linuxmusl',
                win32: '@crossbind/extension-webp-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['webp/decode.h', 'webp/encode.h', 'webp/types.h', 'webp/demux.h', 'webp/mux.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
