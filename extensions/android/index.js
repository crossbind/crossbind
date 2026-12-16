import image from './image.json' with { type: 'json' };

const ndk = '/opt/android-sdk/ndk/current';
const bin = ndk + '/toolchains/llvm/prebuilt/linux-x86_64/bin/';
const machines = (facts) => ({
    arm64: { cpu: 'aarch64', archInFiles: 'arm64-v8a', ...facts },
    x64: { cpu: 'x86_64', archInFiles: 'x86_64', ...facts },
});

export default (options = {}) => ({
    name: 'android', contract: 13, root: import.meta.dirname, options,
    platform: {
        machines: machines({ os: 'android', version: '33' }),
        notices: ({ dir }) => [`if [ -x ${bin}clang ]; then ${bin}clang --version > ${dir}/clang-version.txt; fi`],
        libTypes: ['shared', 'static'],
        image,
        toolchain({ machine, threading }) {
            const triple = machine.cpu + '-linux-android';
            const compiler = bin + triple + machine.version;
            return {
                packages: {
                    ndk, apiLevel: Number(machine.version), env: {}, flags: threading === 'mt' ? ['-pthread'] : [],
                    compilers: { c: bin + 'clang', cpp: bin + 'clang++' },
                },
                triple, compileFlags: ['-pthread'], linkFlags: ['-pthread'],
                buildEnv: {
                    CC: compiler + '-clang', CXX: compiler + '-clang++', AR: bin + 'llvm-ar', AS: bin + 'llvm-as',
                    LD: bin + 'ld', RANLIB: bin + 'llvm-ranlib', STRIP: bin + 'llvm-strip', NM: bin + 'llvm-nm',
                    ANDROID_NDK_ROOT: ndk,
                },
                cmake: {
                    CMAKE_TOOLCHAIN_FILE: ndk + '/build/cmake/android.toolchain.cmake',
                    ANDROID_ABI: machine.archInFiles,
                    ANDROID_PLATFORM: 'android-' + machine.version, ANDROID_STL: 'c++_shared',
                },
            };
        },
    },
});
