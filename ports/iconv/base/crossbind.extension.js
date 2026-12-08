import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-iconv: a library, its package for each platform linking what that package's package.json names.
export default function iconv(options) {
    return {
        name: 'iconv',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-iconv-wasm',
                wasi: '@crossbind/extension-iconv-wasi',
                android: '@crossbind/extension-iconv-android',
                ios: '@crossbind/extension-iconv-ios',
                darwin: '@crossbind/extension-iconv-darwin',
                linux: '@crossbind/extension-iconv-linux',
                linuxmusl: '@crossbind/extension-iconv-linuxmusl',
                win32: '@crossbind/extension-iconv-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['iconv.h', 'localcharset.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
