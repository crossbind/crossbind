import image from './image.json' with { type: 'json' };

const ndk = '/opt/android-sdk/ndk/current';
const bin = ndk + '/toolchains/llvm/prebuilt/linux-x86_64/bin/';
// The NDK's ARMv7 compiler wrapper and configure's host triple use different CPU names.
const abis = new Map([
    ['arm64-v8a', { cpu: 'aarch64', triple: 'aarch64-linux-android' }],
    ['x86_64', { cpu: 'x86_64', triple: 'x86_64-linux-android' }],
    ['armeabi-v7a', { cpu: 'arm', triple: 'arm-linux-androideabi', clang: 'armv7a-linux-androideabi' }],
]);
// Without it 32-bit code reaches 2 GB into a file. It widens off_t, so what calls a library needs it too.
const LARGE_FILES = '-D_FILE_OFFSET_BITS=64';
const machine = abi => ({ cpu: abis.get(abi).cpu, archInFiles: abi, os: 'android', version: '31' });

export default (options = {}) => ({
    name: 'android', contract: 13, root: import.meta.dirname, options,
    platform: {
        // Many a TV runs 32-bit code alone, and no phone does: a library's package holds it, and of an app's outputs those
        // for TVs alone.
        machines: { arm64: machine('arm64-v8a'), x64: machine('x86_64'), arm: { ...machine('armeabi-v7a'), optIn: ({ output }) => Boolean(output) } },
        notices: ({ dir }) => [`if [ -x ${bin}clang ]; then ${bin}clang --version > ${dir}/clang-version.txt; fi`],
        libTypes: ['shared', 'static'],
        image,
        toolchain({ machine, threading }) {
            const abi = abis.get(machine.archInFiles);
            if (!abi || abi.cpu !== machine.cpu) throw new Error(`crossbind: unsupported Android ABI '${machine.archInFiles}' for CPU '${machine.cpu}'.`);
            const apiLevel = Number(machine.version);
            // The pinned r30 NDK supplies API 21 through 37 wrappers for these ABIs.
            if (!/^\d+$/.test(machine.version) || apiLevel < 21 || apiLevel > 37) {
                throw new Error(`crossbind: unsupported Android API level '${machine.version}'. Expected 21 through 37.`);
            }
            const is32Bit = abi.cpu === 'arm';
            const compiler = bin + (abi.clang ?? abi.triple) + apiLevel;
            return {
                packages: {
                    ndk, apiLevel, env: {}, flags: threading === 'mt' ? ['-pthread'] : [],
                    compilers: { c: bin + 'clang', cpp: bin + 'clang++' },
                },
                triple: abi.triple,
                // The NDK's file gives CMake -g, and configure takes it from here.
                compileFlags: ['-g', '-pthread', ...(is32Bit ? [LARGE_FILES] : [])], linkFlags: ['-pthread'],
                buildEnv: {
                    CC: compiler + '-clang', CXX: compiler + '-clang++', AR: bin + 'llvm-ar', AS: bin + 'llvm-as',
                    LD: bin + 'ld', RANLIB: bin + 'llvm-ranlib', STRIP: bin + 'llvm-strip', NM: bin + 'llvm-nm',
                    ANDROID_NDK_ROOT: ndk,
                },
                cmake: {
                    CMAKE_TOOLCHAIN_FILE: ndk + '/build/cmake/android.toolchain.cmake',
                    ANDROID_ABI: machine.archInFiles,
                    ANDROID_PLATFORM: 'android-' + apiLevel, ANDROID_STL: 'c++_shared',
                    // The NDK's file sets these before CMake reads CFLAGS and CXXFLAGS.
                    ...(is32Bit ? { CMAKE_C_FLAGS: LARGE_FILES, CMAKE_CXX_FLAGS: LARGE_FILES } : {}),
                },
            };
        },
    },
});
