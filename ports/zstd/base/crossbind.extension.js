// @crossbind/port-zstd: a library, its package for each platform linking what that package's package.json names.
export default function zstd(options) {
    return {
        name: 'zstd',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-zstd-wasm',
                wasi: '@crossbind/port-zstd-wasi',
                android: '@crossbind/port-zstd-android',
                ios: '@crossbind/port-zstd-ios',
                darwin: '@crossbind/port-zstd-darwin',
                linux: '@crossbind/port-zstd-linux',
                linuxmusl: '@crossbind/port-zstd-linuxmusl',
                win32: '@crossbind/port-zstd-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
