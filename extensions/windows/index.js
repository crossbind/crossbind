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
        machines: machines({ os: 'windows', variant: 'gnu' }),
        image,
        toolchain({ machine }) {
            const triple = machine.cpu + '-w64-mingw32';
            const tool = name => `/opt/llvm-mingw/bin/${triple}-${name}`;
            return {
                triple,
                buildEnv: {
                    CC: tool('clang'), CXX: tool('clang++'), AR: tool('ar'), RANLIB: tool('ranlib'),
                    NM: tool('nm'), STRIP: tool('strip'), RC: tool('windres'), WINDRES: tool('windres'), PKG_CONFIG_LIBDIR: '',
                },
                compileFlags: ['-pthread'], linkFlags: ['-pthread'],
                cmake: { CMAKE_TOOLCHAIN_FILE: `/opt/crossbind/windows/${triple}.cmake` },
            };
        },
    },
});
