import { notices, bundled } from './notices.js';
import { WINDOWS_KEY } from './signing.js';
import image from './image.json' with { type: 'json' };

const machines = (facts) => ({
    arm64: { cpu: 'aarch64', ...facts },
    x64: { cpu: 'x86_64', ...facts },
});

export default (options = {}) => ({
    name: 'windows', contract: 13, root: import.meta.dirname, options,
    settings: { ...WINDOWS_KEY },
    platform: {
        nameInFiles: 'win32',
        notices, bundled,
        machines: machines({ os: 'windows', variant: 'gnu', executableSuffix: '.exe' }),
        image,
        toolchain({ machine, threading }) {
            const triple = machine.cpu + '-w64-mingw32';
            const tool = name => `/opt/llvm-mingw/bin/${triple}-${name}`;
            const buildEnv = {
                CC: tool('clang'), CXX: tool('clang++'), AR: tool('ar'), RANLIB: tool('ranlib'),
                NM: tool('nm'), STRIP: tool('strip'), RC: tool('windres'), WINDRES: tool('windres'), PKG_CONFIG_LIBDIR: '',
            };
            const cmakeToolchainFile = `/opt/crossbind/windows/${triple}.cmake`;
            return {
                packages: {
                    triple, cmakeToolchainFile, env: buildEnv,
                    compilers: { c: buildEnv.CC, cpp: buildEnv.CXX, rc: buildEnv.RC },
                    flags: [...(threading === 'mt' ? ['-pthread'] : [])],
                },
                triple,
                buildEnv,
                compileFlags: ['-pthread'], linkFlags: ['-pthread'],
                cmake: { CMAKE_TOOLCHAIN_FILE: cmakeToolchainFile },
            };
        },
    },
});
