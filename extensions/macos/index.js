import { APPLE_KEY, APPLE_TEAM, APPLE_IDENTITY } from './settings.js';
const buildEnv = { CC: '/usr/bin/clang', CXX: '/usr/bin/clang++', PATH: '/usr/bin:/bin:/usr/sbin:/sbin', PKG_CONFIG_LIBDIR: '' };
const machines = (facts) => ({
    arm64: { cpu: 'aarch64', ...facts },
    x64: { cpu: 'x86_64', ...facts },
});

export default (options = {}) => ({
    name: 'macos', contract: 13, root: import.meta.dirname, options,
    settings: { ...APPLE_KEY, ...APPLE_TEAM, ...APPLE_IDENTITY },
    platform: {
        nameInFiles: 'darwin', host: 'macos',
        machines: machines({ os: 'macos', vendor: 'apple', sdk: 'macosx', version: '11.0' }),
        toolchain({ machine, hostCpu, threading }) {
            const arch = machine.cpu === 'aarch64' ? 'arm64' : machine.cpu;
            const flags = ['-pthread', '-arch', arch, '-mmacosx-version-min=' + machine.version];
            const ignoredPrefixes = ['/opt/homebrew', '/usr/local', '/opt/local'];
            return {
                packages: {
                    compilers: { c: buildEnv.CC, cpp: buildEnv.CXX }, env: { PKG_CONFIG_LIBDIR: '' },
                    ignoredPrefixes, deploymentTarget: machine.version, flags: threading === 'mt' ? ['-pthread'] : [],
                },
                triple: machine.cpu + '-apple-darwin', buildEnv: { ...buildEnv },
                compileFlags: flags, linkFlags: flags,
                cmake: {
                    CMAKE_OSX_ARCHITECTURES: arch, CMAKE_OSX_DEPLOYMENT_TARGET: machine.version,
                    CMAKE_POSITION_INDEPENDENT_CODE: 'ON', CMAKE_IGNORE_PREFIX_PATH: ignoredPrefixes.join(';'),
                    ...(hostCpu === machine.cpu ? {} : { CMAKE_SYSTEM_NAME: 'Darwin', CMAKE_SYSTEM_PROCESSOR: arch }),
                },
            };
        },
    },
});
