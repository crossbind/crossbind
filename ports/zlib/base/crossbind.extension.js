import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-zlib: a library, its package for each platform linking what that package's package.json names.
export default function zlib(options) {
    return {
        name: 'zlib',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-zlib-wasm',
                wasi: '@crossbind/extension-zlib-wasi',
                android: '@crossbind/extension-zlib-android',
                ios: '@crossbind/extension-zlib-ios',
                darwin: '@crossbind/extension-zlib-darwin',
                linux: '@crossbind/extension-zlib-linux',
                linuxmusl: '@crossbind/extension-zlib-linuxmusl',
                win32: '@crossbind/extension-zlib-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['zlib.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
