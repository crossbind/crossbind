import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-zstd: a library, its package for each platform linking what that package's package.json names.
export default function zstd(options) {
    return {
        name: 'zstd',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-zstd-wasm',
                wasi: '@crossbind/extension-zstd-wasi',
                android: '@crossbind/extension-zstd-android',
                ios: '@crossbind/extension-zstd-ios',
                darwin: '@crossbind/extension-zstd-darwin',
                linux: '@crossbind/extension-zstd-linux',
                linuxmusl: '@crossbind/extension-zstd-linuxmusl',
                win32: '@crossbind/extension-zstd-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['zstd.h', 'zdict.h', 'zstd_errors.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
