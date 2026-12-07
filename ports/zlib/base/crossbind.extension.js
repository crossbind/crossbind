import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-zlib: a library, its package for each platform linking what that package's package.json names.
export default function zlib(options) {
    return {
        name: 'zlib',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-zlib-wasm',
                wasi: '@crossbind/port-zlib-wasi',
                android: '@crossbind/port-zlib-android',
                ios: '@crossbind/port-zlib-ios',
                darwin: '@crossbind/port-zlib-darwin',
                linux: '@crossbind/port-zlib-linux',
                linuxmusl: '@crossbind/port-zlib-linuxmusl',
                win32: '@crossbind/port-zlib-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['zlib.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
