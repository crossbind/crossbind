import cpp from '@crossbind/extension-cpp';
import { cmake } from 'crossbind/kit';

export default (options) => ({
    name: 'zstd',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({ publicHeaders: ['zstd.h', 'zdict.h', 'zstd_errors.h'] })],
    library: {
        passEnv: ['ZSTD_*'],
        packages: {
            wasm: '@crossbind/extension-zstd-wasm',
            wasi: '@crossbind/extension-zstd-wasi',
            android: '@crossbind/extension-zstd-android',
            ios: '@crossbind/extension-zstd-ios',
            macos: '@crossbind/extension-zstd-darwin',
            linux: '@crossbind/extension-zstd-linux',
            linuxmusl: '@crossbind/extension-zstd-linuxmusl',
            windows: '@crossbind/extension-zstd-win32',
        },
        programs: ({ features }) => (features.tools ? ['zstd'] : []),
        recipe: {
            source: ({ version }) => `https://github.com/facebook/zstd/releases/download/v${version}/zstd-${version}.tar.gz`,
            sha256: '2ba599ae2a257976278e7e71e998433a387bfd18aa7b78678229fd5d84f5e9b8',
            // Its CMake project is under build/cmake: this one at the root only adds that folder.
            copyToSource: { 'assets/CMakeLists.txt': 'CMakeLists.txt' },
            edits: ({ platform, features }) => (platform === 'wasi' && features.tools ? [
                // wasi-libc has no chown, and zstd includes unistd.h only where it detects POSIX.
                { files: ['programs/util.c'], find: 'res += chown(', replace: 'res += 0; (void)(' },
                { files: ['programs/fileio.c'], find: '#include <fcntl.h>', replace: '#include <unistd.h>\n#include <fcntl.h>' },
            ] : []),
            args: ({ libType, features }) => [
                `-DZSTD_BUILD_SHARED=${libType === 'shared' ? 'ON' : 'OFF'}`, `-DZSTD_BUILD_STATIC=${libType === 'static' ? 'ON' : 'OFF'}`,
                `-DZSTD_BUILD_PROGRAMS=${features.tools ? 'ON' : 'OFF'}`,
                '-DZSTD_BUILD_TESTS=OFF', '-DZSTD_LEGACY_SUPPORT=OFF', '-DZSTD_MULTITHREAD_SUPPORT=OFF', '-DZSTD_DISABLE_ASM=ON',
            ],
            build: cmake,
        },
    },
});
