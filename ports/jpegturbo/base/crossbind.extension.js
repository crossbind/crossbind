import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-jpegturbo: a library, its package for each platform linking what that package's package.json names.
export default function jpegturbo(options) {
    return {
        name: 'jpegturbo',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-jpegturbo-wasm',
                wasi: '@crossbind/port-jpegturbo-wasi',
                android: '@crossbind/port-jpegturbo-android',
                ios: '@crossbind/port-jpegturbo-ios',
                darwin: '@crossbind/port-jpegturbo-darwin',
                linux: '@crossbind/port-jpegturbo-linux',
                linuxmusl: '@crossbind/port-jpegturbo-linuxmusl',
                win32: '@crossbind/port-jpegturbo-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['jpeglib.h', 'jerror.h', 'jconfig.h', 'jpeglib_crossbind.h', 'turbojpeg.h'],
            // jpeglib.h takes FILE and size_t from headers its users include first.
            headerPrelude: { 'jpeglib.h': ['stdio.h'] },
            // The Intel macOS build has no SIMD, so one binding of jconfig.h cannot carry WITH_SIMD for every platform.
            ignoredDeclarations: { 'jconfig.h': ['WITH_SIMD'] },
        })],
        ...(options === undefined ? {} : { options }),
    };
}
