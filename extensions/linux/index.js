import { notices, bundled } from './notices.js';
import image from './image.json' with { type: 'json' };

const machines = (facts) => ({
    arm64: { cpu: 'aarch64', ...facts },
    x64: { cpu: 'x86_64', ...facts },
});

// Both Linux targets use the same image. The compiler wrapper names include the libc.
export function linux(variant, suffix) {
    return {
        notices: context => notices(context, variant),
        bundled: context => bundled(context, variant),
        machines: machines({ os: 'linux', variant }),
        image,
        toolchain({ machine, threading }) {
            const triple = machine.cpu + '-' + suffix;
            const tool = name => `/opt/crossbind/linux/bin/${triple}-${name}`;
            const buildEnv = {
                CC: tool('clang'), CXX: tool('clang++'), AR: tool('ar'), RANLIB: tool('ranlib'),
                NM: tool('nm'), STRIP: tool('strip'), PKG_CONFIG_LIBDIR: '',
            };
            const cmakeToolchainFile = `/opt/crossbind/linux/${triple}.cmake`;
            return {
                packages: {
                    triple, cmakeToolchainFile, env: buildEnv, libc: variant === 'musl' ? 'musl' : 'glibc',
                    compilers: { c: buildEnv.CC, cpp: buildEnv.CXX },
                    flags: ['-fPIC', ...(threading === 'mt' ? ['-pthread'] : [])],
                },
                triple,
                buildEnv,
                compileFlags: ['-pthread', '-fPIC', '-ffunction-sections', '-fdata-sections'], linkFlags: ['-pthread'],
                cmake: { CMAKE_TOOLCHAIN_FILE: cmakeToolchainFile },
            };
        },
    };
}

export default (options = {}) => ({
    name: 'linux', contract: 13, root: import.meta.dirname, options,
    platform: linux('gnu', 'linux-gnu'),
});
