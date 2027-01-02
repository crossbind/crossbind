// Built-ins only: the dependency PR's changes job reads these before it installs any package.

// One job each, an architecture or a threading mode of a target at a time, so that none waits for another: `libraries` is
// the target whose archives it builds or takes from main's, `build` what makes `crossbind build` build its part alone.
export const TARGET_GROUPS = {
    linux: {
        'wasm-st': { targets: ['wasm'], libraries: 'wasm', build: ['-t', 'st'] },
        'wasm-mt': { targets: ['wasm'], libraries: 'wasm', build: ['-t', 'mt'] },
        wasi: { targets: ['wasi'], libraries: 'wasi' },
        'wasi-commands': { targets: ['standalone-wasi'], libraries: 'wasi' },
        'linux-x64': { targets: ['linux'], libraries: 'linux', build: ['-a', 'x64'] },
        'linux-arm64': { targets: ['linux'], libraries: 'linux', build: ['-a', 'arm64'] },
        'linuxmusl-x64': { targets: ['linuxmusl'], libraries: 'linuxmusl', build: ['-a', 'x64'] },
        'linuxmusl-arm64': { targets: ['linuxmusl'], libraries: 'linuxmusl', build: ['-a', 'arm64'] },
        'android-arm64': { targets: ['android'], libraries: 'android', build: ['-a', 'arm64'] },
        'android-x64': { targets: ['android'], libraries: 'android', build: ['-a', 'x64'] },
        'android-arm': { targets: ['android'], libraries: 'android', build: ['-a', 'arm'] },
        // A Windows addon links its port's archives into a DLL, which has to resolve every symbol they use: before the
        // release train, nothing else links a port on Windows.
        'win32-x64': { targets: ['win32', 'standalone-napi-win32-x64'], libraries: 'win32', build: ['-a', 'x64'] },
        'win32-arm64': { targets: ['win32', 'standalone-napi-win32-arm64'], libraries: 'win32', build: ['-a', 'arm64'] },
        base: { targets: ['base'] },
    },
    macos: {
        'ios-device': { targets: ['ios'], libraries: 'ios', build: ['-a', 'device'] },
        'ios-simulator': { targets: ['ios'], libraries: 'ios', build: ['-a', 'simulator'] },
        'darwin-arm64': { targets: ['darwin'], libraries: 'darwin', build: ['-a', 'arm64'] },
        'darwin-x64': { targets: ['darwin'], libraries: 'darwin', build: ['-a', 'x64'] },
    },
};

export const platformTargets = (platform) => [...new Set(Object.values(TARGET_GROUPS[platform]).flatMap(({ targets }) => targets))];
