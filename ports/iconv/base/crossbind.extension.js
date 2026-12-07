import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-iconv: a library, its package for each platform linking what that package's package.json names.
export default function iconv(options) {
    return {
        name: 'iconv',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-iconv-wasm',
                wasi: '@crossbind/port-iconv-wasi',
                android: '@crossbind/port-iconv-android',
                ios: '@crossbind/port-iconv-ios',
                darwin: '@crossbind/port-iconv-darwin',
                linux: '@crossbind/port-iconv-linux',
                linuxmusl: '@crossbind/port-iconv-linuxmusl',
                win32: '@crossbind/port-iconv-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['iconv.h', 'localcharset.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
