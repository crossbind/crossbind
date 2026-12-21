import cpp from '@crossbind/extension-cpp';
import { cmake } from 'crossbind/kit';

export default (options) => ({
    name: 'jpegturbo',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({
        publicHeaders: ['jpeglib.h', 'jerror.h', 'jconfig.h', 'jpeglib_crossbind.h', 'turbojpeg.h'],
        // jpeglib.h takes FILE and size_t from headers its users include first.
        headerPrelude: { 'jpeglib.h': ['stdio.h'] },
        // The Intel macOS build has no SIMD, so one binding of jconfig.h cannot carry WITH_SIMD for every platform.
        ignoredDeclarations: { 'jconfig.h': ['WITH_SIMD'] },
    })],
    library: {
        passEnv: ['JSIMD_*', 'JPEGMEM'],
        packages: {
            wasm: '@crossbind/extension-jpegturbo-wasm',
            wasi: '@crossbind/extension-jpegturbo-wasi',
            android: '@crossbind/extension-jpegturbo-android',
            ios: '@crossbind/extension-jpegturbo-ios',
            macos: '@crossbind/extension-jpegturbo-darwin',
            linux: '@crossbind/extension-jpegturbo-linux',
            linuxmusl: '@crossbind/extension-jpegturbo-linuxmusl',
            windows: '@crossbind/extension-jpegturbo-win32',
        },
        libName: ['jpeg', 'turbojpeg'],
        programs: ({ features }) => (features.tools ? ['cjpeg', 'djpeg', 'jpegtran'] : []),
        recipe: {
            source: ({ version }) => `https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/${version}/libjpeg-turbo-${version}.tar.gz`,
            sha256: '6d47c2b56790451c118a7a5d6a905c7a0f0ca51ba7adeaf5321f576d95ed385a',
            // TurboJPEG embeds zlib for PNG. Its Z_PREFIX list misses the error table, which collides with a project's zlib.
            edits: [{
                files: ['src/spng/zlib/zconf.h'], find: '#  define Z_PREFIX_SET',
                replace: '#  define Z_PREFIX_SET\n#  define z_errmsg tj_z_errmsg',
            }],
            copyToPackage: { 'include/jpeglib_crossbind.h': 'include/jpeglib_crossbind.h' },
            args: ({ platform, libType, features }) => [
                `-DENABLE_SHARED=${libType === 'shared' ? 'ON' : 'OFF'}`, `-DENABLE_STATIC=${libType === 'static' ? 'ON' : 'OFF'}`,
                '-DWITH_TURBOJPEG=ON',
                ...(platform === 'wasm' ? [] : [`-DWITH_TOOLS=${features.tools ? 'ON' : 'OFF'}`, '-DWITH_TESTS=OFF']),
                // simdcoverage is built whatever is asked: without signing it needs no development certificate.
                ...(platform === 'ios' ? ['-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO', '-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO'] : []),
            ],
            build: cmake,
        },
    },
});
