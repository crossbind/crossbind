import image from './image.json' with { type: 'json' };

const machines = (facts) => ({
    arm64: { cpu: 'aarch64', ...facts },
    x64: { cpu: 'x86_64', ...facts },
});

// Both Linux targets use the same image. The compiler wrapper names include the libc.
export function linux(variant, suffix) {
    return {
        machines: machines({ os: 'linux', variant }),
        image,
        toolchain({ machine }) {
            const triple = machine.cpu + '-' + suffix;
            const tool = name => `/opt/crossbind/linux/bin/${triple}-${name}`;
            return {
                triple,
                buildEnv: {
                    CC: tool('clang'), CXX: tool('clang++'), AR: tool('ar'), RANLIB: tool('ranlib'),
                    NM: tool('nm'), STRIP: tool('strip'), PKG_CONFIG_LIBDIR: '',
                },
                compileFlags: ['-pthread', '-fPIC'], linkFlags: ['-pthread'],
                cmake: { CMAKE_TOOLCHAIN_FILE: `/opt/crossbind/linux/${triple}.cmake` },
            };
        },
    };
}

export default (options = {}) => ({
    name: 'linux', contract: 13, root: import.meta.dirname, options,
    platform: linux('gnu', 'linux-gnu'),
});
