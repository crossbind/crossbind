// Built-ins only: the dependency PR's changes job reads these before it installs any package.

// A pull request validates each group on its own runner, so a package is built once per group however many
// changed families need it. Longest first, by measured build time: max-parallel's slots then free up together.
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
