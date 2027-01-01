import cpp from '@crossbind/extension-cpp';
import zlib from '@crossbind/extension-zlib';
import zstd from '@crossbind/extension-zstd';
import { cmake } from 'crossbind/kit';

const isWasm = (platform) => ['wasm', 'wasi'].includes(platform);
const onOff = (isOn) => (isOn ? 'ON' : 'OFF');
// What Arrow downloads and builds into itself, at the versions of its cpp/thirdparty/versions.txt. Its LICENSE.txt names the copies in its own source.
const BUILT_IN = [
    { name: 'thrift', version: '0.25.0', license: 'Apache-2.0', texts: ['thrift.txt', 'thrift-notice.txt'] },
    { name: 'snappy', version: '1.2.2', license: 'BSD-3-Clause', texts: ['snappy.txt'] },
    { name: 'brotli', version: '1.2.1', license: 'MIT', texts: ['brotli.txt'] },
    { name: 'lz4', version: '1.10.0', license: 'BSD-2-Clause', texts: ['lz4.txt'] },
    { name: 'simdjson', version: '5.2.0', license: 'Apache-2.0 OR MIT', texts: ['simdjson-apache.txt', 'simdjson-mit.txt'] },
    { name: 'uriparser', version: '1.0.2', license: 'BSD-3-Clause', texts: ['uriparser.txt'] },
    { name: 'boost', version: '1.92.0', license: 'BSL-1.0', texts: ['boost.txt'], notes: 'headers alone' },
    { name: 'xsimd', version: '14.3.0', license: 'BSD-3-Clause', texts: ['xsimd.txt'], notes: 'headers alone' },
];
const licenseFile = (text) => `cpp/thirdparty/licenses/${text}`;

export default (options) => ({
    name: 'arrow',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    extensions: [cpp(), zstd(), zlib()],
    library: {
        packages: {
            wasm: '@crossbind/extension-arrow-wasm',
            wasi: '@crossbind/extension-arrow-wasi',
            android: '@crossbind/extension-arrow-android',
            ios: '@crossbind/extension-arrow-ios',
            macos: '@crossbind/extension-arrow-darwin',
            linux: '@crossbind/extension-arrow-linux',
            linuxmusl: '@crossbind/extension-arrow-linuxmusl',
            windows: '@crossbind/extension-arrow-win32',
        },
        // The third holds what Arrow builds itself: Thrift, Snappy, Brotli, LZ4, simdjson and uriparser.
        libName: ['parquet', 'arrow', 'arrow_bundled_dependencies'],
        // On Android too it goes into the library that uses it.
        libType: 'static',
        compileFlags: ['-DARROW_STATIC', '-DPARQUET_STATIC'],
        linkFlags: ({ platform }) => (platform === 'ios' ? ['-Wl,-framework,CoreFoundation'] : []),
        bundled: BUILT_IN.map(({ texts, ...library }) => ({ ...library, files: texts.map(licenseFile) })),
        recipe: {
            source: ({ version }) => `https://github.com/apache/arrow/releases/download/apache-arrow-${version}/apache-arrow-${version}.tar.gz`,
            sha256: 'ba2fa116c48f99f16566729bdf9f97da38b639916ba1c6988abbb51915f4f33e',
            copyToSource: Object.fromEntries(BUILT_IN.flatMap(({ texts }) => texts.map((text) => [`assets/licenses/${text}`, licenseFile(text)]))),
            edits: ({ platform }) => [
                // xxHash includes Emscripten's arm_neon.h inside extern "C", where the C++ templates it brings are an error.
                {
                    files: ['cpp/src/arrow/vendored/xxhash/xxhash.h'],
                    find: /^extern "C" \{/m,
                    replace: '#if defined(__wasm_simd128__) && __has_include(<arm_neon.h>)\n#include <arm_neon.h>\n#endif\nextern "C" {',
                },
                // A launcher of several words reaches what Arrow builds itself as its first word alone.
                {
                    files: ['cpp/cmake_modules/ThirdpartyToolchain.cmake'],
                    find: /file\(TO_CMAKE_PATH ("\$\{CMAKE_CX*_COMPILER_LAUNCHER\}") (EP_CMAKE_CX*_COMPILER_LAUNCHER)\)/g,
                    replace: 'string(REPLACE ";" ${EP_LIST_SEPARATOR} $2 $1)',
                },
                // What Arrow builds itself is not told the processor: the NDK's file falls back to 32-bit ARM, and CMake on a Mac to the Mac's own.
                {
                    files: ['cpp/cmake_modules/ThirdpartyToolchain.cmake'],
                    find: '-DCMAKE_OSX_SYSROOT=${CMAKE_OSX_SYSROOT}',
                    replace: ['CMAKE_OSX_SYSROOT', 'CMAKE_OSX_ARCHITECTURES', 'ANDROID_ABI', 'ANDROID_PLATFORM', 'ANDROID_STL'].map((name) => `-D${name}=\${${name}}`).join(' '),
                },
                // Thrift uses Boost.Locale's headers alone. Built, it takes Boost.Thread along, which fails on Windows.
                {
                    files: ['cpp/cmake_modules/ThirdpartyToolchain.cmake'],
                    find: 'add_library(arrow::Boost::locale ALIAS boost_locale)',
                    replace: 'add_library(arrow::Boost::locale INTERFACE IMPORTED)\n      target_include_directories(arrow::Boost::locale INTERFACE "${boost_SOURCE_DIR}/libs/locale/include")',
                },
                // The time zone library declares what it needs on Android only where this names its own build.
                { files: ['cpp/src/arrow/vendored/datetime.cpp'], find: '#include "datetime/visibility.h"', replace: '#define BUILD_TZ_LIB\n#include "datetime/visibility.h"' },
                // WASI has signal() but no sigaction(), no pipes, no posix_madvise(), and not all that Thrift's sockets and servers use, which Parquet needs none of.
                ...(platform === 'wasi' ? [
                    { files: ['cpp/src/arrow/util/io_util.h'], find: '#  define ARROW_HAVE_SIGACTION 1', replace: '#  define ARROW_HAVE_SIGACTION 0' },
                    { files: ['cpp/src/arrow/util/io_util.cc'], find: '::pipe(fds)', replace: '(errno = ENOTSUP, -1)' },
                    { files: ['cpp/src/arrow/util/io_util.cc'], find: '#ifndef __EMSCRIPTEN__', replace: '#ifndef __wasi__' },
                    {
                        files: ['cpp/cmake_modules/ThirdpartyToolchain.cmake'],
                        find: '  fetchcontent_makeavailable(thrift)\n',
                        replace: `  fetchcontent_makeavailable(thrift)
  get_target_property(THRIFT_SOURCES thrift SOURCES)
  list(FILTER THRIFT_SOURCES EXCLUDE REGEX "Socket|/server/")
  set_target_properties(thrift PROPERTIES SOURCES "\${THRIFT_SOURCES}")
`,
                    },
                ] : []),
            ],
            args: ({ platform, arch, deps: { zlib: z, zstd: zs } }) => [
                '-DARROW_BUILD_STATIC=ON', '-DARROW_BUILD_SHARED=OFF', '-DARROW_PARQUET=ON', '-DARROW_FILESYSTEM=ON',
                ...['SNAPPY', 'BROTLI', 'LZ4', 'ZLIB', 'ZSTD'].map((name) => `-DARROW_WITH_${name}=ON`),
                '-DARROW_DEPENDENCY_SOURCE=BUNDLED', '-DZLIB_SOURCE=SYSTEM', '-Dzstd_SOURCE=SYSTEM',
                '-DARROW_DEPENDENCY_USE_SHARED=OFF',
                `-DZLIB_INCLUDE_DIR=${z.dir}/include`, `-DZLIB_LIBRARY_RELEASE=${z.libs.z}`,
                `-DZSTD_ROOT=${zs.dir}`, `-DZSTD_INCLUDE_DIR=${zs.dir}/include`, `-DZSTD_LIB=${zs.libs.zstd}`,
                '-DARROW_MIMALLOC=OFF', '-DARROW_JEMALLOC=OFF', '-DARROW_WITH_BACKTRACE=OFF', '-DARROW_BUILD_UTILITIES=OFF',
                // uriparser finds the function where the headers do not declare it.
                '-DHAVE_REALLOCARRAY=OFF',
                // Its pool waits for its threads, which the browser's main thread must not.
                `-DARROW_ENABLE_THREADING=${onOff(!isWasm(platform))}`,
                ...(isWasm(platform) ? ['-DARROW_SIMD_LEVEL=NONE', '-DARROW_POSITION_INDEPENDENT_CODE=OFF'] : []),
                // clang 19 crashes on the SVE files Arrow adds on Linux and Android; Apple's and Windows' builds have none either.
                ...(isWasm(platform) || arch === 'arm64' ? ['-DARROW_RUNTIME_SIMD_LEVEL=NONE'] : []),
                ...(platform === 'wasi' ? ['-DARROW_CPU_FLAG=wasm32'] : []),
            ],
            build: (context) => cmake({ ...context, source: `${context.source}/cpp` }),
        },
    },
});
