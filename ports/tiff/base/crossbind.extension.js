import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-tiff: a library, its package for each platform linking what that package's package.json names.
export default function tiff(options) {
    return {
        name: 'tiff',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-tiff-wasm',
                wasi: '@crossbind/extension-tiff-wasi',
                android: '@crossbind/extension-tiff-android',
                ios: '@crossbind/extension-tiff-ios',
                darwin: '@crossbind/extension-tiff-darwin',
                linux: '@crossbind/extension-tiff-linux',
                linuxmusl: '@crossbind/extension-tiff-linuxmusl',
                win32: '@crossbind/extension-tiff-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['tiffio.h', 'tiff.h', 'tiffvers.h', 'tiffio_crossbind.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
