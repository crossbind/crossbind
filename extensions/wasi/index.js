import { identity, bundled } from './notices.js';
import { image } from '@crossbind/extension-wasm';

const emulated = ['signal', 'process-clocks', 'mman', 'getpid'];

export default (options = {}) => ({
    name: 'wasi', contract: 13, root: import.meta.dirname, options,
    settings: { WASI_SDK_PATH: { help: 'The local WASI SDK folder.' } },
    platform: {
        identity, bundled,
        machines: { wasm32: { cpu: 'wasm32', os: 'wasi', version: '0.3' } },
        threading: ['st'], image, nativeDir: 'native',
        toolchain({ settings, isLocal }) {
            const sdk = (isLocal && settings.WASI_SDK_PATH) || '/opt/wasi-sdk';
            const tool = name => sdk + '/bin/' + name;
            const compileFlags = [
                '--target=wasm32-wasip3', ...emulated.map(key => '-D_WASI_EMULATED_' + key.replace('-', '_').toUpperCase()),
                '-fwasm-exceptions', '-mexception-handling', '-mllvm', '-wasm-enable-sjlj', '-mllvm', '-wasm-use-legacy-eh=false',
            ];
            // The unwind and setjmp archives live in the C++ exceptions sysroot, unavailable to C configure probes.
            const configureLibs = [...emulated.map(key => '-lwasi-emulated-' + key), '-Wl,--wrap=lseek'];
            return {
                packages: false,
                triple: 'x86_64-pc-linux-gnu',
                buildEnv: { CC: tool('clang'), CXX: tool('clang++'), AR: tool('ar'), NM: tool('nm'), RANLIB: tool('ranlib'), STRIP: tool('strip') },
                compileFlags, cFlags: compileFlags.filter(flag => flag !== '-fwasm-exceptions'),
                stubs: import.meta.dirname + '/native/stubs.c',
                configureLibs, linkFlags: ['-lunwind', '-lsetjmp', ...configureLibs],
                cmake: { CMAKE_TOOLCHAIN_FILE: sdk + '/share/cmake/wasi-sdk-p3.cmake' },
            };
        },
    },
});
