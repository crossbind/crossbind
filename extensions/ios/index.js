const buildEnv = { CC: '/usr/bin/clang', CXX: '/usr/bin/clang++', PATH: '/usr/bin:/bin:/usr/sbin:/sbin', PKG_CONFIG_LIBDIR: '' };
const ios = { cpu: 'aarch64', os: 'ios', vendor: 'apple', version: '15.1' };

export default (options = {}) => ({
    name: 'ios', contract: 13, root: import.meta.dirname, options,
    platform: {
        host: 'macos',
        machines: {
            device: { ...ios, sdk: 'iphoneos', archInFiles: 'iphoneos' },
            simulator: { ...ios, sdk: 'iphonesimulator', archInFiles: 'iphonesimulator', variant: 'simulator' },
        },
        toolchain({ machine, threading }) {
            const sdk = machine.variant ? 'iPhoneSimulator' : 'iPhoneOS';
            const minimum = machine.variant ? '-mios-simulator-version-min=' : '-miphoneos-version-min=';
            const sysroot = `/Applications/Xcode.app/Contents/Developer/Platforms/${sdk}.platform/Developer/SDKs/${sdk}.sdk`;
            const flags = ['-pthread', '-arch', 'arm64', '-isysroot', sysroot, minimum + machine.version];
            return {
                cmakeBuild: true,
                packages: { env: {}, flags: threading === 'mt' ? ['-pthread'] : [], deploymentTarget: machine.version },
                // Force cross-compilation so configure never runs a probe for the phone on the Mac.
                triple: machine.variant ? 'x86_64-apple-darwin' : 'arm-apple-darwin',
                buildEnv: { ...buildEnv }, compileFlags: flags, linkFlags: flags,
                cmake: {
                    CMAKE_SYSTEM_NAME: 'iOS', CMAKE_SYSTEM_PROCESSOR: 'arm64', CMAKE_OSX_SYSROOT: sysroot,
                    CMAKE_OSX_ARCHITECTURES: 'arm64', CMAKE_OSX_DEPLOYMENT_TARGET: machine.version,
                },
            };
        },
    },
});
