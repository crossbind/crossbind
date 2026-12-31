import cpp from '@crossbind/extension-cpp';
import { cmake } from 'crossbind/kit';

export default (options) => ({
    name: 'zlib',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    extensions: [cpp({ publicHeaders: ['zlib.h'] })],
    library: {
        packages: {
            wasm: '@crossbind/extension-zlib-wasm',
            wasi: '@crossbind/extension-zlib-wasi',
            android: '@crossbind/extension-zlib-android',
            ios: '@crossbind/extension-zlib-ios',
            macos: '@crossbind/extension-zlib-darwin',
            linux: '@crossbind/extension-zlib-linux',
            linuxmusl: '@crossbind/extension-zlib-linuxmusl',
            windows: '@crossbind/extension-zlib-win32',
        },
        libName: ['z'],
        // An Android app already holds the system's libz.so, which would shadow a shared build of this one.
        libType: 'static',
        recipe: {
            source: ({ version }) => [
                `https://github.com/madler/zlib/releases/download/v${version}/zlib-${version}.tar.gz`,
                `https://zlib.net/zlib-${version}.tar.gz`,
                `https://zlib.net/fossils/zlib-${version}.tar.gz`,
            ],
            // zlib.net drops superseded releases, and its edge occasionally serves other bytes.
            sha256: '02dd159783677a749c04adbdd02b55b8a2bcc7e054f51b76b549199a916ad584',
            // On Windows zlib names its static library zs; every consumer links it as z.
            edits: [{ files: ['CMakeLists.txt'], find: 'set(zlib_static_suffix "s")', replace: 'set(zlib_static_suffix "")' }],
            args: ({ platform }) => [
                '-DZLIB_BUILD_SHARED=OFF', '-DZLIB_BUILD_TESTING=OFF',
                // It goes into shared libraries there, each of which keeps its copy private.
                ...(platform === 'android' ? ['-DCMAKE_POSITION_INDEPENDENT_CODE=ON', '-DCMAKE_C_VISIBILITY_PRESET=hidden'] : []),
                // With off64_t zlib drops _FILE_OFFSET_BITS, and Android then gives its gzseek a smaller off_t than its caller's.
                ...(platform === 'android' ? ['-DHAVE_OFF64_T=OFF'] : []),
            ],
            build: cmake,
        },
    },
});
