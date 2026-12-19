// Built-ins only: the dependency PR's changes job reads these before it installs any package.

// A group's jobs share their build outputs. Each changed package is packed on the runner that built it.
export const TARGET_GROUPS = {
    linux: {
        wasm: ['wasm'],
        wasi: ['wasi', 'standalone-wasi'],
        linux: ['linux'],
        linuxmusl: ['linuxmusl'],
        android: ['android'],
        // A Windows addon links its port's archives into a DLL, which has to resolve every symbol they use: before the
        // release train, nothing else links a port on Windows.
        win32: ['win32', 'standalone-napi-win32-x64', 'standalone-napi-win32-arm64'],
        base: ['base'],
    },
    macos: { ios: ['ios'], darwin: ['darwin'] },
};
