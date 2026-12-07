import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-tiff: a library, its package for each platform linking what that package's package.json names.
export default function tiff(options) {
    return {
        name: 'tiff',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-tiff-wasm',
                wasi: '@crossbind/port-tiff-wasi',
                android: '@crossbind/port-tiff-android',
                ios: '@crossbind/port-tiff-ios',
                darwin: '@crossbind/port-tiff-darwin',
                linux: '@crossbind/port-tiff-linux',
                linuxmusl: '@crossbind/port-tiff-linuxmusl',
                win32: '@crossbind/port-tiff-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['tiffio.h', 'tiff.h', 'tiffvers.h', 'tiffio_crossbind.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
