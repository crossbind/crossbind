import { image } from '@crossbind/extension-wasm';

const emulated = ['signal', 'process-clocks', 'mman', 'getpid'];

export default (options = {}) => ({
    name: 'wasi', contract: 13, root: import.meta.dirname, options,
    settings: { WASI_SDK_PATH: { help: 'The local WASI SDK folder.' } },
    platform: {
        machines: { wasm32: { cpu: 'wasm32', os: 'wasi', version: '0.3' } },
        threading: ['st'], image, nativeDir: 'native',
        toolchain({ settings, isLocal }) {
            const sdk = (isLocal && settings.WASI_SDK_PATH) || '/opt/wasi-sdk';
            const tool = name => sdk + '/bin/' + name;
            return {
                packages: false,
                triple: 'x86_64-pc-linux-gnu',
                buildEnv: { CC: tool('clang'), CXX: tool('clang++'), AR: tool('ar'), NM: tool('nm'), RANLIB: tool('ranlib'), STRIP: tool('strip') },
                compileFlags: [
                    '--target=wasm32-wasip3', ...emulated.map(key => '-D_WASI_EMULATED_' + key.replace('-', '_').toUpperCase()),
                    '-fwasm-exceptions', '-mexception-handling', '-mllvm', '-wasm-enable-sjlj', '-mllvm', '-wasm-use-legacy-eh=false',
                ],
                linkFlags: ['-lunwind', '-lsetjmp', ...emulated.map(key => '-lwasi-emulated-' + key), '-Wl,--wrap=lseek'],
                cmake: { CMAKE_TOOLCHAIN_FILE: sdk + '/share/cmake/wasi-sdk-p3.cmake' },
            };
        },
    },
});
